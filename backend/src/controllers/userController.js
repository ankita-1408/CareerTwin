import { PrismaClient } from '@prisma/client';
import skillGapService from '../services/skillGapService.js';
import roadmapGeneratorService from '../services/roadmapGeneratorService.js';
import logger from '../utils/logger.js';

const prisma = new PrismaClient();

export const submitOnboarding = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { targetRoleId, domainId, currentSkillIds = [], learningStyle = 'VISUAL' } = req.body;

    if (!targetRoleId) {
      return res.status(400).json({ success: false, message: 'targetRoleId is required' });
    }

    // Update user profile
    await prisma.user.update({
      where: { id: userId },
      data: {
        targetRoleId,
        domainId,
        learningPref: {
          upsert: {
            create: { preferredFormat: learningStyle },
            update: { preferredFormat: learningStyle }
          }
        }
      }
    });

    // Clear existing skills to prevent duplicates, then insert new ones
    await prisma.userSkill.deleteMany({
      where: { userId }
    });

    if (currentSkillIds.length > 0) {
      const skillsToInsert = currentSkillIds.map(skillId => ({
        userId,
        skillId,
        proficiency: 'BEGINNER' // default
      }));
      await prisma.userSkill.createMany({
        data: skillsToInsert
      });
    }

    // Execute skill gap and roadmap generation
    const roadmap = await roadmapGeneratorService.generateRoadmap(
      userId,
      targetRoleId,
      currentSkillIds,
      'My Career Roadmap'
    );

    // Mark onboarding as complete
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { onboardingCompleted: true }
    });

    // Clean up response user
    const { passwordHash, ...userWithoutPassword } = updatedUser;

    return res.status(201).json({
      success: true,
      message: 'Onboarding completed successfully',
      data: {
        user: userWithoutPassword,
        roadmapId: roadmap.id
      }
    });
  } catch (error) {
    logger.error(error, 'Error submitting onboarding');
    next(error);
  }
};

export const getProfile = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        userSkills: { include: { skill: true } },
        learningPref: true
      }
    });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const { passwordHash, ...userWithoutPassword } = user;
    return res.status(200).json({ success: true, data: userWithoutPassword });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { name, targetRoleId, domainId } = req.body;

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        ...(name !== undefined && { name }),
        ...(targetRoleId !== undefined && { targetRoleId }),
        ...(domainId !== undefined && { domainId })
      }
    });

    const { passwordHash, ...userWithoutPassword } = updatedUser;
    return res.status(200).json({ success: true, data: userWithoutPassword });
  } catch (error) {
    next(error);
  }
};

export const getUserSkills = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const skills = await prisma.userSkill.findMany({
      where: { userId },
      include: { skill: true }
    });
    return res.status(200).json({ success: true, data: skills });
  } catch (error) {
    next(error);
  }
};

export const updateUserSkills = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { currentSkillIds } = req.body;

    if (!Array.isArray(currentSkillIds)) {
      return res.status(400).json({ success: false, message: 'currentSkillIds must be an array' });
    }

    await prisma.userSkill.deleteMany({ where: { userId } });
    
    if (currentSkillIds.length > 0) {
      await prisma.userSkill.createMany({
        data: currentSkillIds.map(skillId => ({
          userId,
          skillId,
          proficiency: 'BEGINNER'
        }))
      });
    }

    return res.status(200).json({ success: true, message: 'Skills updated successfully' });
  } catch (error) {
    next(error);
  }
};
