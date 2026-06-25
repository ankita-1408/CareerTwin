import express from 'express';
import { getDomains, getRoles, getRoleSkills, calculateSkillGap } from '../controllers/catalogController.js';
import { authMiddleware as verifyToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Publicly accessible catalog routes
router.get('/domains', getDomains);
router.get('/roles', getRoles);
router.get('/roles/:roleId/skills', getRoleSkills);

// Protected skill gap engine route (requires user auth)
router.post('/skill-gap', verifyToken, calculateSkillGap);

export default router;
