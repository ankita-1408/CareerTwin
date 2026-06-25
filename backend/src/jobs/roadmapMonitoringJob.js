import cron from 'node-cron';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const initRoadmapMonitoringJob = () => {
  // Run daily at 4:00 AM
  cron.schedule('0 4 * * *', async () => {
    console.log('Running Roadmap Monitoring Job...');
    try {
      const roadmaps = await prisma.roadmap.findMany({
        where: { progress: { lt: 100 } },
        include: { milestones: { include: { weeks: { include: { days: true } } } } }
      });

      for (const roadmap of roadmaps) {
        // Evaluate stalling (just conceptual for Phase 11, prepping events for Phase 12)
        // If a roadmap hasn't been updated in 7 days:
        const msInDay = 24 * 60 * 60 * 1000;
        const daysSinceUpdate = Math.round((new Date() - new Date(roadmap.updatedAt)) / msInDay);
        
        if (daysSinceUpdate > 7) {
          console.log(`Phase 12 Event: STALLED_ROADMAP for Roadmap ${roadmap.id}`);
          // In Phase 12, we will trigger adaptive coaching logic here.
        }
      }
      console.log('Roadmap Monitoring Job Completed.');
    } catch (error) {
      console.error('Roadmap Monitoring Job Failed:', error);
    }
  });
};
