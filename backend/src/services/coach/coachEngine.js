import coachEventService from './coachEventService.js';
import coachInsightService from './coachInsightService.js';
import coachScoreEngine from './coachScoreEngine.js';
import roadmapOptimizationService from './roadmapOptimizationService.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class CoachEngine {
  
  async getDashboard(userId) {
    const { coachScore, status } = await coachScoreEngine.calculateScore(userId);
    
    // Get latest insight
    const insights = await coachInsightService.getInsights(userId, true);
    const currentInsight = insights.length > 0 
      ? insights[0].message 
      : "You are progressing steadily.";
      
    // Get active risk flags
    const events = await coachEventService.getRecentEvents(userId, 5);
    const riskFlags = events
      .filter(e => e.severity === 'HIGH' || e.severity === 'CRITICAL')
      .map(e => e.type);

    // Hardcoded logic for presentation
    let recommendedAction = "Keep up the good work.";
    if (status === 'Critical') recommendedAction = "Please review your stalled roadmap.";
    else if (status === 'Excellent') recommendedAction = "Consider taking a new assessment.";

    return {
      coachScore,
      status,
      currentInsight,
      riskFlags: [...new Set(riskFlags)],
      recommendedAction
    };
  }

  /**
   * Called by the background job to run analysis on a user
   */
  async runAnalysisCycle(userId) {
    // 1. Detect Inactive User
    const user = await prisma.user.findUnique({ where: { id: userId }, include: { analytics: true } });
    if (!user) return;

    // Simulate inactivity detection
    // In production, we compare last activity timestamp
    // If inactive: await coachEventService.triggerEvent(userId, 'INACTIVE_USER', 'HIGH');

    // 2. High Performer logic
    if (user.analytics && user.analytics.averageCompletionRate > 90) {
      await coachEventService.triggerEvent(userId, 'HIGH_PERFORMER', 'LOW');
      await coachInsightService.generateInsight(userId, "Great Job!", "You completed over 90% of your tasks.", "MOTIVATION");
      
      const roadmaps = await prisma.roadmap.findMany({ where: { userId } });
      for (const r of roadmaps) {
        await roadmapOptimizationService.compressRoadmapForHighPerformer(r.id);
      }
    }

    // 3. Low Completion Rate logic
    if (user.analytics && user.analytics.averageCompletionRate < 40 && user.analytics.totalTasksCompleted > 5) {
      await coachEventService.triggerEvent(userId, 'LOW_COMPLETION_RATE', 'HIGH');
      await coachInsightService.generateInsight(userId, "Need Help?", "We noticed your completion rate has dropped.", "SUPPORT");
      
      const roadmaps = await prisma.roadmap.findMany({ where: { userId } });
      for (const r of roadmaps) {
        await roadmapOptimizationService.expandRoadmapForStrugglingLearner(r.id);
      }
    }
  }
}

export default new CoachEngine();
