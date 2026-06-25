import resourceService from '../services/resourceService.js';

/**
 * Controller to handle Resource endpoints.
 */
export const getResources = async (req, res, next) => {
  try {
    const resources = await resourceService.getAllResources();
    return res.status(200).json({ success: true, data: resources });
  } catch (error) {
    next(error);
  }
};

export const getResourceById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const resource = await resourceService.getResourceById(id);
    return res.status(200).json({ success: true, data: resource });
  } catch (error) {
    next(error);
  }
};

export const getResourcesByType = async (req, res, next) => {
  try {
    const { type } = req.params;
    const resources = await resourceService.getResourcesByType(type);
    return res.status(200).json({ success: true, data: resources });
  } catch (error) {
    next(error);
  }
};

export const getResourcesBySkill = async (req, res, next) => {
  try {
    const { skillId } = req.params;
    const resources = await resourceService.getResourcesBySkill(skillId);
    return res.status(200).json({ success: true, data: resources });
  } catch (error) {
    next(error);
  }
};

export const createResource = async (req, res, next) => {
  try {
    const { skills, ...resourceData } = req.body;
    const resource = await resourceService.createResource(resourceData, skills || []);
    return res.status(201).json({ success: true, data: resource });
  } catch (error) {
    next(error);
  }
};

export const recordInteraction = async (req, res, next) => {
  try {
    const { resourceId, actionType } = req.body;
    const userId = req.user.id; // from authMiddleware
    const interaction = await resourceService.recordInteraction(userId, resourceId, actionType);
    return res.status(201).json({ success: true, data: interaction });
  } catch (error) {
    next(error);
  }
};
