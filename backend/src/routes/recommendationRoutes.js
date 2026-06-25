import express from 'express';
import {
  rankResources,
  recommend,
  recommendByRole,
  recommendBySkill
} from '../controllers/recommendationController.js';
// import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/rank', rankResources);
router.post('/recommend', recommend); // Will need authMiddleware in production
router.post('/recommend-by-role', recommendByRole);
router.post('/recommend-by-skill', recommendBySkill);

export default router;
