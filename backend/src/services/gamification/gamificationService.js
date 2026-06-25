import { PrismaClient } from '@prisma/client';
import xpEngine from './xpEngine.js';
import levelEngine from './levelEngine.js';
import streakEngine from './streakEngine.js';
import badgeEngine from './badgeEngine.js';

const prisma = new PrismaClient();

export class GamificationService {
  
  /**
   * Orchestrates the entire gamification flow when a task is completed.
   * Calculates XP, evaluates streaks, updates levels, and unlocks badges.
   */
  async processTaskCompletion(userId, task) {
    let gamification = await prisma.userGamification.findUnique({
      where: { userId }
    });

    if (!gamification) {
      gamification = await prisma.userGamification.create({
        data: { userId }
      });
    }

    // 1. Calculate Base Task XP
    let xpAwarded = xpEngine.evaluateTaskXp(task);

    // 2. Evaluate Streaks & Bonus XP
    const streakResult = streakEngine.processStreak(gamification, gamification.updatedAt);
    xpAwarded += streakResult.streakBonusXp;

    // 3. Update Total XP
    const newTotalXp = gamification.totalXp + xpAwarded;

    // 4. Calculate Level
    const newLevel = levelEngine.calculateLevel(newTotalXp);
    const leveledUp = newLevel > gamification.currentLevel;

    // 5. Update DB
    const updatedGamification = await prisma.userGamification.update({
      where: { userId },
      data: {
        totalXp: newTotalXp,
        currentLevel: newLevel,
        currentStreak: streakResult.newCurrentStreak,
        longestStreak: streakResult.newLongestStreak
      }
    });

    // 6. Evaluate Badges (we need some metrics, we can do a rough estimation or fetch exact counts)
    // For performance in Phase 10, we'll estimate metrics from the user's gamification state or roadmaps
    const completedTasksCount = await prisma.dayTask.count({
      where: { completed: true, weekPlan: { milestone: { roadmap: { userId } } } }
    });
    
    // Let's assume assessments are 'projects' for badge mapping
    const completedProjectsCount = await prisma.dayTask.count({
      where: { 
        completed: true, 
        title: { contains: 'Assessment' },
        weekPlan: { milestone: { roadmap: { userId } } } 
      }
    });

    const metrics = {
      tasksCompleted: completedTasksCount,
      projectsCompleted: completedProjectsCount,
      currentStreak: updatedGamification.currentStreak
    };

    const newBadges = await badgeEngine.evaluateBadges(userId, metrics);

    return {
      xpAwarded,
      streakBonus: streakResult.streakBonusXp,
      newTotalXp,
      newLevel,
      leveledUp,
      newBadges,
      currentStreak: updatedGamification.currentStreak
    };
  }

  /**
   * Gets the full gamification dashboard profile for a user
   */
  async getDashboardProfile(userId) {
    const gamification = await prisma.userGamification.findUnique({
      where: { userId },
      include: { badges: { include: { badge: true } } }
    });

    if (!gamification) return null;

    // Calculate generic roadmap progress logic
    const roadmaps = await prisma.roadmap.findMany({ where: { userId } });
    const avgProgress = roadmaps.length > 0 
      ? roadmaps.reduce((acc, r) => acc + r.progress, 0) / roadmaps.length
      : 0;
    
    // Completed milestones
    const milestonesCompleted = await prisma.milestone.count({
      where: { roadmap: { userId }, progress: 100 }
    });

    return {
      level: gamification.currentLevel,
      totalXp: gamification.totalXp,
      currentStreak: gamification.currentStreak,
      longestStreak: gamification.longestStreak,
      badges: gamification.badges.map(ub => ub.badge),
      roadmapProgress: avgProgress,
      milestonesCompleted
    };
  }
}

export default new GamificationService();
