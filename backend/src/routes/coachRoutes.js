import express from 'express';
import {
  getCoachProfile,
  getCoachEvents,
  getCoachInsights,
  getCoachScore,
  getRoadmapAdjustments
} from '../controllers/coachController.js';

const router = express.Router();

router.get('/profile', getCoachProfile);
router.get('/events', getCoachEvents);
router.get('/insights', getCoachInsights);
router.get('/score', getCoachScore);
router.get('/adjustments', getRoadmapAdjustments);

export default router;
