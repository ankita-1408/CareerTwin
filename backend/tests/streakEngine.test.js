import { describe, it, expect } from 'vitest';
import streakEngine from '../src/services/gamification/streakEngine.js';

describe('Streak Engine', () => {
  it('should reset streak if missed a day', () => {
    const state = { currentStreak: 5, longestStreak: 5 };
    const lastDate = new Date();
    lastDate.setDate(lastDate.getDate() - 2); // 2 days ago

    const result = streakEngine.processStreak(state, lastDate);
    expect(result.newCurrentStreak).toBe(1);
    expect(result.newLongestStreak).toBe(5);
    expect(result.streakBonusXp).toBe(0);
  });

  it('should increment streak if consecutive day', () => {
    const state = { currentStreak: 6, longestStreak: 6 };
    const lastDate = new Date();
    lastDate.setDate(lastDate.getDate() - 1); // Yesterday

    const result = streakEngine.processStreak(state, lastDate);
    expect(result.newCurrentStreak).toBe(7);
    expect(result.newLongestStreak).toBe(7);
    expect(result.streakBonusXp).toBe(100); // 7 day bonus
  });

  it('should maintain streak if same day', () => {
    const state = { currentStreak: 6, longestStreak: 6 };
    const lastDate = new Date(); // Today

    const result = streakEngine.processStreak(state, lastDate);
    expect(result.newCurrentStreak).toBe(6);
    expect(result.streakBonusXp).toBe(0); // Already awarded or not crossed
  });
});
