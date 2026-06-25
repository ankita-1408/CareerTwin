import { PrismaClient } from '@prisma/client';
import { resumeParser } from '../services/resumeParser.js';
import { resumeIntelligenceService } from '../services/resumeIntelligenceService.js';
import pino from 'pino';

const prisma = new PrismaClient();
const logger = pino();

export const resumeController = {
  /**
   * POST /api/v1/resume/upload
   * Handles PDF/DOCX upload, parses, stores Resume version, and calculates scores.
   * Returns parsed skills for User Review (Mandatory Update 7).
   */
  uploadResume: async (req, res) => {
    try {
      const userId = req.user.id; // from auth middleware
      const file = req.file;

      if (!file) {
        return res.status(400).json({ error: 'No resume file uploaded.' });
      }

      // Security limit: 5MB handled by multer middleware
      if (file.size > 5 * 1024 * 1024) {
        return res.status(413).json({ error: 'File size exceeds 5MB limit.' });
      }

      const mimeType = file.mimetype;
      if (!['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(mimeType)) {
        return res.status(415).json({ error: 'Invalid file type. Only PDF and DOCX are supported.' });
      }

      // 1. Parse Resume
      const { rawText, parsedData } = await resumeParser.parseResume(file.buffer, mimeType);

      // 2. Fetch User to get targetRoleId
      const user = await prisma.user.findUnique({ where: { id: userId } });

      // 3. Analyze Resume
      const analysisData = await resumeIntelligenceService.analyzeResume(parsedData, user.targetRoleId);

      // 4. Determine Version
      const existingResumes = await prisma.resume.findMany({
        where: { userId },
        orderBy: { version: 'desc' },
        take: 1
      });
      const newVersion = existingResumes.length > 0 ? existingResumes[0].version + 1 : 1;

      // 5. Save to Database (Versioning)
      const savedResume = await prisma.resume.create({
        data: {
          userId,
          version: newVersion,
          rawText,
          parsedData,
          analysis: {
            create: {
              resumeScore: analysisData.resumeScore,
              atsScore: analysisData.subScores.atsScore,
              skillCoverage: analysisData.subScores.skillCoverage,
              projectQuality: analysisData.subScores.projectQuality,
              experienceScore: analysisData.subScores.experienceScore,
              formattingScore: analysisData.subScores.formattingScore,
              readabilityScore: 80, // Default for MVP
              keywordMatch: analysisData.subScores.keywordMatch,
              missingSkills: analysisData.missingSkills,
              suggestions: analysisData.suggestions,
            }
          }
        },
        include: { analysis: true }
      });

      // 6. Map extracted skills to Database Skills for Review
      const dbSkills = await resumeIntelligenceService.mapExtractedSkillsToDatabase(parsedData.skills);

      res.status(200).json({
        message: 'Resume parsed successfully. Please review extracted skills.',
        resumeId: savedResume.id,
        parsedData,
        analysis: savedResume.analysis,
        detectedSkills: dbSkills // These go to the frontend for approval
      });
    } catch (error) {
      logger.error('Upload Resume Error:', error);
      res.status(500).json({ error: 'Failed to process resume.' });
    }
  },

  /**
   * POST /api/v1/resume/approve
   * Approves skills and overwrites UserSkill
   */
  approveSkills: async (req, res) => {
    try {
      const userId = req.user.id;
      const { skillIds } = req.body; // Array of UUIDs from the 'Skill' table

      if (!Array.isArray(skillIds)) {
        return res.status(400).json({ error: 'Invalid skillIds format. Expected array.' });
      }

      // Start Transaction: Delete old skills and insert new ones
      await prisma.$transaction(async (tx) => {
        // Option A: Overwrite completely, or Option B: Append.
        // Usually, a new resume defines the new baseline. Let's delete existing.
        await tx.userSkill.deleteMany({ where: { userId } });

        if (skillIds.length > 0) {
          const userSkillsData = skillIds.map(id => ({
            userId,
            skillId: id,
            proficiency: 'INTERMEDIATE' // Default, can be refined later
          }));
          await tx.userSkill.createMany({ data: userSkillsData });
        }
      });

      res.status(200).json({ message: 'Skills successfully updated from resume.' });
    } catch (error) {
      logger.error('Approve Skills Error:', error);
      res.status(500).json({ error: 'Failed to approve skills.' });
    }
  },

  /**
   * GET /api/v1/resume/dashboard
   * Returns the latest resume profile
   */
  getDashboard: async (req, res) => {
    try {
      const userId = req.user.id;
      
      const latestResume = await prisma.resume.findFirst({
        where: { userId },
        orderBy: { version: 'desc' },
        include: { analysis: true }
      });

      if (!latestResume) {
        return res.status(404).json({ error: 'No resume found.' });
      }

      res.status(200).json({
        resume: latestResume
      });
    } catch (error) {
      logger.error('Get Resume Dashboard Error:', error);
      res.status(500).json({ error: 'Failed to fetch resume dashboard.' });
    }
  }
};
