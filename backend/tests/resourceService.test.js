import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import resourceService from '../src/services/resourceService.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
let mockSkillId, mockResourceId, mockUserId;

describe('Resource Service', () => {
  beforeAll(async () => {
    // 1. Setup skill
    const skill = await prisma.skill.create({ data: { name: 'Test Resource Service Skill' } });
    mockSkillId = skill.id;

    // 2. Setup user for interactions
    const user = await prisma.user.create({
      data: {
        email: 'resource-service-tester@example.com',
        passwordHash: 'dummyhash',
        status: 'ACTIVE'
      }
    });
    mockUserId = user.id;
  });

  afterAll(async () => {
    if (mockResourceId) await prisma.resource.delete({ where: { id: mockResourceId } });
    await prisma.user.delete({ where: { id: mockUserId } });
    await prisma.skill.delete({ where: { id: mockSkillId } });
    await prisma.$disconnect();
  });

  it('should create a new resource with duplicate URL validation', async () => {
    const resourceData = {
      title: 'Service Test Resource',
      provider: 'ServiceTester',
      url: 'https://servicetest.com',
      type: 'COURSE',
      difficulty: 'INTERMEDIATE'
    };

    const created = await resourceService.createResource(resourceData, [mockSkillId]);
    mockResourceId = created.id;
    expect(created).toHaveProperty('id');
    expect(created.skills.length).toBe(1);

    // Duplicate URL should throw ValidationError
    await expect(resourceService.createResource(resourceData)).rejects.toThrow(/already exists/);
  });

  it('should get resource by ID', async () => {
    const resource = await resourceService.getResourceById(mockResourceId);
    expect(resource.id).toBe(mockResourceId);

    // Invalid ID should throw NotFoundError
    await expect(resourceService.getResourceById('invalid-uuid')).rejects.toThrow();
  });

  it('should get resources by type', async () => {
    const resources = await resourceService.getResourcesByType('COURSE');
    expect(resources.length).toBeGreaterThan(0);
    expect(resources.some(r => r.id === mockResourceId)).toBe(true);
  });

  it('should record interaction with valid action type', async () => {
    const interaction = await resourceService.recordInteraction(mockUserId, mockResourceId, 'COMPLETED');
    expect(interaction.actionType).toBe('COMPLETED');

    // Invalid action type
    await expect(resourceService.recordInteraction(mockUserId, mockResourceId, 'INVALID_ACTION'))
      .rejects.toThrow(/Invalid actionType/);
  });

  it('should generate resource statistics', async () => {
    const stats = await resourceService.getResourceStatistics(mockResourceId);
    expect(stats).toHaveProperty('views');
    expect(stats).toHaveProperty('rating');
    expect(stats.skillsMapped).toBe(1);
  });
});
