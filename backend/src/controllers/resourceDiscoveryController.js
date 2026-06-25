import discoveryService from '../resource-discovery/services/resourceDiscoveryService.js';

export const discoverAll = async (req, res, next) => {
  try {
    const { query, skillId } = req.body;
    const resources = await discoveryService.discoverAllForSkill(query, skillId);
    return res.status(201).json({ success: true, data: resources });
  } catch (error) {
    next(error);
  }
};

export const discoverYouTube = async (req, res, next) => {
  try {
    const { query, skillId } = req.body;
    const resources = await discoveryService.discoverYouTube(query, skillId);
    return res.status(201).json({ success: true, data: resources });
  } catch (error) {
    next(error);
  }
};

export const discoverBlogs = async (req, res, next) => {
  try {
    const { query, skillId } = req.body;
    const resources = await discoveryService.discoverBlogs(query, skillId);
    return res.status(201).json({ success: true, data: resources });
  } catch (error) {
    next(error);
  }
};

export const discoverDocs = async (req, res, next) => {
  try {
    const { query, skillId } = req.body;
    const resources = await discoveryService.discoverDocs(query, skillId);
    return res.status(201).json({ success: true, data: resources });
  } catch (error) {
    next(error);
  }
};

export const discoverCertifications = async (req, res, next) => {
  try {
    const { query, skillId } = req.body;
    const resources = await discoveryService.discoverCertifications(query, skillId);
    return res.status(201).json({ success: true, data: resources });
  } catch (error) {
    next(error);
  }
};

export const discoverPractice = async (req, res, next) => {
  try {
    const { query, skillId } = req.body;
    const resources = await discoveryService.discoverPractice(query, skillId);
    return res.status(201).json({ success: true, data: resources });
  } catch (error) {
    next(error);
  }
};

export const discoverCourses = async (req, res, next) => {
  try {
    const { query, skillId } = req.body;
    const resources = await discoveryService.discoverCourses(query, skillId);
    return res.status(201).json({ success: true, data: resources });
  } catch (error) {
    next(error);
  }
};
