import express from 'express';
import {
  getProfile,
  getBadges,
  getAchievements,
  getStreak,
  getLeaderboard
} from '../controllers/gamificationController.js';

const router = express.Router();

router.get('/profile', getProfile);
router.get('/badges', getBadges);
router.get('/achievements', getAchievements);
router.get('/streak', getStreak);
router.get('/leaderboard', getLeaderboard);

export default router;
