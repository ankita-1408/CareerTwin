import predictionService from '../services/ml/predictionService.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getSuccessScore = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.query?.userId || 'mock-user-id';
    const result = await predictionService.predictSuccessScore(userId);
    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

export const getDropoutRisk = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.query?.userId || 'mock-user-id';
    const result = await predictionService.predictDropoutRisk(userId);
    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

export const getResourcePreference = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.query?.userId || 'mock-user-id';
    const result = await predictionService.predictResourcePreference(userId);
    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

export const getPredictionHistory = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.query?.userId || 'mock-user-id';
    const history = await prisma.predictionHistory.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });
    return res.status(200).json({ success: true, data: history });
  } catch (error) {
    next(error);
  }
};
