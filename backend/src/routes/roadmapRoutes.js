import express from 'express';
import {
  generateRoadmap,
  getRoadmapById,
  getRoadmapWeeks,
  getRoadmapDays,
  completeTask,
  getActiveRoadmap
} from '../controllers/roadmapController.js';

import { verifyToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.use(verifyToken);

router.post('/generate', generateRoadmap);
router.get('/active', getActiveRoadmap);
router.get('/:id', getRoadmapById);
router.get('/:id/weeks', getRoadmapWeeks);
router.get('/:id/days', getRoadmapDays);
router.patch('/tasks/:taskId/complete', completeTask);

export default router;
