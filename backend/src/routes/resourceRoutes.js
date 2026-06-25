import express from 'express';
import { 
  getResources, 
  getResourceById, 
  getResourcesByType, 
  getResourcesBySkill, 
  createResource, 
  recordInteraction 
} from '../controllers/resourceController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Public routes (or read-only routes)
router.get('/', getResources);
router.get('/:id', getResourceById);
router.get('/type/:type', getResourcesByType);
router.get('/skill/:skillId', getResourcesBySkill);

// Protected routes (require auth)
// Assuming admins will create resources in this foundation phase
router.post('/', createResource); // We can protect this with role later
router.post('/interactions', authMiddleware, recordInteraction);

export default router;
