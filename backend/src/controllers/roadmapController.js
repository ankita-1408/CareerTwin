import { PrismaClient } from '@prisma/client';
import roadmapGeneratorService from '../services/roadmapGeneratorService.js';

const prisma = new PrismaClient();

export const generateRoadmap = async (req, res, next) => {
  try {
    const { targetRoleId, currentSkillIds, title } = req.body;
    // user ID should come from authenticated token, but for Phase 9 testing we can accept from body or mock it
    const userId = req.user?.id || req.body.userId || 'mock-user-id';

    const roadmap = await roadmapGeneratorService.generateRoadmap(userId, targetRoleId, currentSkillIds, title);
    
    // Formatting to meet output contract
    const durationDays = roadmapGeneratorService._calculateDurationBin(roadmap.milestones.length * 7);

    return res.status(201).json({
      success: true,
      data: {
        roadmap: {
          id: roadmap.id,
          title: roadmap.title,
          durationDays,
          progress: roadmap.progress,
          milestones: roadmap.milestones.map(m => ({
            id: m.id,
            title: m.title,
            sequence: m.sequence,
            progress: m.progress,
            weeks: m.weeks.map(w => ({
              id: w.id,
              weekNumber: w.weekNumber,
              days: w.days.map(d => ({
                id: d.id,
                dayNumber: d.dayNumber,
                title: d.title,
                description: d.description,
                completed: d.completed,
                resources: d.resources
              }))
            }))
          }))
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getRoadmapById = async (req, res, next) => {
  try {
    const roadmap = await prisma.roadmap.findUnique({
      where: { id: req.params.id },
      include: { milestones: { include: { weeks: { include: { days: true } } } } }
    });
    if (!roadmap) return res.status(404).json({ success: false, message: 'Roadmap not found' });
    return res.status(200).json({ success: true, data: roadmap });
  } catch (error) {
    next(error);
  }
};

export const getActiveRoadmap = async (req, res, next) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
    const roadmap = await prisma.roadmap.findFirst({
      where: { userId, status: 'ACTIVE' },
      include: { milestones: { include: { weeks: { include: { days: { include: { resources: true } } } } } } },
      orderBy: { createdAt: 'desc' }
    });
    if (!roadmap) return res.status(404).json({ success: false, message: 'No active roadmap found' });
    return res.status(200).json({ success: true, data: roadmap });
  } catch (error) {
    next(error);
  }
};

export const getRoadmapWeeks = async (req, res, next) => {
  try {
    const milestones = await prisma.milestone.findMany({
      where: { roadmapId: req.params.id },
      include: { weeks: true }
    });
    return res.status(200).json({ success: true, data: milestones });
  } catch (error) {
    next(error);
  }
};

export const getRoadmapDays = async (req, res, next) => {
  try {
    const milestones = await prisma.milestone.findMany({
      where: { roadmapId: req.params.id },
      include: { weeks: { include: { days: true } } }
    });
    return res.status(200).json({ success: true, data: milestones });
  } catch (error) {
    next(error);
  }
};

export const completeTask = async (req, res, next) => {
  try {
    const { taskId } = req.params;
    const result = await roadmapGeneratorService.completeTaskAndRollupProgress(taskId);
    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};
