import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const pdfParse = require('pdf-parse');
import mammoth from 'mammoth';
import { GoogleGenAI } from '@google/genai';
import env from '../config/env.js';
import pino from 'pino';

const logger = pino();
const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY || 'dummy_key_to_allow_init' });

// Deterministic rule-based extraction
function extractBasicEntities(text) {
  const emailMatch = text.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/i);
  const phoneMatch = text.match(/(\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9})/);
  
  return {
    email: emailMatch ? emailMatch[0] : null,
    phone: phoneMatch ? phoneMatch[0] : null,
  };
}

export const resumeParser = {
  /**
   * Parse a file buffer into structured JSON
   * @param {Buffer} fileBuffer 
   * @param {string} mimeType 
   * @returns {Promise<{rawText: string, parsedData: any}>}
   */
  parseResume: async (fileBuffer, mimeType) => {
    try {
      let rawText = '';

      // 1. Deterministic Text Extraction
      if (mimeType === 'application/pdf') {
        const pdfData = await pdfParse(fileBuffer);
        rawText = pdfData.text;
      } else if (mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        const result = await mammoth.extractRawText({ buffer: fileBuffer });
        rawText = result.value;
      } else {
        throw new Error('Unsupported file format. Only PDF and DOCX are allowed.');
      }

      // Basic cleanup
      rawText = rawText.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();

      // 2. Rule-Based Basic Entity Extraction
      const basicEntities = extractBasicEntities(rawText);

      // 3. LLM Extraction
      let parsedData = {
        skills: [],
        experience: [],
        education: [],
        projects: [],
        certifications: []
      };

      if (env.GEMINI_API_KEY) {
        const prompt = `
        You are an expert Resume Parsing Intelligence Engine.
        Extract the following resume text into a highly structured JSON object.
        Do NOT wrap the output in markdown code blocks like \`\`\`json. Return RAW JSON.
        
        The JSON should have exactly this schema:
        {
          "skills": {
            "programmingLanguages": ["string"],
            "frameworks": ["string"],
            "databases": ["string"],
            "cloud": ["string"],
            "devOps": ["string"],
            "tools": ["string"],
            "softSkills": ["string"]
          },
          "experience": [
            { "title": "string", "company": "string", "duration": "string", "description": "string", "highlights": ["string"] }
          ],
          "education": [
            { "degree": "string", "institution": "string", "year": "string" }
          ],
          "projects": [
            { "name": "string", "technologies": ["string"], "description": "string" }
          ],
          "certifications": ["string"]
        }
        
        Resume Text:
        ${rawText}
        `;

        try {
          const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
              temperature: 0.1, // Low temp for deterministic extraction
            }
          });

          let jsonString = response.text().trim();
          if (jsonString.startsWith('```json')) {
            jsonString = jsonString.replace(/^```json/, '').replace(/```$/, '').trim();
          }

          parsedData = JSON.parse(jsonString);
        } catch (llmError) {
          logger.error('LLM Parsing failed, falling back to basic extraction.', llmError);
        }
      } else {
        logger.warn('GEMINI_API_KEY not found. Skipping LLM extraction.');
      }

      // Merge results
      parsedData.contact = basicEntities;

      return { rawText, parsedData };
    } catch (error) {
      logger.error('Error parsing resume:', error);
      throw error;
    }
  }
};
