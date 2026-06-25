import { describe, it, expect, vi } from 'vitest';
import coachInsightService from '../src/services/coach/coachInsightService.js';
import { PrismaClient } from '@prisma/client';

vi.mock('@prisma/client', () => {
  const mPrisma = {
    coachInsight: {
      create: vi.fn().mockResolvedValue({ id: 'i1', title: 'Great Job!' }),
      findMany: vi.fn().mockResolvedValue([
        { id: 'i1', title: 'Great Job!', isRead: false }
      ]),
      update: vi.fn()
    }
  };
  return { PrismaClient: vi.fn(() => mPrisma) };
});

describe('Coach Insight Service', () => {
  it('should create an insight', async () => {
    const res = await coachInsightService.generateInsight('u1', 'Title', 'Msg', 'CAT');
    expect(res.id).toBe('i1');
  });

  it('should fetch unread insights', async () => {
    const res = await coachInsightService.getInsights('u1', true);
    expect(res.length).toBe(1);
    expect(res[0].isRead).toBe(false);
  });
});
