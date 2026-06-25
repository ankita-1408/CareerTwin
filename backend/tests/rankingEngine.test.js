import { describe, it, expect } from 'vitest';
import { rankAndGroupResources } from '../src/resource-discovery/ranking/rankingEngine.js';

describe('Ranking Engine', () => {
  it('should rank resources and group by category', () => {
    const resources = [
      { id: 1, type: 'DOCUMENTATION', sourceVerified: true, isFree: true },
      { id: 2, type: 'DOCUMENTATION', sourceVerified: false, isFree: true }, // Lower score
      { id: 3, type: 'YOUTUBE_VIDEO', sourceVerified: false, isFree: true, views: 1000000 },
      { id: 4, type: 'BLOG', sourceVerified: false, isFree: true, rating: 4.5 }
    ];

    const grouped = rankAndGroupResources(resources);

    // Verify groups exist
    expect(grouped).toHaveProperty('officialDocumentation');
    expect(grouped).toHaveProperty('youtubeVideos');
    expect(grouped).toHaveProperty('blogs');
    expect(grouped).toHaveProperty('courses'); // Empty but exists

    // Verify Docs ranking (Resource 1 should score higher than 2 because of sourceVerified)
    const docs = grouped.officialDocumentation;
    expect(docs.length).toBe(2);
    expect(docs[0].id).toBe(1);
    expect(docs[1].id).toBe(2);

    // Verify YouTube grouping
    expect(grouped.youtubeVideos.length).toBe(1);
    expect(grouped.youtubeVideos[0].id).toBe(3);
    expect(grouped.youtubeVideos[0]._score).toBeDefined();

    // Verify Blogs grouping
    expect(grouped.blogs.length).toBe(1);
    expect(grouped.blogs[0].id).toBe(4);
  });
});
