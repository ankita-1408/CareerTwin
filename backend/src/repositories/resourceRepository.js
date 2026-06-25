import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class ResourceRepository {
  /**
   * Create a new resource with optional skill mappings.
   */
  async createResource(data, skillIds = []) {
    return prisma.resource.create({
      data: {
        ...data,
        skills: {
          create: skillIds.map(skillId => ({
            skill: { connect: { id: skillId } }
          }))
        }
      },
      include: {
        skills: { include: { skill: true } }
      }
    });
  }

  /**
   * Update an existing resource.
   */
  async updateResource(id, data) {
    return prisma.resource.update({
      where: { id },
      data,
    });
  }

  /**
   * Find a resource by its unique URL.
   */
  async findByUrl(url) {
    return prisma.resource.findUnique({
      where: { url },
      include: {
        skills: { include: { skill: true } }
      }
    });
  }

  /**
   * Find resources associated with a specific skill ID.
   */
  async findBySkill(skillId) {
    return prisma.resource.findMany({
      where: {
        skills: {
          some: { skillId }
        }
      },
      include: {
        skills: { include: { skill: true } }
      }
    });
  }

  /**
   * Find resources by type.
   */
  async findByType(type) {
    return prisma.resource.findMany({
      where: { type },
      include: {
        skills: { include: { skill: true } }
      }
    });
  }

  /**
   * Find all verified resources.
   */
  async findVerifiedResources() {
    return prisma.resource.findMany({
      where: { sourceVerified: true },
      include: {
        skills: { include: { skill: true } }
      }
    });
  }

  /**
   * Find all resources.
   */
  async findAll() {
    return prisma.resource.findMany({
      include: {
        skills: { include: { skill: true } }
      }
    });
  }
  
  /**
   * Find resource by ID.
   */
  async findById(id) {
    return prisma.resource.findUnique({
      where: { id },
      include: {
        skills: { include: { skill: true } }
      }
    });
  }

  /**
   * Create a user interaction with a resource.
   */
  async createInteraction(userId, resourceId, actionType) {
    return prisma.userResourceInteraction.create({
      data: {
        userId,
        resourceId,
        actionType
      }
    });
  }
}

export default new ResourceRepository();
