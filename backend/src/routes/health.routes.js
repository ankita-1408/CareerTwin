import { Router } from 'express';
import db from '../config/database.js';

const router = Router();

/**
 * GET /api/v1/health
 * Returns health checking status, uptime metrics, and database connectivity.
 */
router.get('/health', async (req, res) => {
  try {
    // Verify database connectivity by executing a raw SQL check query
    await db.$queryRaw`SELECT 1`;

    return res.status(200).json({
      success: true,
      status: 'OK',
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
      database: 'connected'
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      status: 'ERROR',
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
      database: 'disconnected'
    });
  }
});

export default router;
