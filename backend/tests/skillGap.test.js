import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();
let testUserId, testToken, mockRoleId, skillHigh1, skillHigh2, skillMedium, skillLow;

describe('Skill Gap Engine API Contract Tests', () => {
  beforeAll(async () => {
    // 1. Create User & Token for auth
    const user = await prisma.user.create({
      data: {
        email: 'gap-tester-contract@example.com',
        passwordHash: await bcrypt.hash('password123', 10),
        status: 'ACTIVE',
      },
    });
    testUserId = user.id;

    const loginRes = await request(app).post('/api/v1/auth/login').send({ email: 'gap-tester-contract@example.com', password: 'password123' });
    testToken = loginRes.body.data.accessToken;

    // 2. Setup Role & Skills
    const domain = await prisma.domain.create({ data: { name: 'Test Contract Domain' } });
    const role = await prisma.role.create({ data: { name: 'Test DTO Role', domainId: domain.id } });
    mockRoleId = role.id;

    skillHigh1 = await prisma.skill.create({ data: { name: 'Contract HIGH 1' } });
    skillHigh2 = await prisma.skill.create({ data: { name: 'Contract HIGH 2' } });
    skillMedium = await prisma.skill.create({ data: { name: 'Contract MEDIUM' } });
    skillLow = await prisma.skill.create({ data: { name: 'Contract LOW' } });

    await prisma.roleSkill.createMany({
      data: [
        { roleId: mockRoleId, skillId: skillLow.id, priority: 'LOW', isMandatory: false },
        { roleId: mockRoleId, skillId: skillMedium.id, priority: 'MEDIUM', isMandatory: true },
        { roleId: mockRoleId, skillId: skillHigh1.id, priority: 'HIGH', isMandatory: true },
        { roleId: mockRoleId, skillId: skillHigh2.id, priority: 'HIGH', isMandatory: true },
      ]
    });
  });

  afterAll(async () => {
    await prisma.user.delete({ where: { id: testUserId } });
    await prisma.role.delete({ where: { id: mockRoleId } });
    await prisma.domain.delete({ where: { name: 'Test Contract Domain' } });
    await prisma.skill.deleteMany({ where: { id: { in: [skillHigh1.id, skillHigh2.id, skillMedium.id, skillLow.id] } } });
    await prisma.$disconnect();
  });

  const writeReport = (testName, res) => {
    const reportPath = path.join(process.cwd(), '../reports/skill_gap_test_results.md');
    fs.appendFileSync(reportPath, `### ${testName}\n\`\`\`json\n${JSON.stringify(res.body, null, 2)}\n\`\`\`\n\n`);
  };

  it('Case 1: 0% completion', async () => {
    const res = await request(app)
      .post('/api/v1/catalog/skill-gap')
      .set('Authorization', `Bearer ${testToken}`)
      .send({ targetRoleId: mockRoleId, currentUserSkillIds: [] });

    expect(res.status).toBe(200);
    expect(res.body.completionPercentage).toBe(0);
    expect(res.body.matchedSkills.length).toBe(0);
    expect(res.body.missingSkills.length).toBe(4);
    expect(res.body.highPriorityMissingSkills).toContain('Contract HIGH 1');
    expect(res.body.highPriorityMissingSkills).toContain('Contract HIGH 2');
    writeReport('Case 1: 0% completion', res);
  });

  it('Case 2: Partial completion', async () => {
    const res = await request(app)
      .post('/api/v1/catalog/skill-gap')
      .set('Authorization', `Bearer ${testToken}`)
      .send({ targetRoleId: mockRoleId, currentUserSkillIds: [skillHigh1.id, skillMedium.id] });

    expect(res.status).toBe(200);
    expect(res.body.completionPercentage).toBe(50); // 2 out of 4 skills matched
    expect(res.body.matchedSkills).toContain('Contract HIGH 1');
    expect(res.body.missingSkills).toContain('Contract HIGH 2');
    writeReport('Case 2: Partial completion', res);
  });

  it('Case 3: 100% completion', async () => {
    const res = await request(app)
      .post('/api/v1/catalog/skill-gap')
      .set('Authorization', `Bearer ${testToken}`)
      .send({ targetRoleId: mockRoleId, currentUserSkillIds: [skillHigh1.id, skillHigh2.id, skillMedium.id, skillLow.id] });

    expect(res.status).toBe(200);
    expect(res.body.completionPercentage).toBe(100);
    expect(res.body.matchedSkills.length).toBe(4);
    expect(res.body.missingSkills.length).toBe(0);
    expect(res.body.highPriorityMissingSkills.length).toBe(0);
    writeReport('Case 3: 100% completion', res);
  });

  it('Case 4: Only LOW priority missing', async () => {
    const res = await request(app)
      .post('/api/v1/catalog/skill-gap')
      .set('Authorization', `Bearer ${testToken}`)
      .send({ targetRoleId: mockRoleId, currentUserSkillIds: [skillHigh1.id, skillHigh2.id, skillMedium.id] });

    expect(res.status).toBe(200);
    expect(res.body.completionPercentage).toBe(75);
    expect(res.body.missingSkills).toEqual(['Contract LOW']);
    expect(res.body.highPriorityMissingSkills.length).toBe(0);
    writeReport('Case 4: Only LOW priority missing', res);
  });

  it('Case 5: Mixed HIGH + MEDIUM + LOW missing', async () => {
    const res = await request(app)
      .post('/api/v1/catalog/skill-gap')
      .set('Authorization', `Bearer ${testToken}`)
      .send({ targetRoleId: mockRoleId, currentUserSkillIds: [skillHigh2.id] });

    expect(res.status).toBe(200);
    expect(res.body.completionPercentage).toBe(25);
    // Should be sorted HIGH, MEDIUM, LOW
    expect(res.body.missingSkills[0]).toBe('Contract HIGH 1');
    expect(res.body.missingSkills[1]).toBe('Contract MEDIUM');
    expect(res.body.missingSkills[2]).toBe('Contract LOW');
    expect(res.body.highPriorityMissingSkills).toEqual(['Contract HIGH 1']);
    writeReport('Case 5: Mixed HIGH + MEDIUM + LOW missing', res);
  });
});
