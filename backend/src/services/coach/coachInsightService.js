import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class CoachInsightService {
  async generateInsight(userId, title, message, category) {
    return prisma.coachInsight.create({
      data: {
        userId,
        title,
        message,
        category
      }
    });
  }

  async getInsights(userId, onlyUnread = false) {
    const where = { userId };
    if (onlyUnread) {
      where.isRead = false;
    }
    return prisma.coachInsight.findMany({
      where,
      orderBy: { createdAt: 'desc' }
    });
  }

  async markAsRead(insightId) {
    return prisma.coachInsight.update({
      where: { id: insightId },
      data: { isRead: true }
    });
  }
}

export default new CoachInsightService();
