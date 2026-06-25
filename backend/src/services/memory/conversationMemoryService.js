import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class ConversationMemoryService {
  /**
   * Stores a distinct fact about the user.
   */
  async storeMemory(userId, memoryType, memoryValue, confidenceScore = 1.0) {
    try {
      return await prisma.conversationMemory.create({
        data: {
          userId,
          memoryType,
          memoryValue,
          confidenceScore
        }
      });
    } catch (e) {
      console.error('[MemoryService] Error storing memory:', e);
      throw e;
    }
  }

  /**
   * Logs a user-coach interaction
   */
  async logInteraction(userId, prompt, response, detectedIntent, detectedEmotion = 'NEUTRAL') {
    try {
      return await prisma.coachInteraction.create({
        data: {
          userId,
          prompt,
          response,
          detectedIntent,
          detectedEmotion
        }
      });
    } catch (e) {
      console.error('[MemoryService] Error logging interaction:', e);
      throw e;
    }
  }
}

export default new ConversationMemoryService();
