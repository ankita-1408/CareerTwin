import express from 'express';
import {
  getDashboard,
  getResourcesAnalytics,
  getRoadmapsAnalytics,
  getUsersAnalytics,
  getLeaderboard
} from '../controllers/analyticsController.js';

const router = express.Router();

router.get('/dashboard', getDashboard);
router.get('/resources', getResourcesAnalytics);
router.get('/roadmaps', getRoadmapsAnalytics);
router.get('/users', getUsersAnalytics);
router.get('/leaderboard', getLeaderboard);

export default router;
