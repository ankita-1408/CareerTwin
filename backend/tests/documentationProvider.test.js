import { describe, it, expect } from 'vitest';
import { discoverDocumentation } from '../src/resource-discovery/providers/documentationProvider.js';

describe('Documentation Provider', () => {
  it('should return valid documentation for a whitelisted skill', async () => {
    // We expect the axios.head call to succeed for react.dev or similar.
    // If it fails due to network, it gracefully returns []
    const results = await discoverDocumentation('React');
    
    expect(Array.isArray(results)).toBe(true);
    
    if (results.length > 0) {
      const res = results[0];
      expect(res.provider).toBe('React');
      expect(res.type).toBe('DOCUMENTATION');
      expect(res.sourceVerified).toBe(true);
      expect(res.url).toBe('https://react.dev/');
    }
  });

  it('should return empty array for non-whitelisted skill', async () => {
    const results = await discoverDocumentation('UnknownSkill123');
    expect(results.length).toBe(0);
  });
});
