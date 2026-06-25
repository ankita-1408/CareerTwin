import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import gamificationService from '../src/services/gamification/gamificationService.js';

describe('Gamification API Endpoints', () => {
  it('should return the gamification dashboard profile', async () => {
    vi.spyOn(gamificationService, 'getDashboardProfile').mockResolvedValue({
      level: 4,
      totalXp: 2750,
      currentStreak: 12,
      longestStreak: 18,
      badges: [{ name: 'First Lesson' }],
      roadmapProgress: 65,
      milestonesCompleted: 4
    });

    const res = await request(app).get('/api/v1/gamification/profile').query({ userId: 'user-1' });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.level).toBe(4);
    expect(res.body.data.badges.length).toBe(1);
    expect(res.body.data.roadmapProgress).toBe(65);
  });

  it('should fetch streak data', async () => {
    const res = await request(app).get('/api/v1/gamification/streak').query({ userId: 'user-1' });
    expect(res.status).toBe(200);
    expect(res.body.data.currentStreak).toBe(12);
  });

  it('should fetch badges', async () => {
    const res = await request(app).get('/api/v1/gamification/badges').query({ userId: 'user-1' });
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBe(1);
  });
});
