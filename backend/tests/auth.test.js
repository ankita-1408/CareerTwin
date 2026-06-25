import { describe, it, expect, beforeEach, afterAll } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import db from '../src/config/database.js';

describe('Authentication & Session Management API Integration Tests', () => {
  const testEmail = 'test-auth-user@example.com';
  const testPassword = 'Password123!';

  // Clean up any test users before and after tests
  const cleanup = async () => {
    await db.userToken.deleteMany({
      where: { user: { email: { startsWith: 'test-auth' } } }
    });
    await db.session.deleteMany({
      where: { user: { email: { startsWith: 'test-auth' } } }
    });
    await db.user.deleteMany({
      where: { email: { startsWith: 'test-auth' } }
    });
  };

  beforeEach(async () => {
    await cleanup();
  });

  afterAll(async () => {
    await cleanup();
  });

  describe('POST /api/v1/auth/register', () => {
    it('should register a new user successfully, default status is unverified, and return token in debug header', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .send({ email: testEmail, password: testPassword });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.status).toBe('PENDING_VERIFICATION');

      // Verify validation token is returned in debug header in test mode
      const verificationToken = res.headers['x-debug-verification-token'];
      expect(verificationToken).toBeDefined();
    });

    it('should fail registration if email already exists', async () => {
      await request(app)
        .post('/api/v1/auth/register')
        .send({ email: testEmail, password: testPassword });

      const res = await request(app)
        .post('/api/v1/auth/register')
        .send({ email: testEmail, password: testPassword });

      expect(res.status).toBe(409);
      expect(res.body.error.code).toBe('CONFLICT');
    });
  });

  describe('Email Verification & Login Authorization', () => {
    it('should prevent login before verification, succeed after verifying email', async () => {
      // 1. Register unverified user
      const regRes = await request(app)
        .post('/api/v1/auth/register')
        .send({ email: testEmail, password: testPassword });

      const verificationToken = regRes.headers['x-debug-verification-token'];

      // 2. Attempt login (should fail)
      const loginFailRes = await request(app)
        .post('/api/v1/auth/login')
        .send({ email: testEmail, password: testPassword });

      expect(loginFailRes.status).toBe(401);
      expect(loginFailRes.body.error.message).toBe('Please verify your email before logging in.');

      // 3. Verify Email
      const verifyRes = await request(app)
        .post('/api/v1/auth/verify-email')
        .send({ token: verificationToken });

      expect(verifyRes.status).toBe(200);
      expect(verifyRes.body.success).toBe(true);
      expect(verifyRes.body.message).toBe('Email verified successfully. You can now log in.');

      // 4. Verify login now succeeds
      const loginSuccessRes = await request(app)
        .post('/api/v1/auth/login')
        .send({ email: testEmail, password: testPassword });

      expect(loginSuccessRes.status).toBe(200);
      expect(loginSuccessRes.body.success).toBe(true);
    });

    it('should fail email verification for invalid or expired tokens', async () => {
      const res = await request(app)
        .post('/api/v1/auth/verify-email')
        .send({ token: 'non-existent-token' });

      expect(res.status).toBe(422);
      expect(res.body.error.code).toBe('VALIDATION_ERROR');
    });

    it('should enforce 15-minute resend verification throttling', async () => {
      // 1. Register
      await request(app)
        .post('/api/v1/auth/register')
        .send({ email: testEmail, password: testPassword });

      // 2. Immediate resend attempt (fails due to 15m throttle)
      const resendFailRes = await request(app)
        .post('/api/v1/auth/resend-verification')
        .send({ email: testEmail });

      expect(resendFailRes.status).toBe(422);
      expect(resendFailRes.body.error.message).toContain('Please wait 15 minutes');
    });
  });

  describe('Token Rotation (RTR) & Reuse Anomaly Protection', () => {
    let accessCookie;
    let refreshCookie;
    let originalRefreshToken;

    beforeEach(async () => {
      // Register, verify, and login
      const regRes = await request(app)
        .post('/api/v1/auth/register')
        .send({ email: testEmail, password: testPassword });

      const verificationToken = regRes.headers['x-debug-verification-token'];

      await request(app)
        .post('/api/v1/auth/verify-email')
        .send({ token: verificationToken });

      const loginRes = await request(app)
        .post('/api/v1/auth/login')
        .send({ email: testEmail, password: testPassword });

      accessCookie = loginRes.headers['set-cookie'].find((c) => c.startsWith('token_access='));
      refreshCookie = loginRes.headers['set-cookie'].find((c) => c.startsWith('token_refresh='));
      
      // Keep track of the original refresh token value
      originalRefreshToken = refreshCookie.split(';')[0];
    });

    it('should rotate tokens and create a new session on normal refresh requests', async () => {
      const refreshRes = await request(app)
        .post('/api/v1/auth/refresh')
        .set('Cookie', [refreshCookie]);

      expect(refreshRes.status).toBe(200);
      expect(refreshRes.body.success).toBe(true);
      expect(refreshRes.body.data.accessToken).toBeDefined();

      const newCookies = refreshRes.headers['set-cookie'];
      expect(newCookies.some((c) => c.includes('token_access'))).toBe(true);
      expect(newCookies.some((c) => c.includes('token_refresh'))).toBe(true);
    });

    it('should detect token reuse (anomaly) and revoke all sessions for compromised user', async () => {
      // 1. First refresh (normal RTR rollover)
      const refreshRes1 = await request(app)
        .post('/api/v1/auth/refresh')
        .set('Cookie', [originalRefreshToken]);

      expect(refreshRes1.status).toBe(200);
      
      const newCookies = refreshRes1.headers['set-cookie'];
      const rotatedAccessCookie = newCookies.find((c) => c.startsWith('token_access=')).split(';')[0];
      const rotatedRefreshCookie = newCookies.find((c) => c.startsWith('token_refresh=')).split(';')[0];

      // 2. Second refresh attempting to reuse the original, now-revoked refresh token (Anomaly!)
      const refreshRes2 = await request(app)
        .post('/api/v1/auth/refresh')
        .set('Cookie', [originalRefreshToken]);

      expect(refreshRes2.status).toBe(401);
      expect(refreshRes2.body.error.message).toBe('Session compromised. Please log in again.');

      // 3. Verify that the rotated refresh token is now blocked because all sessions were revoked
      const refreshRes3 = await request(app)
        .post('/api/v1/auth/refresh')
        .set('Cookie', [rotatedRefreshCookie]);

      expect(refreshRes3.status).toBe(401);
    });
  });

  describe('Rate Limiter Protection', () => {
    beforeEach(() => {
      process.env.TEST_RATE_LIMIT = 'true';
    });

    afterAll(() => {
      delete process.env.TEST_RATE_LIMIT;
    });

    it('should throttle and return 429 after exceeding login rate limit boundaries', async () => {
      // The login limit is set to max 5 requests per 15 minutes.
      // We will perform 6 rapid login requests.
      const loginPayload = { email: 'test-auth-limiter@example.com', password: 'Password123!' };

      // Send 5 requests (all should return standard auth failures, but NOT 429)
      for (let i = 0; i < 5; i++) {
        const res = await request(app)
          .post('/api/v1/auth/login')
          .send(loginPayload);
        expect(res.status).not.toBe(429);
      }

      // The 6th request must trigger the rate limiter (429)
      const limitRes = await request(app)
        .post('/api/v1/auth/login')
        .send(loginPayload);

      expect(limitRes.status).toBe(429);
      expect(limitRes.body.success).toBe(false);
      expect(limitRes.body.error.code).toBe('RATE_LIMIT_EXCEEDED');
    });
  });
});
