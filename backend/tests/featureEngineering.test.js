import { describe, it, expect, vi } from 'vitest';
import featureEngineeringService from '../src/services/ml/featureEngineeringService.js';
import { PrismaClient } from '@prisma/client';

vi.mock('@prisma/client', () => {
  const mPrisma = {
    user: {
      findUnique: vi.fn().mockResolvedValue({
        id: 'u1',
        analytics: { averageCompletionRate: 80 },
        gamification: { totalXp: 5000, currentLevel: 5, currentStreak: 10 },
        behavior: { assessmentFrequency: 0.8, learningMinutes: 1000, streakBreaks: 1 },
        roadmaps: [{ progress: 60 }]
      })
    }
  };
  return { PrismaClient: vi.fn(() => mPrisma) };
});

describe('Feature Engineering Service', () => {
  it('should extract correct success features', async () => {
    const features = await featureEngineeringService.extractSuccessFeatures('u1');
    expect(features.length).toBe(8);
    // roadmapCompletionPercent = 60 / 100
    expect(features[0]).toBe(0.6);
  });

  it('should extract correct dropout features', async () => {
    const features = await featureEngineeringService.extractDropoutFeatures('u1');
    expect(features.length).toBe(5);
    // streak breaks = 1/10
    expect(features[3]).toBe(0.1);
  });
});
