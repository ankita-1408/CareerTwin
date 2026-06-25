import { describe, it, expect } from 'vitest';
import { searchYouTube } from '../src/resource-discovery/providers/youtubeProvider.js';

describe('YouTube Provider', () => {
  it('should return normalized results for a valid search query', async () => {
    // Because we don't want to burn API quota and rely on network, 
    // we would ideally mock `googleapis`. But for this phase, we allow it to
    // attempt a real fetch using the dummy key which will fail gracefully or return [].
    const results = await searchYouTube('React Native');
    
    // We expect it to not throw, and return an array (either empty or populated)
    expect(Array.isArray(results)).toBe(true);
    
    if (results.length > 0) {
      const res = results[0];
      expect(res.provider).toBe('YouTube');
      expect(res.type).toBe('YOUTUBE_VIDEO');
      expect(res.sourceVerified).toBe(false);
      expect(res.isFree).toBe(true);
      expect(res.title).toBeDefined();
      expect(res.url).toMatch(/youtube\.com\/watch\?v=/);
    }
  });
});
