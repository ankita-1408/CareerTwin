import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class CoachEventService {
  async triggerEvent(userId, type, severity, metadata = {}) {
    console.log(`[AI Coach] Triggered ${type} for User ${userId}`);
    return prisma.coachEvent.create({
      data: {
        userId,
        type,
        severity,
        metadata
      }
    });
  }

  async getRecentEvents(userId, limit = 10) {
    return prisma.coachEvent.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: limit
    });
  }
}

export default new CoachEventService();
