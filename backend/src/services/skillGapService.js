import db from '../config/database.js';
import CatalogService from './catalogService.js';
import logger from '../utils/logger.js';

class SkillGapService {
  /**
   * Evaluates the user's missing skills against a target role's required skills.
   * Phase 4 Skill Gap Engine Logic.
   *
   * @param {string[]} currentUserSkillIds - Array of skill IDs the user already possesses.
   * @param {string} targetRoleId - The UUID of the role they are transitioning to.
   * @returns {Promise<Object>} An object containing matched skills, missing skills (sorted by priority), and gap percentage.
   */
  static async calculateSkillGap(currentUserSkillIds, targetRoleId) {
    logger.info({ targetRoleId, currentSkillsCount: currentUserSkillIds.length }, 'Calculating Skill Gap...');

    // 1. Fetch all skills required for the target role
    const requiredSkills = await CatalogService.getRoleSkills(targetRoleId);

    if (!requiredSkills || requiredSkills.length === 0) {
      logger.warn(`Target role ${targetRoleId} has no required skills configured.`);
      return {
        role: (await CatalogService.getRoles()).find(r => r.id === targetRoleId)?.name || 'Unknown Role',
        completionPercentage: 100,
        matchedSkills: [],
        missingSkills: [],
        highPriorityMissingSkills: []
      };
    }

    const possessedSet = new Set(currentUserSkillIds);
    const matchedSkills = [];
    const missingSkills = [];

    // 2. Separate into possessed and missing arrays
    for (const reqSkill of requiredSkills) {
      if (possessedSet.has(reqSkill.id)) {
        matchedSkills.push(reqSkill);
      } else {
        missingSkills.push(reqSkill);
      }
    }

    // 3. Custom sort missing skills: HIGH > MEDIUM > LOW
    const priorityWeight = { HIGH: 3, MEDIUM: 2, LOW: 1 };
    
    missingSkills.sort((a, b) => {
      // Primary sort by priority enum weight
      const weightDiff = priorityWeight[b.priority] - priorityWeight[a.priority];
      if (weightDiff !== 0) return weightDiff;
      
      // Secondary sort by mandatory flag
      if (a.isMandatory && !b.isMandatory) return -1;
      if (!a.isMandatory && b.isMandatory) return 1;
      
      return 0;
    });

    // 4. Calculate Gap Percentage
    const totalMandatory = requiredSkills.filter(s => s.isMandatory).length;
    const possessedMandatory = matchedSkills.filter(s => s.isMandatory).length;
    
    // Percentage calculated based on all required skills
    let completionPercentage = 100;
    if (requiredSkills.length > 0) {
       completionPercentage = Math.round((matchedSkills.length / requiredSkills.length) * 100);
    }

    const highPriorityMissingSkills = missingSkills
      .filter(s => s.priority === 'HIGH')
      .map(s => s.name);

    return {
      role: (await CatalogService.getRoles()).find(r => r.id === targetRoleId)?.name || 'Unknown Role',
      completionPercentage,
      matchedSkills: matchedSkills.map(s => s.name),
      missingSkills: missingSkills.map(s => s.name),
      highPriorityMissingSkills
    };
  }

  static async calculateGapObjects(currentUserSkillIds, targetRoleId) {
    const requiredSkills = await CatalogService.getRoleSkills(targetRoleId);
    if (!requiredSkills || requiredSkills.length === 0) return { missingSkills: [] };

    const possessedSet = new Set(currentUserSkillIds);
    const missingSkills = [];

    for (const reqSkill of requiredSkills) {
      if (!possessedSet.has(reqSkill.id)) {
        missingSkills.push({ skill: reqSkill, priority: reqSkill.priority });
      }
    }

    return { missingSkills };
  }
}

export default SkillGapService;
