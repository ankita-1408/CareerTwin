/**
 * Repository handler encapsulating User, Session, and UserToken queries.
 */
export class UserRepository {
  constructor(prismaClient) {
    this.prisma = prismaClient;
  }

  /**
   * Find user record by email address.
   */
  async findByEmail(email) {
    return this.prisma.user.findUnique({
      where: { email }
    });
  }

  /**
   * Find user record by unique ID.
   */
  async findById(id) {
    return this.prisma.user.findUnique({
      where: { id }
    });
  }

  /**
   * Insert a new User record into the database.
   */
  async createUser(email, passwordHash) {
    return this.prisma.user.create({
      data: {
        email,
        passwordHash,
        status: 'PENDING_VERIFICATION' // Default status before validation
      }
    });
  }

  /**
   * Insert a new Session record in the database (Refresh Token session).
   */
  async createSession(userId, tokenHash, userAgent, ipAddress, expiresAt) {
    return this.prisma.session.create({
      data: {
        userId,
        tokenHash,
        userAgent,
        ipAddress,
        expiresAt: new Date(expiresAt)
      }
    });
  }

  /**
   * Find an active, unrevoked session by its token hash.
   */
  async findSessionByTokenHash(tokenHash) {
    return this.prisma.session.findFirst({
      where: {
        tokenHash,
        revokedAt: null
      },
      include: {
        user: true
      }
    });
  }

  /**
   * Revoke a single active session by updating its revokedAt timestamp.
   */
  async revokeSession(sessionId) {
    return this.prisma.session.update({
      where: { id: sessionId },
      data: { revokedAt: new Date() }
    });
  }

  /**
   * Revoke all active, unrevoked sessions for a specific user.
   */
  async revokeAllUserSessions(userId) {
    return this.prisma.session.updateMany({
      where: {
        userId,
        revokedAt: null
      },
      data: { revokedAt: new Date() }
    });
  }

  /**
   * Create a verification or password reset token record.
   */
  async createUserToken(userId, tokenHash, type, expiresAt) {
    return this.prisma.userToken.create({
      data: {
        userId,
        tokenHash,
        type,
        expiresAt: new Date(expiresAt)
      }
    });
  }

  /**
   * Find a user token by its type and token hash.
   */
  async findUserToken(tokenHash, type) {
    return this.prisma.userToken.findFirst({
      where: {
        tokenHash,
        type
      },
      include: {
        user: true
      }
    });
  }

  /**
   * Delete a verification/reset token by its ID after validation.
   */
  async deleteUserToken(tokenId) {
    return this.prisma.userToken.delete({
      where: { id: tokenId }
    });
  }

  /**
   * Update a user's password hash.
   */
  async updateUserPassword(userId, newPasswordHash) {
    return this.prisma.user.update({
      where: { id: userId },
      data: { passwordHash: newPasswordHash }
    });
  }

  /**
   * Find a session record matching token hash, including revoked ones (for RTR anomaly detection).
   */
  async findSessionIncludingRevoked(tokenHash) {
    return this.prisma.session.findFirst({
      where: { tokenHash },
      include: { user: true }
    });
  }

  /**
   * Update the status field of a user record.
   */
  async updateUserStatus(userId, status) {
    return this.prisma.user.update({
      where: { id: userId },
      data: { status }
    });
  }

  /**
   * Find the most recently created user token of a given type.
   */
  async findLatestUserToken(userId, type) {
    return this.prisma.userToken.findFirst({
      where: { userId, type },
      orderBy: { createdAt: 'desc' }
    });
  }

  /**
   * Delete all user tokens of a given type for a specific user.
   */
  async deleteUserTokensByType(userId, type) {
    return this.prisma.userToken.deleteMany({
      where: { userId, type }
    });
  }
}

export default UserRepository;
