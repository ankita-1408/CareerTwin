import { describe, it, expect, vi } from 'vitest';
import cron from 'node-cron';
import { initResourceRefreshJob } from '../src/jobs/resourceRefreshJob.js';
import { initDeadLinkValidationJob } from '../src/jobs/deadLinkValidationJob.js';
import { initAnalyticsAggregationJob } from '../src/jobs/analyticsAggregationJob.js';
import { initRoadmapMonitoringJob } from '../src/jobs/roadmapMonitoringJob.js';

vi.mock('node-cron', () => ({
  default: {
    schedule: vi.fn()
  }
}));

describe('Background Jobs Initialization', () => {
  it('should initialize Resource Refresh Job with correct cron string', () => {
    initResourceRefreshJob();
    expect(cron.schedule).toHaveBeenCalledWith('0 2 * * *', expect.any(Function));
  });

  it('should initialize Dead Link Validation Job with correct cron string', () => {
    initDeadLinkValidationJob();
    expect(cron.schedule).toHaveBeenCalledWith('0 3 * * *', expect.any(Function));
  });

  it('should initialize Analytics Aggregation Job with correct cron string', () => {
    initAnalyticsAggregationJob();
    expect(cron.schedule).toHaveBeenCalledWith('0 * * * *', expect.any(Function));
  });

  it('should initialize Roadmap Monitoring Job with correct cron string', () => {
    initRoadmapMonitoringJob();
    expect(cron.schedule).toHaveBeenCalledWith('0 4 * * *', expect.any(Function));
  });
});
