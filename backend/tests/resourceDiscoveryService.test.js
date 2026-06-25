import { describe, it, expect, vi } from 'vitest';
import discoveryService from '../src/resource-discovery/services/resourceDiscoveryService.js';
import resourceRepository from '../src/repositories/resourceRepository.js';

describe('Resource Discovery Service', () => {
  it('should persist non-duplicate resources', async () => {
    const fakeResource = [{
      title: 'Mock Resource',
      provider: 'Mock',
      url: 'https://mock.com/123',
      type: 'BLOG',
      difficulty: 'BEGINNER',
      rating: null,
      views: null,
      isFree: true,
      sourceVerified: false
    }];

    // Mock the repository to simulate duplicate check
    vi.spyOn(resourceRepository, 'findByUrl').mockResolvedValue(null); // No duplicate
    vi.spyOn(resourceRepository, 'createResource').mockResolvedValue({ id: 'fake-id', ...fakeResource[0] });

    const saved = await discoveryService._persistResources(fakeResource, 'skill-123');
    
    expect(saved.length).toBe(1);
    expect(saved[0].id).toBe('fake-id');
    expect(resourceRepository.createResource).toHaveBeenCalled();
  });

  it('should reject duplicate resources', async () => {
    const fakeResource = [{
      title: 'Mock Resource 2',
      provider: 'Mock',
      url: 'https://mock.com/duplicate',
      type: 'BLOG',
      difficulty: 'BEGINNER',
      rating: null,
      views: null,
      isFree: true,
      sourceVerified: false
    }];

    vi.spyOn(resourceRepository, 'findByUrl').mockResolvedValue({ id: 'existing' }); // Found duplicate
    const createSpy = vi.spyOn(resourceRepository, 'createResource');

    const saved = await discoveryService._persistResources(fakeResource, 'skill-123');
    
    expect(saved.length).toBe(0); // Deduplication blocked it
    expect(createSpy).not.toHaveBeenCalledWith(fakeResource[0], ['skill-123']);
  });
});
