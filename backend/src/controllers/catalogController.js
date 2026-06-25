import CatalogService from '../services/catalogService.js';
import SkillGapService from '../services/skillGapService.js';
import logger from '../utils/logger.js';

export const getDomains = async (req, res, next) => {
  try {
    const domains = await CatalogService.getDomains();
    res.json({ success: true, domains });
  } catch (error) {
    logger.error(error, 'Error fetching domains');
    next(error);
  }
};

export const getRoles = async (req, res, next) => {
  try {
    const { domainId } = req.query;
    const roles = await CatalogService.getRoles(domainId);
    res.json({ success: true, roles });
  } catch (error) {
    logger.error(error, 'Error fetching roles');
    next(error);
  }
};

export const getRoleSkills = async (req, res, next) => {
  try {
    const { roleId } = req.params;
    const skills = await CatalogService.getRoleSkills(roleId);
    res.json({ success: true, skills });
  } catch (error) {
    logger.error(error, 'Error fetching role skills');
    next(error);
  }
};

export const calculateSkillGap = async (req, res, next) => {
  try {
    const { targetRoleId, currentUserSkillIds } = req.body;

    if (!targetRoleId || !Array.isArray(currentUserSkillIds)) {
      return res.status(400).json({ success: false, message: 'Invalid payload. targetRoleId and currentUserSkillIds (array) are required.' });
    }

    const gapReport = await SkillGapService.calculateSkillGap(currentUserSkillIds, targetRoleId);
    res.json({ success: true, ...gapReport });
  } catch (error) {
    logger.error(error, 'Error calculating skill gap');
    if (error.message.includes('no required skills')) {
      return res.status(404).json({ success: false, message: error.message });
    }
    next(error);
  }
};
