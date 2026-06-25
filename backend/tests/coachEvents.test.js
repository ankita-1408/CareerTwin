import { describe, it, expect, vi } from 'vitest';
import coachEventService from '../src/services/coach/coachEventService.js';
import { PrismaClient } from '@prisma/client';

vi.mock('@prisma/client', () => {
  const mPrisma = {
    coachEvent: {
      create: vi.fn().mockResolvedValue({ id: 'e1', type: 'INACTIVE_USER' }),
      findMany: vi.fn().mockResolvedValue([{ id: 'e1', type: 'INACTIVE_USER' }])
    }
  };
  return { PrismaClient: vi.fn(() => mPrisma) };
});

describe('Coach Event Service', () => {
  it('should trigger an event successfully', async () => {
    const ev = await coachEventService.triggerEvent('u1', 'INACTIVE_USER', 'HIGH');
    expect(ev.type).toBe('INACTIVE_USER');
  });

  it('should fetch recent events', async () => {
    const events = await coachEventService.getRecentEvents('u1');
    expect(events.length).toBe(1);
  });
});
