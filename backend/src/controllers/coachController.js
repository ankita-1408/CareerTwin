import coachEngine from '../services/coach/coachEngine.js';
import coachEventService from '../services/coach/coachEventService.js';
import coachInsightService from '../services/coach/coachInsightService.js';
import coachScoreEngine from '../services/coach/coachScoreEngine.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getCoachProfile = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.query?.userId || 'mock-user-id';
    const profile = await coachEngine.getDashboard(userId);
    return res.status(200).json({ success: true, data: profile });
  } catch (error) {
    next(error);
  }
};

export const getCoachEvents = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.query?.userId || 'mock-user-id';
    const events = await coachEventService.getRecentEvents(userId, 20);
    return res.status(200).json({ success: true, data: events });
  } catch (error) {
    next(error);
  }
};

export const getCoachInsights = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.query?.userId || 'mock-user-id';
    const insights = await coachInsightService.getInsights(userId, false);
    return res.status(200).json({ success: true, data: insights });
  } catch (error) {
    next(error);
  }
};

export const getCoachScore = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.query?.userId || 'mock-user-id';
    const score = await coachScoreEngine.calculateScore(userId);
    return res.status(200).json({ success: true, data: score });
  } catch (error) {
    next(error);
  }
};

export const getRoadmapAdjustments = async (req, res, next) => {
  try {
    const roadmapId = req.query?.roadmapId;
    if (!roadmapId) {
      return res.status(400).json({ success: false, message: "roadmapId required" });
    }
    const adjustments = await prisma.roadmapAdjustment.findMany({
      where: { roadmapId },
      orderBy: { createdAt: 'desc' }
    });
    return res.status(200).json({ success: true, data: adjustments });
  } catch (error) {
    next(error);
  }
};
