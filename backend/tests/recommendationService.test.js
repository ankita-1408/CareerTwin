import { describe, it, expect, vi } from 'vitest';
import recommendationService from '../src/services/recommendationService.js';
import prepService from '../src/services/recommendationPreparationService.js';
import resourceRepository from '../src/repositories/resourceRepository.js';

describe('Recommendation Service', () => {
  it('should generate recommendations for a role gap', async () => {
    // Mock prepService
    vi.spyOn(prepService, 'prepareCandidateResources').mockResolvedValue([
      {
        skill: { name: 'Node.js' },
        priority: 'HIGH',
        resources: [
          { id: 1, type: 'DOCUMENTATION', sourceVerified: true }
        ]
      }
    ]);

    const result = await recommendationService.recommendForRole('role-123', ['skill-1']);
    
    expect(prepService.prepareCandidateResources).toHaveBeenCalledWith('role-123', ['skill-1']);
    expect(result.length).toBe(1);
    expect(result[0].skill).toBe('Node.js');
    expect(result[0].priority).toBe('HIGH');
    expect(result[0].resources.officialDocumentation.length).toBe(1);
  });

  it('should generate recommendations for a specific skill', async () => {
    // Mock prepService
    vi.spyOn(prepService, 'prepareCandidateResourcesForSkill').mockResolvedValue({
      skill: { id: 'skill-456', name: 'Requested Skill' },
      priority: 'HIGH',
      resources: [
        { id: 2, type: 'BLOG', isFree: true }
      ]
    });

    const result = await recommendationService.recommendForSkill('skill-456');

    expect(prepService.prepareCandidateResourcesForSkill).toHaveBeenCalledWith('skill-456');
    expect(result.skill).toBe('Requested Skill');
    expect(result.resources.blogs.length).toBe(1);
  });

  it('should rank arbitrary resources', async () => {
    vi.spyOn(resourceRepository, 'findById').mockImplementation(async (id) => {
      if (id === 1) return { id: 1, type: 'COURSE', rating: 4 };
      if (id === 2) return { id: 2, type: 'COURSE', rating: 2 };
      return null;
    });

    const ranked = await recommendationService.rankResources([1, 2]);

    expect(resourceRepository.findById).toHaveBeenCalledTimes(2);
    expect(ranked.courses.length).toBe(2);
    expect(ranked.courses[0].id).toBe(1); // Higher rating = higher score
    expect(ranked.courses[1].id).toBe(2);
  });
});
