import { describe, it, expect } from 'vitest';
import xpEngine from '../src/services/gamification/xpEngine.js';

describe('XP Engine', () => {
  it('should calculate base XP correctly', () => {
    expect(xpEngine.calculateBaseXp('TASK_LEARNING')).toBe(25);
    expect(xpEngine.calculateBaseXp('TASK_ASSESSMENT')).toBe(100);
    expect(xpEngine.calculateBaseXp('MILESTONE')).toBe(500);
    expect(xpEngine.calculateBaseXp('UNKNOWN')).toBe(0);
  });

  it('should evaluate task XP dynamically', () => {
    expect(xpEngine.evaluateTaskXp({ title: 'Learn React Components' })).toBe(25);
    expect(xpEngine.evaluateTaskXp({ title: 'React Practice Project' })).toBe(40);
    expect(xpEngine.evaluateTaskXp({ title: 'React Assessment Quiz' })).toBe(100);
  });
});
