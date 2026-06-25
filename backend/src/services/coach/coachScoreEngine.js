import gamificationService from '../gamification/gamificationService.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class CoachScoreEngine {
  /**
   * Computes a 0-100 coaching score for a user
   */
  async calculateScore(userId) {
    let score = 50; // Base score

    try {
      // 1. Completion Rate Factor
      const userAnalytics = await prisma.userAnalytics.findUnique({ where: { userId } });
      if (userAnalytics) {
        // Assume rate is 0-100. Let's scale its impact.
        const completionImpact = (userAnalytics.averageCompletionRate - 50) * 0.4;
        score += completionImpact;
      }

      // 2. Consistency / Streak
      const gamification = await gamificationService.getDashboardProfile(userId);
      if (gamification) {
        // Every day of streak adds 1 point, max 15
        score += Math.min(gamification.currentStreak, 15);
      }

      // 3. Assessments Factor
      if (userAnalytics && userAnalytics.totalAssessments > 0) {
        // Reward taking assessments
        score += Math.min(userAnalytics.totalAssessments * 2, 10);
      }

      // 4. Roadmap Progress Factor
      const roadmaps = await prisma.roadmap.findMany({ where: { userId } });
      const avgProgress = roadmaps.length > 0 
        ? roadmaps.reduce((acc, r) => acc + r.progress, 0) / roadmaps.length 
        : 0;
      
      score += (avgProgress / 100) * 10;

    } catch (e) {
      console.warn('Error calculating coach score', e);
    }

    // Clamp between 0 and 100
    const finalScore = Math.max(0, Math.min(100, Math.round(score)));
    
    let status = 'Critical';
    if (finalScore >= 90) status = 'Excellent';
    else if (finalScore >= 70) status = 'Good';
    else if (finalScore >= 50) status = 'At Risk';

    return {
      coachScore: finalScore,
      status
    };
  }
}

export default new CoachScoreEngine();
