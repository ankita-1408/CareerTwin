import analyticsService from '../services/analytics/analyticsService.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getDashboard = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.query?.userId || 'mock-user-id';
    const dashboard = await analyticsService.getDashboard(userId);
    return res.status(200).json({ success: true, data: dashboard });
  } catch (error) {
    next(error);
  }
};

export const getResourcesAnalytics = async (req, res, next) => {
  try {
    const analytics = await prisma.resourceAnalytics.findMany({
      include: { resource: { select: { title: true, type: true } } },
      orderBy: { effectivenessScore: 'desc' },
      take: 20
    });
    return res.status(200).json({ success: true, data: analytics });
  } catch (error) {
    next(error);
  }
};

export const getRoadmapsAnalytics = async (req, res, next) => {
  try {
    const analytics = await prisma.roadmapAnalytics.findMany({
      include: { roadmap: { select: { title: true, status: true } } }
    });
    return res.status(200).json({ success: true, data: analytics });
  } catch (error) {
    next(error);
  }
};

export const getUsersAnalytics = async (req, res, next) => {
  try {
    const analytics = await prisma.userAnalytics.findMany({
      include: { user: { select: { email: true } } }
    });
    return res.status(200).json({ success: true, data: analytics });
  } catch (error) {
    next(error);
  }
};

export const getLeaderboard = async (req, res, next) => {
  try {
    // Top 10 by average completion rate
    const topUsers = await prisma.userAnalytics.findMany({
      orderBy: { averageCompletionRate: 'desc' },
      take: 10,
      include: { user: { select: { id: true, email: true } } }
    });

    const leaderboard = topUsers.map((a, i) => ({
      rank: i + 1,
      userId: a.user.id,
      email: a.user.email,
      averageCompletionRate: a.averageCompletionRate
    }));

    return res.status(200).json({ success: true, data: leaderboard });
  } catch (error) {
    next(error);
  }
};
