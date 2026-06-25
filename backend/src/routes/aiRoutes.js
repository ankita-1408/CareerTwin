import express from 'express';
import { handleAiChat, getAiMemory, getAiContext } from '../controllers/aiController.js';

const router = express.Router();

router.post('/chat', handleAiChat);
router.post('/interview', handleAiChat); // Reuses chat logic but defaults to INTERVIEW_MODE on client
router.post('/career-advice', handleAiChat); // Reuses chat logic
router.get('/memory', getAiMemory);
router.get('/context', getAiContext);
router.get('/preferences', getAiMemory); // Mock to satisfy prompt, merges with memory

export default router;
