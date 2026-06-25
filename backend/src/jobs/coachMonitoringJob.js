import cron from 'node-cron';
import { PrismaClient } from '@prisma/client';
import coachEngine from '../services/coach/coachEngine.js';

const prisma = new PrismaClient();

export const initCoachMonitoringJob = () => {
  // Run daily at 5:00 AM
  cron.schedule('0 5 * * *', async () => {
    console.log('Running Coach Monitoring Job...');
    try {
      const users = await prisma.user.findMany({ select: { id: true } });
      for (const user of users) {
        await coachEngine.runAnalysisCycle(user.id);
      }
      console.log('Coach Monitoring Job Completed.');
    } catch (error) {
      console.error('Coach Monitoring Job Failed:', error);
    }
  });
};
