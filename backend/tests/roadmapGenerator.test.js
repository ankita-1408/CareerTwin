import { describe, it, expect, vi } from 'vitest';
import roadmapGeneratorService from '../src/services/roadmapGeneratorService.js';
import recommendationService from '../src/services/recommendationService.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// We mock the DB functions so we don't have to populate an entire set of related data for unit testing
vi.mock('@prisma/client', () => {
  const mPrisma = {
    roadmap: {
      create: vi.fn().mockResolvedValue({ id: 'roadmap-1', title: 'Test Roadmap', progress: 0 }),
      findUnique: vi.fn().mockResolvedValue({ id: 'roadmap-1', title: 'Test Roadmap', progress: 0, milestones: [] })
    },
    milestone: {
      create: vi.fn().mockResolvedValue({ id: 'milestone-1', sequence: 1 })
    },
    weekPlan: {
      create: vi.fn().mockResolvedValue({ id: 'week-1', weekNumber: 1 })
    },
    dayTask: {
      create: vi.fn().mockResolvedValue({ id: 'day-1', dayNumber: 1 })
    },
    dayTaskResource: {
      create: vi.fn().mockResolvedValue({ id: 'day-res-1' })
    }
  };
  return { PrismaClient: vi.fn(() => mPrisma) };
});

describe('Roadmap Generator Service', () => {
  it('should throw an error if no missing skills found', async () => {
    vi.spyOn(recommendationService, 'recommendForRole').mockResolvedValue([]);
    await expect(roadmapGeneratorService.generateRoadmap('user-1', 'role-1'))
      .rejects.toThrow('No missing skills found');
  });

  it('should correctly calculate duration bins', () => {
    expect(roadmapGeneratorService._calculateDurationBin(20)).toBe(30);
    expect(roadmapGeneratorService._calculateDurationBin(40)).toBe(60);
    expect(roadmapGeneratorService._calculateDurationBin(75)).toBe(90);
    expect(roadmapGeneratorService._calculateDurationBin(150)).toBe(180);
  });
});
