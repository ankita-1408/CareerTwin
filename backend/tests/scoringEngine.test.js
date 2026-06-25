import { describe, it, expect } from 'vitest';
import { calculateScore } from '../src/resource-discovery/ranking/scoringEngine.js';

describe('Scoring Engine', () => {
  it('should calculate score for a fully populated verified resource', () => {
    const resource = {
      sourceVerified: true,
      views: 10000000, // log10(10M) = 7 -> popularity 1.0
      rating: 5.0, // engagement 1.0
      isFree: true
    };
    
    // (1.0 * 0.45) + (1.0 * 0.20) + (1.0 * 0.10) + (1.0 * 0.10) + (1.0 * 0.10) + (1.0 * 0.05) = 1.0
    const score = calculateScore(resource, { relevanceScore: 1.0, daysOld: 0 });
    expect(score).toBe(1.0);
  });

  it('should calculate score for a poor quality paid resource', () => {
    const resource = {
      sourceVerified: false,
      views: 10, // log10(10) = 1 -> pop = 1/7 = 0.1428
      rating: 1.0, // 1/5 = 0.2
      isFree: false
    };

    // Relevance(1)*0.45 + OS(0)*0.20 + Pop(0.1428)*0.10 + Eng(0.2)*0.10 + Free(0)*0.10 + Fresh(1)*0.05
    // 0.45 + 0 + 0.01428 + 0.02 + 0 + 0.05 = 0.5343
    const score = calculateScore(resource, { relevanceScore: 1.0, daysOld: 0 });
    expect(score).toBeCloseTo(0.5343, 3);
  });

  it('should handle missing metrics gracefully', () => {
    const resource = {
      sourceVerified: false,
      isFree: true
    };
    
    // Default popularity = 0.5, engagement = 0.5
    // Rel(1)*0.45 + OS(0)*0.20 + Pop(0.5)*0.10 + Eng(0.5)*0.10 + Free(1)*0.10 + Fresh(1)*0.05
    // 0.45 + 0 + 0.05 + 0.05 + 0.10 + 0.05 = 0.70
    const score = calculateScore(resource, { relevanceScore: 1.0, daysOld: 0 });
    expect(score).toBe(0.70);
  });
});
