import { rankAndGroupResources } from './rankingEngine.js';

/**
 * Builds the final Output Contract for a single skill's recommendations
 * 
 * @param {Object} skill - { id, name, category, etc }
 * @param {String} priority - HIGH, MEDIUM, LOW from the Gap Analysis
 * @param {Array} rawResources - Array of Prisma Resource objects mapped to this skill
 * @param {Object} context - Optional scoring context
 * @returns {Object} Bundled recommendation
 */
export const buildSkillRecommendationBundle = (skill, priority, rawResources, context = {}) => {
  const groupedResources = rankAndGroupResources(rawResources, context);

  return {
    skill: skill.name,
    priority: priority,
    resources: groupedResources
  };
};

/**
 * Builds recommendations for an entire array of missing skills
 */
export const buildRoadmapRecommendations = (missingSkillsMap, context = {}) => {
  const bundles = [];

  // missingSkillsMap expected format: [{ skill: { name: 'AWS' }, priority: 'HIGH', resources: [...] }, ...]
  for (const item of missingSkillsMap) {
    const bundle = buildSkillRecommendationBundle(
      item.skill, 
      item.priority, 
      item.resources || [], 
      context
    );
    bundles.push(bundle);
  }

  // Optionally sort bundles by priority (HIGH -> MEDIUM -> LOW)
  const priorityWeight = { 'HIGH': 3, 'MEDIUM': 2, 'LOW': 1 };
  bundles.sort((a, b) => priorityWeight[b.priority] - priorityWeight[a.priority]);

  return bundles;
};
