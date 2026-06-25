import express from 'express';
import {
  discoverAll,
  discoverYouTube,
  discoverBlogs,
  discoverDocs,
  discoverCertifications,
  discoverPractice,
  discoverCourses
} from '../controllers/resourceDiscoveryController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Apply auth middleware if you want to protect discovery actions
// router.use(authMiddleware);

router.post('/', discoverAll);
router.post('/youtube', discoverYouTube);
router.post('/blogs', discoverBlogs);
router.post('/docs', discoverDocs);
router.post('/certifications', discoverCertifications);
router.post('/practice', discoverPractice);
router.post('/courses', discoverCourses);

export default router;
