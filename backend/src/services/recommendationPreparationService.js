import skillGapService from './skillGapService.js';
import resourceRepository from '../repositories/resourceRepository.js';

export class RecommendationPreparationService {
  /**
   * Identifies missing skills for a given role and fetches all candidate resources.
   * 
   * @param {String} roleId - Target Role ID
   * @param {Array} currentSkillIds - Array of skill IDs the user currently possesses
   * @returns {Array} List of missing skill objects populated with raw candidate resources
   */
  async prepareCandidateResources(roleId, currentSkillIds = []) {
    // 1. Execute Skill Gap Analysis
    const gapAnalysis = await skillGapService.calculateGapObjects(currentSkillIds, roleId);
    const missingSkills = gapAnalysis.missingSkills;

    // 2. Fetch Candidate Resources for each missing skill
    const preparedItems = [];
    
    for (const item of missingSkills) {
      // `item.skill` contains the skill data, `item.priority` contains priority
      const resources = await resourceRepository.findBySkill(item.skill.id);
      
      preparedItems.push({
        skill: item.skill,
        priority: item.priority,
        resources: resources
      });
    }

    return preparedItems;
  }

  /**
   * Prepares candidates for a single specific skill.
   */
  async prepareCandidateResourcesForSkill(skillId) {
    const resources = await resourceRepository.findBySkill(skillId);
    return {
      skill: { id: skillId, name: 'Requested Skill' }, // Usually we'd fetch the skill entity
      priority: 'HIGH', // Direct request defaults to HIGH
      resources: resources
    };
  }
}

export default new RecommendationPreparationService();
