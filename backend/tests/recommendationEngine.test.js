import { describe, it, expect } from 'vitest';
import { buildRoadmapRecommendations } from '../src/resource-discovery/ranking/recommendationEngine.js';

describe('Recommendation Engine', () => {
  it('should build categorized recommendation bundles and sort by priority', () => {
    const missingSkillsMap = [
      {
        skill: { name: 'Docker' },
        priority: 'MEDIUM',
        resources: [
          { id: 10, type: 'COURSE', isFree: false }
        ]
      },
      {
        skill: { name: 'AWS' },
        priority: 'HIGH',
        resources: [
          { id: 1, type: 'DOCUMENTATION', sourceVerified: true, isFree: true },
          { id: 2, type: 'YOUTUBE_VIDEO', sourceVerified: false, isFree: true }
        ]
      }
    ];

    const bundles = buildRoadmapRecommendations(missingSkillsMap);

    // Should return 2 bundles
    expect(bundles.length).toBe(2);

    // Should sort HIGH before MEDIUM
    expect(bundles[0].skill).toBe('AWS');
    expect(bundles[0].priority).toBe('HIGH');
    
    expect(bundles[1].skill).toBe('Docker');
    expect(bundles[1].priority).toBe('MEDIUM');

    // Should correctly group AWS resources
    const awsResources = bundles[0].resources;
    expect(awsResources.officialDocumentation.length).toBe(1);
    expect(awsResources.youtubeVideos.length).toBe(1);
    expect(awsResources.blogs.length).toBe(0);

    // Should score resources inside bundle
    expect(awsResources.officialDocumentation[0]._score).toBeDefined();
  });
});
