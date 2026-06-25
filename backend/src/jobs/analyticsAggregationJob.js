import cron from 'node-cron';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const initAnalyticsAggregationJob = () => {
  // Run hourly
  cron.schedule('0 * * * *', async () => {
    console.log('Running Analytics Aggregation Job...');
    try {
      // For phase 11 we iterate all users and aggregate
      // In production, we'd use a message queue and batching
      const users = await prisma.userGamification.findMany();
      
      for (const ug of users) {
        // Just demonstrating the aggregation concept
        // Pull latest metrics, update UserAnalytics records
        const roadmaps = await prisma.roadmap.findMany({ where: { userId: ug.userId } });
        const avgProgress = roadmaps.length > 0 
          ? roadmaps.reduce((acc, r) => acc + r.progress, 0) / roadmaps.length 
          : 0;

        await prisma.userAnalytics.updateMany({
          where: { userId: ug.userId },
          data: { averageCompletionRate: avgProgress }
        });
      }

      console.log('Analytics Aggregation Job Completed.');
    } catch (error) {
      console.error('Analytics Aggregation Job Failed:', error);
    }
  });
};
