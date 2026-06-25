import recommendationService from '../services/recommendationService.js';

export const rankResources = async (req, res, next) => {
  try {
    const { resourceIds } = req.body;
    const rankedGroups = await recommendationService.rankResources(resourceIds || []);
    return res.status(200).json({ success: true, data: rankedGroups });
  } catch (error) {
    next(error);
  }
};

export const recommend = async (req, res, next) => {
  try {
    // Requires authenticated user context
    const recommendations = await recommendationService.recommendForUser(req.user);
    return res.status(200).json({ success: true, data: recommendations });
  } catch (error) {
    next(error);
  }
};

export const recommendByRole = async (req, res, next) => {
  try {
    const { roleId, currentSkillIds } = req.body;
    const recommendations = await recommendationService.recommendForRole(roleId, currentSkillIds || []);
    return res.status(200).json({ success: true, data: recommendations });
  } catch (error) {
    next(error);
  }
};

export const recommendBySkill = async (req, res, next) => {
  try {
    const { skillId } = req.body;
    const recommendations = await recommendationService.recommendForSkill(skillId);
    return res.status(200).json({ success: true, data: recommendations });
  } catch (error) {
    next(error);
  }
};
