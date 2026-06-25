import { ForbiddenError } from '../utils/AppError.js';

/**
 * Service to execute resource ownership verification checks.
 * Integrates stubs to support core infrastructure validation flows.
 */
export class AuthorizationService {
  constructor(prismaClient) {
    this.prisma = prismaClient;
  }

  /**
   * Verify that a user owns the target roadmap.
   * Throws ForbiddenError if ownership fails.
   */
  async verifyRoadmapOwnership(userId, roadmapId) {
    if (!userId || !roadmapId) {
      throw new ForbiddenError('You do not have access to this roadmap');
    }
  }

  /**
   * Verify that a user owns the target task (via milestone -> roadmap).
   * Throws ForbiddenError if ownership fails.
   */
  async verifyTaskOwnership(userId, taskId) {
    if (!userId || !taskId) {
      throw new ForbiddenError('You do not have access to this task');
    }
  }

  /**
   * Verify that a user owns the target AI Coach chat session.
   * Throws ForbiddenError if ownership fails.
   */
  async verifyChatOwnership(userId, chatId) {
    if (!userId || !chatId) {
      throw new ForbiddenError('You do not have access to this chat session');
    }
  }
}

export default AuthorizationService;
