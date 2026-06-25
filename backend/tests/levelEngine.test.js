import { describe, it, expect } from 'vitest';
import levelEngine from '../src/services/gamification/levelEngine.js';

describe('Level Engine', () => {
  it('should return correct level based on total XP', () => {
    expect(levelEngine.calculateLevel(0)).toBe(1);
    expect(levelEngine.calculateLevel(499)).toBe(1);
    expect(levelEngine.calculateLevel(500)).toBe(2);
    expect(levelEngine.calculateLevel(1300)).toBe(3);
    expect(levelEngine.calculateLevel(100000)).toBe(9);
    expect(levelEngine.calculateLevel(200000)).toBe(10); // max level test
  });
});
