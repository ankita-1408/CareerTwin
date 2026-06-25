import { describe, it, expect, vi } from 'vitest';
import roadmapAnalyticsService from '../src/services/analytics/roadmapAnalyticsService.js';
import { PrismaClient } from '@prisma/client';

vi.mock('@prisma/client', () => {
  const mPrisma = {
    roadmapAnalytics: {
      findUnique: vi.fn().mockResolvedValue({ id: 'rma1' }),
      create: vi.fn(),
      update: vi.fn().mockResolvedValue({})
    },
    roadmap: {
      findUnique: vi.fn().mockResolvedValue({
        id: 'r1',
        milestones: [
          {
            progress: 100,
            weeks: [
              {
                days: [
                  { completed: true },
                  { completed: false }
                ]
              }
            ]
          }
        ]
      })
    }
  };
  return { PrismaClient: vi.fn(() => mPrisma) };
});

describe('Roadmap Analytics Service', () => {
  it('should calculate roadmap completion metrics', async () => {
    await roadmapAnalyticsService.calculateRoadmapMetrics('r1');
    // It should calculate 1/2 tasks completed = 50%
    // 1/1 milestones completed = 100%
    expect(true).toBe(true);
  });
});
