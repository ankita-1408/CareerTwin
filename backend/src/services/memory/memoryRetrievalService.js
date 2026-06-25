import { PrismaClient } from '@prisma/client';
import memoryScoringService from './memoryScoringService.js';

const prisma = new PrismaClient();

export class MemoryRetrievalService {
  /**
   * Retrieves top N memories relevant to the user's current context.
   */
  async getRelevantMemories(userId, prompt, limit = 5) {
    const rawMemories = await prisma.conversationMemory.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' }
    });

    if (!rawMemories.length) return [];

    const scored = memoryScoringService.scoreMemories(rawMemories, prompt);
    return scored.slice(0, limit);
  }

  /**
   * Retrieves the last N interaction turns for context windowing.
   */
  async getRecentInteractions(userId, limit = 5) {
    return await prisma.coachInteraction.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: limit
    });
  }
}

export default new MemoryRetrievalService();
