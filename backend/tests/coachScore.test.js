import { describe, it, expect, vi } from 'vitest';
import coachScoreEngine from '../src/services/coach/coachScoreEngine.js';
import gamificationService from '../src/services/gamification/gamificationService.js';
import { PrismaClient } from '@prisma/client';

vi.mock('@prisma/client', () => {
  const mPrisma = {
    userAnalytics: {
      findUnique: vi.fn().mockResolvedValue({ averageCompletionRate: 95, totalAssessments: 3 })
    },
    roadmap: {
      findMany: vi.fn().mockResolvedValue([{ progress: 80 }])
    }
  };
  return { PrismaClient: vi.fn(() => mPrisma) };
});

describe('Coach Score Engine', () => {
  it('should calculate a high score for excellent metrics', async () => {
    vi.spyOn(gamificationService, 'getDashboardProfile').mockResolvedValue({ currentStreak: 10 });
    
    // Base 50
    // CompletionImpact = (95 - 50) * 0.4 = +18 -> 68
    // Streak = +10 -> 78
    // Assessments = +6 -> 84
    // Roadmap Progress = 80/100 * 10 = +8 -> 92
    
    const { coachScore, status } = await coachScoreEngine.calculateScore('u1');
    expect(coachScore).toBe(92);
    expect(status).toBe('Excellent');
  });
});
