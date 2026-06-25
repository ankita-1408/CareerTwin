import resourceRepository from '../repositories/resourceRepository.js';
import { ValidationError, NotFoundError } from '../utils/AppError.js';

export class ResourceService {
  /**
   * Create a new resource, optionally mapping it to skills.
   */
  async createResource(data, skillIds = []) {
    // Validate unique URL
    const existing = await resourceRepository.findByUrl(data.url);
    if (existing) {
      throw new ValidationError(`Resource with URL ${data.url} already exists.`);
    }

    return resourceRepository.createResource(data, skillIds);
  }

  /**
   * Retrieve all resources.
   */
  async getAllResources() {
    return resourceRepository.findAll();
  }

  /**
   * Retrieve a resource by its ID.
   */
  async getResourceById(id) {
    const resource = await resourceRepository.findById(id);
    if (!resource) {
      throw new NotFoundError('Resource not found');
    }
    return resource;
  }

  /**
   * Retrieve resources by type (e.g., VIDEO, ARTICLE).
   */
  async getResourcesByType(type) {
    return resourceRepository.findByType(type);
  }

  /**
   * Retrieve resources mapped to a specific skill.
   */
  async getResourcesBySkill(skillId) {
    return resourceRepository.findBySkill(skillId);
  }

  /**
   * Retrieve all source-verified resources.
   */
  async getVerifiedResources() {
    return resourceRepository.findVerifiedResources();
  }

  /**
   * Record a user interaction with a resource (e.g., VIEWED, COMPLETED).
   */
  async recordInteraction(userId, resourceId, actionType) {
    // Ensure resource exists
    const resource = await resourceRepository.findById(resourceId);
    if (!resource) {
      throw new NotFoundError('Resource not found');
    }

    // Determine valid actions
    const validActions = ['VIEWED', 'COMPLETED', 'BOOKMARKED', 'DISLIKED'];
    if (!validActions.includes(actionType)) {
      throw new ValidationError(`Invalid actionType. Must be one of: ${validActions.join(', ')}`);
    }

    return resourceRepository.createInteraction(userId, resourceId, actionType);
  }

  /**
   * Generate basic statistics for a resource.
   */
  async getResourceStatistics(id) {
    const resource = await resourceRepository.findById(id);
    if (!resource) {
      throw new NotFoundError('Resource not found');
    }
    
    // Simplistic placeholder for real stats calculation
    return {
      views: resource.views || 0,
      rating: resource.rating || 0,
      skillsMapped: resource.skills.length
    };
  }
}

export default new ResourceService();
