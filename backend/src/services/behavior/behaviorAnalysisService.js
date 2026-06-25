import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class BehaviorAnalysisService {
  /**
   * Tracks user study times, format preferences, and resource interactions.
   */
  async updateBehaviorProfile(userId) {
    try {
      const interactions = await prisma.userResourceInteraction.findMany({
        where: { userId }
      });

      const recs = await prisma.recommendationHistory.findMany({
        where: { userId }
      });

      const behavior = await prisma.userBehavior.findUnique({
        where: { userId }
      });

      // Basic aggregation logic for profile
      const acceptedRecs = recs.filter(r => r.accepted).length;
      const completedRecs = recs.filter(r => r.completed).length;

      // Ensure behavior record exists
      if (!behavior) {
        await prisma.userBehavior.create({
          data: {
            userId,
            learningMinutes: interactions.length * 10, // Mock heuristic
            completionPatterns: {
              acceptedRecs,
              completedRecs
            }
          }
        });
      } else {
        await prisma.userBehavior.update({
          where: { userId },
          data: {
            learningMinutes: { increment: 10 },
            completionPatterns: {
              acceptedRecs,
              completedRecs
            }
          }
        });
      }

      return true;
    } catch (e) {
      console.warn('[BehaviorAnalysis] Failed to update behavior profile', e);
      return false;
    }
  }

  async trackRecommendation(userId, resourceId, accepted = true) {
    try {
      await prisma.recommendationHistory.create({
        data: {
          userId,
          resourceId,
          accepted
        }
      });
      await this.updateBehaviorProfile(userId);
    } catch (e) {
      console.warn('[BehaviorAnalysis] Failed to track recommendation', e);
    }
  }
}

export default new BehaviorAnalysisService();
