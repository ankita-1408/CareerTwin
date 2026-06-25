import { describe, it, expect, vi } from 'vitest';
import memoryRetrievalService from '../src/services/memory/memoryRetrievalService.js';
import memoryScoringService from '../src/services/memory/memoryScoringService.js';
import { PrismaClient } from '@prisma/client';

vi.mock('@prisma/client', () => {
  const mPrisma = {
    conversationMemory: {
      findMany: vi.fn().mockResolvedValue([
        { id: '1', memoryValue: 'wants to learn python', confidenceScore: 1.0, updatedAt: new Date() },
        { id: '2', memoryValue: 'prefers video content', confidenceScore: 0.8, updatedAt: new Date() }
      ])
    },
    coachInteraction: {
      findMany: vi.fn().mockResolvedValue([])
    }
  };
  return { PrismaClient: vi.fn(() => mPrisma) };
});

describe('Memory Engine', () => {
  it('should score and retrieve relevant memories', async () => {
    const memories = await memoryRetrievalService.getRelevantMemories('u1', 'I need python help', 5);
    expect(memories.length).toBe(2);
    
    // Keyword match should bump the first memory higher
    expect(memories[0].relevanceScore).toBeGreaterThan(memories[1].relevanceScore);
  });
});
