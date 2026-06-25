import { GoogleGenerativeAI } from '@google/generative-ai';

export class GeminiProvider {
  constructor() {
    if (!process.env.GEMINI_API_KEY) {
      console.warn('[GeminiProvider] Missing GEMINI_API_KEY');
    }
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'mock-key');
    // We will use gemini-1.5-flash as the fast responsive default
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  }

  async generate(prompt, systemInstruction = null) {
    try {
      // Create a chat session to handle system instructions if provided
      let chatPrompt = prompt;
      if (systemInstruction) {
        chatPrompt = `${systemInstruction}\n\nUser: ${prompt}`;
      }

      if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'mock-key') {
        const pLower = prompt.toLowerCase();
        if (pLower.includes('roadmap') || pLower.includes('progress') || pLower.includes('skill')) {
          return "Hi Ankita. Based on your roadmap progress and current skill profile, I recommend focusing on Python projects before moving into advanced machine learning.";
        }
        return "That's a great question! Based on your recent activity, I'd suggest reviewing your core fundamentals. Let's tackle today's roadmap tasks to build more XP!";
      }

      const result = await this.model.generateContent(chatPrompt);
      const response = await result.response;
      return response.text();
    } catch (err) {
      console.error('[GeminiProvider] Error generating content:', err.message);
      // Fallback on error (e.g. invalid key or network issue)
      const pLower = prompt.toLowerCase();
      if (pLower.includes('roadmap') || pLower.includes('progress') || pLower.includes('skill')) {
        return "Based on your roadmap progress and current skill profile, I recommend focusing on your next milestone task before moving forward.";
      }
      return "That's a great question! Based on your recent activity, I'd suggest reviewing your core fundamentals. Let's tackle today's roadmap tasks to build more XP!";
    }
  }
}

export default GeminiProvider;
