import { describe, it, expect, vi } from 'vitest';
import roadmapGeneratorService from '../src/services/roadmapGeneratorService.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

vi.mock('@prisma/client', () => {
  const mPrisma = {
    dayTask: {
      update: vi.fn().mockResolvedValue({ 
        id: 'task-1', 
        title: 'Test Task',
        completed: true, 
        weekPlanId: 'week-1',
        weekPlan: { 
          milestoneId: 'mile-1',
          milestone: { roadmapId: 'road-1' }
        } 
      }),
      findMany: vi.fn().mockResolvedValue([
        { id: 'task-1', completed: true },
        { id: 'task-2', completed: false }
      ]),
      count: vi.fn().mockResolvedValue(1)
    },
    milestone: {
      update: vi.fn().mockResolvedValue({}),
      findMany: vi.fn().mockResolvedValue([
        { id: 'mile-1', progress: 50 },
        { id: 'mile-2', progress: 0 }
      ])
    },
    roadmap: {
      update: vi.fn().mockResolvedValue({ userId: 'user-1' }),
      findUnique: vi.fn().mockResolvedValue({
        id: 'r1',
        milestones: []
      })
    },
    userGamification: {
      findUnique: vi.fn().mockResolvedValue({ id: 'gamification-1', userId: 'user-1', totalXp: 100, currentLevel: 1, currentStreak: 0 }),
      create: vi.fn(),
      update: vi.fn().mockResolvedValue({ currentStreak: 1, totalXp: 125, currentLevel: 1 })
    },
    userBadge: {
      findMany: vi.fn().mockResolvedValue([]),
      create: vi.fn()
    },
    badge: {
      findMany: vi.fn().mockResolvedValue([])
    },
    userAnalytics: {
      findUnique: vi.fn().mockResolvedValue({ id: 'ua1', userId: 'user-1' }),
      create: vi.fn(),
      update: vi.fn().mockResolvedValue({})
    },
    roadmapAnalytics: {
      findUnique: vi.fn().mockResolvedValue({ id: 'rma1', roadmapId: 'r1' }),
      create: vi.fn(),
      update: vi.fn().mockResolvedValue({})
    }
  };
  return { PrismaClient: vi.fn(() => mPrisma) };
});

describe('Roadmap Progress Tracker', () => {
  it('should roll up progress when a task is completed', async () => {
    const result = await roadmapGeneratorService.completeTaskAndRollupProgress('task-1');

    // Expected: 1 out of 2 tasks completed = 50% milestone progress
    expect(result.milestoneProgress).toBe(50);
    
    // Expected: Milestone 1 is 50%, Milestone 2 is 0%. Average = 25% roadmap progress
    expect(result.roadmapProgress).toBe(25);

    expect(result.taskCompleted).toBe('task-1');
  });
});
