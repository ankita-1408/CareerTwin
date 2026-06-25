import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class RoadmapAnalyticsService {
  async ensureAnalyticsExists(roadmapId) {
    let analytics = await prisma.roadmapAnalytics.findUnique({ where: { roadmapId } });
    if (!analytics) {
      analytics = await prisma.roadmapAnalytics.create({ data: { roadmapId } });
    }
    return analytics;
  }

  async calculateRoadmapMetrics(roadmapId) {
    await this.ensureAnalyticsExists(roadmapId);
    
    const roadmap = await prisma.roadmap.findUnique({
      where: { id: roadmapId },
      include: {
        milestones: {
          include: {
            weeks: {
              include: {
                days: true
              }
            }
          }
        }
      }
    });

    if (!roadmap) return;

    let totalTasks = 0;
    let completedTasks = 0;
    let totalMilestones = roadmap.milestones.length;
    let completedMilestones = 0;

    for (const m of roadmap.milestones) {
      if (m.progress === 100) completedMilestones++;
      for (const w of m.weeks) {
        for (const d of w.days) {
          totalTasks++;
          if (d.completed) completedTasks++;
        }
      }
    }

    const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
    const milestoneCompletion = totalMilestones > 0 ? (completedMilestones / totalMilestones) * 100 : 0;

    await prisma.roadmapAnalytics.update({
      where: { roadmapId },
      data: {
        completionRate,
        milestoneCompletion
      }
    });
  }
}

export default new RoadmapAnalyticsService();
