import express from 'express';
import {
  getSuccessScore,
  getDropoutRisk,
  getResourcePreference,
  getPredictionHistory
} from '../controllers/mlController.js';

const router = express.Router();

router.get('/success-score', getSuccessScore);
router.get('/dropout-risk', getDropoutRisk);
router.get('/resource-preference', getResourcePreference);
router.get('/prediction-history', getPredictionHistory);

export default router;
