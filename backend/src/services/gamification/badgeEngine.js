import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Handles evaluation and unlocking of badges
 */
export class BadgeEngine {
  
  /**
   * Evaluates if a user qualifies for any new badges based on their current state
   * @param {String} userId 
   * @param {Object} metrics - Contextual metrics (e.g. { tasksCompleted: 10, projectsCompleted: 1, currentStreak: 7 })
   */
  async evaluateBadges(userId, metrics) {
    const unlockedBadges = [];

    // 1. Fetch user's current badges to avoid re-awarding
    const existingUserBadges = await prisma.userBadge.findMany({
      where: { userId },
      include: { badge: true }
    });
    const ownedBadgeNames = new Set(existingUserBadges.map(ub => ub.badge.name));

    // 2. Fetch all available badges
    const allBadges = await prisma.badge.findMany();

    // 3. Define mapping logic
    for (const badge of allBadges) {
      if (ownedBadgeNames.has(badge.name)) continue;

      let qualifies = false;

      // Logic mapping based on badge names
      switch(badge.name) {
        case 'First Lesson': qualifies = metrics.tasksCompleted >= 1; break;
        case '10 Lessons': qualifies = metrics.tasksCompleted >= 10; break;
        case '50 Lessons': qualifies = metrics.tasksCompleted >= 50; break;
        case '100 Lessons': qualifies = metrics.tasksCompleted >= 100; break;
        
        case 'First Project': qualifies = metrics.projectsCompleted >= 1; break;
        case '5 Projects': qualifies = metrics.projectsCompleted >= 5; break;
        case '10 Projects': qualifies = metrics.projectsCompleted >= 10; break;

        case '7 Day Streak': qualifies = metrics.currentStreak >= 7; break;
        case '30 Day Streak': qualifies = metrics.currentStreak >= 30; break;
        case '100 Day Streak': qualifies = metrics.currentStreak >= 100; break;
      }

      if (qualifies) {
        // Unlock badge
        const userBadge = await prisma.userBadge.create({
          data: {
            userId,
            badgeId: badge.id
          },
          include: { badge: true }
        });
        unlockedBadges.push(userBadge.badge);
      }
    }

    return unlockedBadges;
  }
}

export default new BadgeEngine();
