import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import resourceRepository from '../src/repositories/resourceRepository.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
let mockSkillId, mockResourceId, mockUserId;

describe('Resource Repository', () => {
  beforeAll(async () => {
    // 1. Setup skill
    const skill = await prisma.skill.create({ data: { name: 'Test Resource Repo Skill' } });
    mockSkillId = skill.id;

    // 2. Setup user for interactions
    const user = await prisma.user.create({
      data: {
        email: 'resource-repo-tester@example.com',
        passwordHash: 'dummyhash',
        status: 'ACTIVE'
      }
    });
    mockUserId = user.id;
  });

  afterAll(async () => {
    await prisma.user.delete({ where: { id: mockUserId } });
    await prisma.skill.delete({ where: { id: mockSkillId } });
    await prisma.$disconnect();
  });

  it('should create a resource with skill mappings', async () => {
    const resourceData = {
      title: 'Repository Test Resource',
      provider: 'RepoTester',
      url: 'https://repotest.com',
      type: 'BLOG',
      difficulty: 'BEGINNER'
    };

    const created = await resourceRepository.createResource(resourceData, [mockSkillId]);
    mockResourceId = created.id;

    expect(created).toHaveProperty('id');
    expect(created.title).toBe(resourceData.title);
    expect(created.skills.length).toBe(1);
    expect(created.skills[0].skillId).toBe(mockSkillId);
  });

  it('should find resource by url', async () => {
    const found = await resourceRepository.findByUrl('https://repotest.com');
    expect(found).toBeDefined();
    expect(found.id).toBe(mockResourceId);
  });

  it('should find resource by skill', async () => {
    const found = await resourceRepository.findBySkill(mockSkillId);
    expect(found.length).toBeGreaterThan(0);
    expect(found[0].id).toBe(mockResourceId);
  });

  it('should create user interaction', async () => {
    const interaction = await resourceRepository.createInteraction(mockUserId, mockResourceId, 'VIEWED');
    expect(interaction).toHaveProperty('id');
    expect(interaction.userId).toBe(mockUserId);
    expect(interaction.resourceId).toBe(mockResourceId);
    expect(interaction.actionType).toBe('VIEWED');
  });

  it('should trigger cascade delete when resource is deleted', async () => {
    // Delete the resource
    await prisma.resource.delete({ where: { id: mockResourceId } });

    // Verify interaction is deleted
    const interactions = await prisma.userResourceInteraction.findMany({ where: { resourceId: mockResourceId } });
    expect(interactions.length).toBe(0);

    // Verify resource skill mapping is deleted
    const skills = await prisma.resourceSkill.findMany({ where: { resourceId: mockResourceId } });
    expect(skills.length).toBe(0);
  });
});
