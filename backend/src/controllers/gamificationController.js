import gamificationService from '../services/gamification/gamificationService.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getProfile = async (req, res, next) => {
  try {
    // For testing without auth, fallback to body or mock ID
    const userId = req.user?.id || req.body?.userId || req.query?.userId || 'mock-user-id';
    
    let dashboard = await gamificationService.getDashboardProfile(userId);
    
    if (!dashboard) {
      // Auto-create if not exists
      await prisma.userGamification.create({ data: { userId } });
      dashboard = await gamificationService.getDashboardProfile(userId);
    }

    return res.status(200).json({ success: true, data: dashboard });
  } catch (error) {
    next(error);
  }
};

export const getBadges = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.query?.userId || 'mock-user-id';
    const profile = await gamificationService.getDashboardProfile(userId);
    return res.status(200).json({ success: true, data: profile?.badges || [] });
  } catch (error) {
    next(error);
  }
};

export const getAchievements = async (req, res, next) => {
  try {
    const achievements = await prisma.achievement.findMany();
    return res.status(200).json({ success: true, data: achievements });
  } catch (error) {
    next(error);
  }
};

export const getStreak = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.query?.userId || 'mock-user-id';
    const profile = await gamificationService.getDashboardProfile(userId);
    return res.status(200).json({ 
      success: true, 
      data: { 
        currentStreak: profile?.currentStreak || 0,
        longestStreak: profile?.longestStreak || 0
      } 
    });
  } catch (error) {
    next(error);
  }
};

export const getLeaderboard = async (req, res, next) => {
  try {
    // Top 10 by totalXp
    const topUsers = await prisma.userGamification.findMany({
      orderBy: { totalXp: 'desc' },
      take: 10,
      include: { user: { select: { id: true, email: true } } }
    });

    const leaderboard = topUsers.map((g, i) => ({
      rank: i + 1,
      userId: g.user.id,
      email: g.user.email,
      totalXp: g.totalXp,
      level: g.currentLevel
    }));

    return res.status(200).json({ success: true, data: leaderboard });
  } catch (error) {
    next(error);
  }
};
