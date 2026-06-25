import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
let mockDomainId, mockRoleId;

describe('Catalog API Tests', () => {
  beforeAll(async () => {
    const domain = await prisma.domain.upsert({
      where: { name: 'Test Domain' },
      update: {},
      create: { name: 'Test Domain', description: 'Domain for testing.' },
    });
    mockDomainId = domain.id;

    const role = await prisma.role.upsert({
      where: { name: 'Test Role' },
      update: {},
      create: { name: 'Test Role', description: 'Role for testing.', domainId: mockDomainId },
    });
    mockRoleId = role.id;

    const skill = await prisma.skill.upsert({
      where: { name: 'Test Skill' },
      update: {},
      create: { name: 'Test Skill', category: 'Testing', description: 'Skill for testing.' },
    });

    await prisma.roleSkill.upsert({
      where: { roleId_skillId: { roleId: mockRoleId, skillId: skill.id } },
      update: {},
      create: { roleId: mockRoleId, skillId: skill.id, priority: 'HIGH', isMandatory: true },
    });
  });

  afterAll(async () => {
    await prisma.domain.delete({ where: { id: mockDomainId } }); // Cascade delete will remove role and roleSkills
    await prisma.skill.delete({ where: { name: 'Test Skill' } });
    await prisma.$disconnect();
  });

  it('GET /api/v1/catalog/domains should return a list of domains', async () => {
    const res = await request(app).get('/api/v1/catalog/domains');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.domains).toBeInstanceOf(Array);
    expect(res.body.domains.length).toBeGreaterThan(0);
    expect(res.body.domains.some(d => d.name === 'Test Domain')).toBe(true);
  });

  it('GET /api/v1/catalog/roles should return a list of roles', async () => {
    const res = await request(app).get('/api/v1/catalog/roles');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.roles).toBeInstanceOf(Array);
    expect(res.body.roles.some(r => r.name === 'Test Role')).toBe(true);
  });

  it('GET /api/v1/catalog/roles/:roleId/skills should return skills for a role', async () => {
    const res = await request(app).get(`/api/v1/catalog/roles/${mockRoleId}/skills`);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.skills).toBeInstanceOf(Array);
    expect(res.body.skills.length).toBe(1);
    expect(res.body.skills[0].name).toBe('Test Skill');
    expect(res.body.skills[0].priority).toBe('HIGH');
  });
});
