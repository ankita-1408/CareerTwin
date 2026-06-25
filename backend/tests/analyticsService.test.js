import { describe, it, expect, vi } from 'vitest';
import analyticsService from '../src/services/analytics/analyticsService.js';
import userAnalyticsService from '../src/services/analytics/userAnalyticsService.js';
import resourceAnalyticsService from '../src/services/analytics/resourceAnalyticsService.js';
import roadmapAnalyticsService from '../src/services/analytics/roadmapAnalyticsService.js';

describe('Analytics Orchestrator Service', () => {
  it('should correctly route TASK_COMPLETED event', async () => {
    vi.spyOn(userAnalyticsService, 'trackTaskCompletion').mockResolvedValue(true);
    vi.spyOn(roadmapAnalyticsService, 'calculateRoadmapMetrics').mockResolvedValue(true);

    await analyticsService.trackEvent('TASK_COMPLETED', {
      userId: 'u1', isAssessment: true, estimatedMinutes: 120, roadmapId: 'r1'
    });

    expect(userAnalyticsService.trackTaskCompletion).toHaveBeenCalledWith('u1', true, 120);
    expect(roadmapAnalyticsService.calculateRoadmapMetrics).toHaveBeenCalledWith('r1');
  });

  it('should correctly route RESOURCE_VIEWED event', async () => {
    vi.spyOn(userAnalyticsService, 'trackResourceView').mockResolvedValue(true);
    vi.spyOn(resourceAnalyticsService, 'trackResourceView').mockResolvedValue(true);

    await analyticsService.trackEvent('RESOURCE_VIEWED', {
      userId: 'u1', resourceId: 'res1'
    });

    expect(userAnalyticsService.trackResourceView).toHaveBeenCalledWith('u1');
    expect(resourceAnalyticsService.trackResourceView).toHaveBeenCalledWith('res1');
  });
});
