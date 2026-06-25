import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const resumeIntelligenceService = {
  /**
   * Generates a multi-factor Resume Score and suggestions
   */
  analyzeResume: async (parsedData, targetRoleId) => {
    let suggestions = [];
    let missingSkills = [];
    
    // Default sub-scores
    let scores = {
      atsScore: 50, // Base formatting assumption
      skillCoverage: 0,
      projectQuality: 0,
      experienceScore: 0,
      formattingScore: 80, // High assuming it passed parsing
      certificationScore: 0,
      educationScore: 0,
      keywordMatch: 0,
      targetRoleAlignment: 0
    };

    // 1. Education Analysis
    if (parsedData.education && parsedData.education.length > 0) {
      scores.educationScore = 100;
    } else {
      suggestions.push({ type: 'EDUCATION', message: 'No education history found. Consider adding relevant degrees or courses.' });
    }

    // 2. Certification Analysis
    if (parsedData.certifications && parsedData.certifications.length > 0) {
      scores.certificationScore = 100;
    }

    // 3. Experience Analysis
    if (parsedData.experience && parsedData.experience.length > 0) {
      scores.experienceScore = Math.min(100, parsedData.experience.length * 25);
      
      let totalHighlights = 0;
      parsedData.experience.forEach(exp => {
        if (exp.highlights) totalHighlights += exp.highlights.length;
      });

      if (totalHighlights < parsedData.experience.length * 2) {
        suggestions.push({ type: 'EXPERIENCE', message: 'Add more quantifiable bullet points to your experience descriptions.' });
      }
    } else {
      suggestions.push({ type: 'EXPERIENCE', message: 'No work experience found. Add internships, volunteer work, or open-source contributions.' });
    }

    // 4. Project Quality
    if (parsedData.projects && parsedData.projects.length > 0) {
      scores.projectQuality = Math.min(100, parsedData.projects.length * 30);
    } else {
      suggestions.push({ type: 'PROJECTS', message: 'Consider adding technical projects to demonstrate your practical skills.' });
    }

    // 5. Skill & Target Role Alignment
    let userSkillSet = new Set();
    if (parsedData.skills) {
      Object.values(parsedData.skills).forEach(categorySkills => {
        if (Array.isArray(categorySkills)) {
          categorySkills.forEach(s => userSkillSet.add(s.toLowerCase()));
        }
      });
    }

    if (targetRoleId) {
      const role = await prisma.role.findUnique({
        where: { id: targetRoleId },
        include: { roleSkills: { include: { skill: true } } }
      });

      if (role) {
        const requiredSkills = role.roleSkills.map(rs => rs.skill.name.toLowerCase());
        const matchedSkills = requiredSkills.filter(rs => userSkillSet.has(rs));
        
        scores.skillCoverage = requiredSkills.length > 0 ? (matchedSkills.length / requiredSkills.length) * 100 : 100;
        scores.keywordMatch = scores.skillCoverage; // Simple heuristic for now
        scores.targetRoleAlignment = scores.skillCoverage;

        missingSkills = requiredSkills.filter(rs => !userSkillSet.has(rs));
        
        if (missingSkills.length > 0) {
          suggestions.push({ type: 'SKILLS', message: `You are missing key skills for ${role.name}: ${missingSkills.slice(0, 3).join(', ')}.` });
        }
      }
    } else {
      // Generic skill score if no role targeted
      scores.skillCoverage = Math.min(100, userSkillSet.size * 5);
      scores.targetRoleAlignment = 50;
    }

    // Calculate Final Weighted Resume Score
    const weights = {
      atsScore: 0.15,
      skillCoverage: 0.20,
      projectQuality: 0.10,
      experienceScore: 0.20,
      formattingScore: 0.10,
      certificationScore: 0.05,
      educationScore: 0.05,
      keywordMatch: 0.05,
      targetRoleAlignment: 0.10
    };

    const overallScore = Object.keys(weights).reduce((total, key) => total + (scores[key] * weights[key]), 0);

    return {
      resumeScore: Math.round(overallScore),
      subScores: scores,
      suggestions,
      missingSkills
    };
  },

  /**
   * Semantically maps extracted skills to database skills
   */
  mapExtractedSkillsToDatabase: async (extractedSkillsObj) => {
    // Flatten
    const rawSkills = [];
    Object.values(extractedSkillsObj || {}).forEach(arr => {
      if (Array.isArray(arr)) rawSkills.push(...arr);
    });

    if (rawSkills.length === 0) return [];

    // Fetch all system skills
    const systemSkills = await prisma.skill.findMany();
    
    const mapped = [];
    rawSkills.forEach(raw => {
      // Deterministic case-insensitive match
      const exactMatch = systemSkills.find(s => s.name.toLowerCase() === raw.toLowerCase());
      if (exactMatch) {
        mapped.push(exactMatch);
      } else {
        // Fallback: simple inclusion heuristic instead of full LLM semantic search for MVP speed
        const partialMatch = systemSkills.find(s => s.name.toLowerCase().includes(raw.toLowerCase()) || raw.toLowerCase().includes(s.name.toLowerCase()));
        if (partialMatch && !mapped.includes(partialMatch)) {
          mapped.push(partialMatch);
        }
      }
    });

    return mapped;
  }
};
