import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import roadmapGeneratorService from '../src/services/roadmapGeneratorService.js';

describe('Roadmap API Endpoints', () => {
  it('should return 400 or 500 when no missing skills are found', async () => {
    // Mock the service to throw expected error
    vi.spyOn(roadmapGeneratorService, 'generateRoadmap').mockRejectedValue(new Error('No missing skills found.'));

    const res = await request(app)
      .post('/api/v1/roadmaps/generate')
      .send({ targetRoleId: 'role-123', currentSkillIds: [], title: 'My Roadmap' });

    // Assuming the errorMiddleware catches it and sends 500 or 400
    expect(res.status).toBeGreaterThanOrEqual(400);
    expect(res.body.success).toBe(false);
  });

  it('should complete task successfully', async () => {
    vi.spyOn(roadmapGeneratorService, 'completeTaskAndRollupProgress').mockResolvedValue({
      taskCompleted: 'task-1',
      milestoneProgress: 50,
      roadmapProgress: 25
    });

    const res = await request(app)
      .patch('/api/v1/roadmaps/tasks/task-1/complete')
      .send();

    expect(res.status).toBe(200);
    expect(res.body.data.roadmapProgress).toBe(25);
  });
});
