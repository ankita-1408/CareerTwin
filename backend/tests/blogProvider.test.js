import { describe, it, expect } from 'vitest';
import { searchBlogs } from '../src/resource-discovery/providers/blogProvider.js';

describe('Blog Provider', () => {
  it('should return normalized blog results via mocked cheerio parsing', async () => {
    const results = await searchBlogs('NodeJS');
    
    expect(Array.isArray(results)).toBe(true);
    // Since we mocked the HTML string in the provider to always return something valid for the mock test
    expect(results.length).toBeGreaterThan(0);
    
    const first = results[0];
    expect(first.type).toBe('BLOG');
    expect(first.title).toContain('NodeJS');
    expect(first.url).toContain('mock-article-1');
    expect(first.isFree).toBe(true);
    expect(first.sourceVerified).toBe(false);
  });
});
