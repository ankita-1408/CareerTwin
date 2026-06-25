import { describe, it, expect, vi } from 'vitest';
import badgeEngine from '../src/services/gamification/badgeEngine.js';
import { PrismaClient } from '@prisma/client';

vi.mock('@prisma/client', () => {
  const mPrisma = {
    userBadge: {
      findMany: vi.fn().mockResolvedValue([]),
      create: vi.fn().mockImplementation(async (args) => {
        return { badge: { id: args.data.badgeId, name: 'Mocked Badge' } };
      })
    },
    badge: {
      findMany: vi.fn().mockResolvedValue([
        { id: 'b1', name: 'First Lesson' },
        { id: 'b2', name: '10 Lessons' },
        { id: 'b3', name: '7 Day Streak' }
      ])
    }
  };
  return { PrismaClient: vi.fn(() => mPrisma) };
});

describe('Badge Engine', () => {
  it('should unlock badges based on metrics', async () => {
    const metrics = {
      tasksCompleted: 1,
      projectsCompleted: 0,
      currentStreak: 0
    };

    const unlocked = await badgeEngine.evaluateBadges('user-1', metrics);
    expect(unlocked.length).toBe(1);
    expect(unlocked[0].name).toBe('Mocked Badge');
  });

  it('should unlock streak badges', async () => {
    const metrics = {
      tasksCompleted: 12,
      projectsCompleted: 0,
      currentStreak: 8
    };

    const unlocked = await badgeEngine.evaluateBadges('user-1', metrics);
    // Should theoretically unlock 'First Lesson', '10 Lessons', '7 Day Streak'
    // Since mock logic handles creation, we just verify length is 3
    expect(unlocked.length).toBe(3);
  });
});
