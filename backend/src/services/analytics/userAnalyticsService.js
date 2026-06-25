import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class UserAnalyticsService {
  async ensureAnalyticsExists(userId) {
    let analytics = await prisma.userAnalytics.findUnique({ where: { userId } });
    if (!analytics) {
      analytics = await prisma.userAnalytics.create({ data: { userId } });
    }
    return analytics;
  }

  async trackTaskCompletion(userId, isAssessment = false, estimatedMinutes = 0) {
    await this.ensureAnalyticsExists(userId);
    
    await prisma.userAnalytics.update({
      where: { userId },
      data: {
        totalTasksCompleted: { increment: 1 },
        totalAssessments: isAssessment ? { increment: 1 } : undefined,
        totalLearningMinutes: { increment: estimatedMinutes }
      }
    });
  }

  async trackResourceView(userId) {
    await this.ensureAnalyticsExists(userId);
    await prisma.userAnalytics.update({
      where: { userId },
      data: { totalResourcesViewed: { increment: 1 } }
    });
  }
}

export default new UserAnalyticsService();
