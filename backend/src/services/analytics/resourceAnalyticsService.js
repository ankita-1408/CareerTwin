import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class ResourceAnalyticsService {
  async ensureAnalyticsExists(resourceId) {
    let analytics = await prisma.resourceAnalytics.findUnique({ where: { resourceId } });
    if (!analytics) {
      analytics = await prisma.resourceAnalytics.create({ data: { resourceId } });
    }
    return analytics;
  }

  async trackResourceView(resourceId) {
    await this.ensureAnalyticsExists(resourceId);
    await prisma.resourceAnalytics.update({
      where: { resourceId },
      data: { totalViews: { increment: 1 } }
    });
  }

  async trackResourceClick(resourceId) {
    await this.ensureAnalyticsExists(resourceId);
    await prisma.resourceAnalytics.update({
      where: { resourceId },
      data: { totalClicks: { increment: 1 } }
    });
  }

  async trackResourceCompletion(resourceId) {
    await this.ensureAnalyticsExists(resourceId);
    const updated = await prisma.resourceAnalytics.update({
      where: { resourceId },
      data: { totalCompletions: { increment: 1 } }
    });
    
    // Simple effectiveness score: completions / views
    const views = Math.max(updated.totalViews, 1);
    const score = (updated.totalCompletions / views) * 100;
    
    await prisma.resourceAnalytics.update({
      where: { resourceId },
      data: { effectivenessScore: score }
    });
  }
}

export default new ResourceAnalyticsService();
