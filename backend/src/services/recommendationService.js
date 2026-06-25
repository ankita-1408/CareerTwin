import prepService from './recommendationPreparationService.js';
import { buildRoadmapRecommendations, buildSkillRecommendationBundle } from '../resource-discovery/ranking/recommendationEngine.js';
import { rankAndGroupResources } from '../resource-discovery/ranking/rankingEngine.js';
import resourceRepository from '../repositories/resourceRepository.js';

export class RecommendationService {
  
  /**
   * Generate full category-based recommendations for a role gap
   */
  async recommendForRole(roleId, currentSkillIds = []) {
    const preparedCandidates = await prepService.prepareCandidateResources(roleId, currentSkillIds);
    return buildRoadmapRecommendations(preparedCandidates);
  }

  /**
   * Generate category-based recommendations for a single specific skill
   */
  async recommendForSkill(skillId) {
    const candidateData = await prepService.prepareCandidateResourcesForSkill(skillId);
    return buildSkillRecommendationBundle(candidateData.skill, candidateData.priority, candidateData.resources);
  }

  /**
   * Rank an arbitrary list of resources without skill mapping
   */
  async rankResources(resourceIds) {
    // Fetch raw
    const resources = [];
    for (const id of resourceIds) {
      const res = await resourceRepository.findById(id);
      if (res) resources.push(res);
    }

    return rankAndGroupResources(resources);
  }

  /**
   * Recommend directly mapped to the user (uses auth context in future)
   */
  async recommendForUser(user) {
    // Placeholder for actual user-based recommendation logic
    // Currently returns an empty array to satisfy contract
    return [];
  }
}

export default new RecommendationService();
