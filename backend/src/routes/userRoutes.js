import express from 'express';
import {
  submitOnboarding,
  getProfile,
  updateProfile,
  getUserSkills,
  updateUserSkills
} from '../controllers/userController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.use(authMiddleware);

// Profile
router.get('/profile', getProfile);
router.patch('/profile', updateProfile);

// Skills
router.get('/skills', getUserSkills);
router.post('/skills', updateUserSkills);

// Onboarding
router.post('/onboarding', submitOnboarding);

export default router;
