import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();
let mockSkillId, mockResourceId, testToken, testUserId;

describe('Resource API', () => {
  beforeAll(async () => {
    // 1. Create User & Token for auth
    const user = await prisma.user.create({
      data: {
        email: 'resource-api-tester@example.com',
        passwordHash: await bcrypt.hash('password123', 10),
        status: 'ACTIVE',
      },
    });
    testUserId = user.id;

    const loginRes = await request(app).post('/api/v1/auth/login').send({ email: 'resource-api-tester@example.com', password: 'password123' });
    testToken = loginRes.body.data.accessToken;

    // 2. Setup skill
    const skill = await prisma.skill.create({ data: { name: 'Test Resource API Skill' } });
    mockSkillId = skill.id;
  });

  afterAll(async () => {
    if (mockResourceId) await prisma.resource.delete({ where: { id: mockResourceId } });
    await prisma.user.delete({ where: { id: testUserId } });
    await prisma.skill.delete({ where: { id: mockSkillId } });
    await prisma.$disconnect();
  });

  it('POST /api/v1/resources - should create a resource', async () => {
    const res = await request(app)
      .post('/api/v1/resources')
      .send({
        title: 'API Test Resource',
        provider: 'APITester',
        url: 'https://apitest.com',
        type: 'BLOG',
        difficulty: 'BEGINNER',
        skills: [mockSkillId]
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBeDefined();
    mockResourceId = res.body.data.id;
  });

  it('GET /api/v1/resources/:id - should get resource', async () => {
    const res = await request(app).get(`/api/v1/resources/${mockResourceId}`);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBe(mockResourceId);
  });

  it('GET /api/v1/resources/type/:type - should get resources by type', async () => {
    const res = await request(app).get('/api/v1/resources/type/BLOG');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it('POST /api/v1/resources/interactions - should record interaction', async () => {
    const res = await request(app)
      .post('/api/v1/resources/interactions')
      .set('Authorization', `Bearer ${testToken}`)
      .send({
        resourceId: mockResourceId,
        actionType: 'BOOKMARKED'
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.actionType).toBe('BOOKMARKED');
  });
});
