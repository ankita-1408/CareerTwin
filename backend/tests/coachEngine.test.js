import { describe, it, expect, vi } from 'vitest';
import coachEngine from '../src/services/coach/coachEngine.js';
import coachScoreEngine from '../src/services/coach/coachScoreEngine.js';
import coachInsightService from '../src/services/coach/coachInsightService.js';
import coachEventService from '../src/services/coach/coachEventService.js';

describe('Coach Engine Service', () => {
  it('should return a properly formatted dashboard payload', async () => {
    vi.spyOn(coachScoreEngine, 'calculateScore').mockResolvedValue({
      coachScore: 84,
      status: 'Good'
    });
    vi.spyOn(coachInsightService, 'getInsights').mockResolvedValue([
      { message: 'You are progressing steadily.' }
    ]);
    vi.spyOn(coachEventService, 'getRecentEvents').mockResolvedValue([
      { type: 'STALLED_ROADMAP', severity: 'HIGH' },
      { type: 'FAST_LEARNER', severity: 'LOW' }
    ]);

    const dashboard = await coachEngine.getDashboard('u1');
    expect(dashboard.coachScore).toBe(84);
    expect(dashboard.status).toBe('Good');
    expect(dashboard.currentInsight).toBe('You are progressing steadily.');
    expect(dashboard.riskFlags).toContain('STALLED_ROADMAP');
    expect(dashboard.riskFlags).not.toContain('FAST_LEARNER'); // Low severity excluded
  });
});
