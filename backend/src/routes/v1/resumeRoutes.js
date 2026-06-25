import { Router } from 'express';
import multer from 'multer';
import { resumeController } from '../../controllers/resumeController.js';
import { authMiddleware } from '../../middlewares/authMiddleware.js';

const router = Router();

// Configure multer for memory storage (MVP requirement)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// Apply authentication to all resume routes
router.use(authMiddleware);

// Routes
router.post('/upload', upload.single('resume'), resumeController.uploadResume);
router.post('/approve', resumeController.approveSkills);
router.get('/dashboard', resumeController.getDashboard);

export default router;
