import { PrismaClient } from '@prisma/client';
import userAnalyticsService from './userAnalyticsService.js';
import resourceAnalyticsService from './resourceAnalyticsService.js';
import roadmapAnalyticsService from './roadmapAnalyticsService.js';
import gamificationService from '../gamification/gamificationService.js';

const prisma = new PrismaClient();

export class AnalyticsService {
  
  /**
   * Tracks telemetry events emitted from the frontend or backend controllers
   */
  async trackEvent(eventType, payload) {
    switch (eventType) {
      case 'TASK_COMPLETED':
        await userAnalyticsService.trackTaskCompletion(payload.userId, payload.isAssessment, payload.estimatedMinutes);
        await roadmapAnalyticsService.calculateRoadmapMetrics(payload.roadmapId);
        break;
      
      case 'RESOURCE_VIEWED':
        await userAnalyticsService.trackResourceView(payload.userId);
        await resourceAnalyticsService.trackResourceView(payload.resourceId);
        break;

      case 'RESOURCE_CLICKED':
        await resourceAnalyticsService.trackResourceClick(payload.resourceId);
        break;
      
      case 'RESOURCE_COMPLETED':
        await resourceAnalyticsService.trackResourceCompletion(payload.resourceId);
        break;
    }
    
    // We could persist raw events to a timeseries DB here if needed.
  }

  /**
   * Generates the Analytics Dashboard Contract
   */
  async getDashboard(userId) {
    let userAnalytics = await prisma.userAnalytics.findUnique({ where: { userId } });
    if (!userAnalytics) {
      userAnalytics = await userAnalyticsService.ensureAnalyticsExists(userId);
    }

    // Pull current streak
    let currentStreak = 0;
    try {
      const gamiProfile = await gamificationService.getDashboardProfile(userId);
      if (gamiProfile) {
        currentStreak = gamiProfile.currentStreak;
      }
    } catch (e) {
      console.warn('Could not fetch gamification streak', e);
    }

    // Pull roadmap progress
    const roadmaps = await prisma.roadmap.findMany({ where: { userId } });
    const avgProgress = roadmaps.length > 0 
      ? roadmaps.reduce((acc, r) => acc + r.progress, 0) / roadmaps.length 
      : 0;

    return {
      tasksCompleted: userAnalytics.totalTasksCompleted,
      resourcesViewed: userAnalytics.totalResourcesViewed,
      averageCompletionRate: avgProgress, // We align this with roadmap average for user
      totalLearningHours: Math.round(userAnalytics.totalLearningMinutes / 60),
      currentStreak,
      roadmapProgress: avgProgress
    };
  }
}

export default new AnalyticsService();
