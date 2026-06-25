import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import db from '../src/config/database.js';

describe('GET /api/v1/health', () => {
  it('should return 200 OK and valid health metrics on healthy connection', async () => {
    const res = await request(app).get('/api/v1/health');
    
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.status).toBe('OK');
    expect(res.body.timestamp).toBeDefined();
    expect(typeof res.body.uptime).toBe('number');
    expect(res.body.database).toBe('connected');
  });

  it('should return 500 and disconnected metrics if PostgreSQL database query fails', async () => {
    // Temp mock query failure
    const originalQuery = db.$queryRaw;
    db.$queryRaw = vi.fn().mockRejectedValueOnce(new Error('Database unreachable'));

    const res = await request(app).get('/api/v1/health');

    expect(res.status).toBe(500);
    expect(res.body.success).toBe(false);
    expect(res.body.status).toBe('ERROR');
    expect(res.body.timestamp).toBeDefined();
    expect(res.body.database).toBe('disconnected');

    // Restore database client original query
    db.$queryRaw = originalQuery;
  });
});
