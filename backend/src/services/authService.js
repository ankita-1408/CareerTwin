import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import env from '../config/env.js';
import logger from '../utils/logger.js';
import {
  ConflictError,
  AuthenticationError,
  ValidationError
} from '../utils/AppError.js';

/**
 * SHA-256 token hashing utility to protect tokens in storage.
 */
const hashToken = (token) => {
  return crypto.createHash('sha256').update(token).digest('hex');
};

/**
 * Service class orchestrating authentication, password cryptography, and token lifecycle management.
 */
export class AuthService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  /**
   * Register a new user in the database and issue a verification token.
   */
  async registerUser({ email, password }) {
    // 1. Audit email uniqueness
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new ConflictError('Email is already registered');
    }

    // 2. Encrypt user password (10 rounds)
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // 3. Persist user details (status initializes to PENDING_VERIFICATION)
    const user = await this.userRepository.createUser(email, passwordHash);

    // 4. Generate random hex verification token (32 bytes -> 64 characters)
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const tokenHash = hashToken(verificationToken);
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 1); // 24 hours TTL

    await this.userRepository.createUserToken(
      user.id,
      tokenHash,
      'EMAIL_VERIFICATION',
      expiresAt
    );

    // Evict hash prior to returning
    const { passwordHash: _, ...userWithoutPassword } = user;
    return {
      ...userWithoutPassword,
      verificationToken
    };
  }

  /**
   * Authenticate email/password credentials and issue access/refresh session tokens.
   */
  async loginUser({ email, password, userAgent, ipAddress }) {
    // 1. Audit user credentials
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      logger.warn({ emailAttempted: email, ipAddress, reason: 'USER_NOT_FOUND' }, 'AUTH_LOGIN_FAILURE');
      throw new AuthenticationError('Invalid email or password');
    }

    const passwordMatch = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatch) {
      logger.warn({ emailAttempted: email, ipAddress, reason: 'INVALID_CREDENTIALS' }, 'AUTH_LOGIN_FAILURE');
      throw new AuthenticationError('Invalid email or password');
    }

    // 2. Audit account status
    if (user.status === 'PENDING_VERIFICATION') {
      logger.warn({ emailAttempted: email, ipAddress, reason: 'PENDING_VERIFICATION' }, 'AUTH_LOGIN_FAILURE');
      throw new AuthenticationError('Please verify your email before logging in.');
    }

    if (user.status === 'SUSPENDED') {
      logger.warn({ emailAttempted: email, ipAddress, reason: 'SUSPENDED' }, 'AUTH_LOGIN_FAILURE');
      throw new AuthenticationError('Account is suspended. Please contact support.');
    }

    // 3. Issue Access & Refresh JWTs
    const accessToken = jwt.sign(
      { userId: user.id, role: 'USER' },
      env.JWT_ACCESS_SECRET,
      { expiresIn: '15m' }
    );

    const refreshToken = jwt.sign(
      { userId: user.id, jti: crypto.randomUUID() },
      env.JWT_REFRESH_SECRET,
      { expiresIn: '7d' }
    );

    // 4. Log session securely in database
    const tokenHash = hashToken(refreshToken);
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days TTL

    const session = await this.userRepository.createSession(
      user.id,
      tokenHash,
      userAgent,
      ipAddress,
      expiresAt
    );

    logger.info({ userId: user.id, ipAddress, userAgent, sessionId: session.id }, 'AUTH_LOGIN_SUCCESS');

    const { passwordHash: _, ...userWithoutPassword } = user;
    return {
      user: userWithoutPassword,
      accessToken,
      refreshToken
    };
  }

  /**
   * Restores an active session by validating and rotating the Refresh Token.
   * Mitigates session hijacking through reuse anomaly checks.
   */
  async refreshSession({ refreshToken, userAgent, ipAddress }) {
    try {
      // 1. Verify token signature
      const payload = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET);
      const tokenHash = hashToken(refreshToken);

      // 2. Audit DB session (including revoked)
      const session = await this.userRepository.findSessionIncludingRevoked(tokenHash);
      if (!session) {
        throw new AuthenticationError('Session expired or token revoked');
      }

      // 3. Token Reuse Detection (Anomaly Check)
      if (session.revokedAt !== null) {
        // Revoke all sessions for this compromised user immediately
        await this.userRepository.revokeAllUserSessions(session.userId);
        logger.error(
          { userId: session.userId, sessionId: session.id, ipAddress },
          'AUTH_TOKEN_ROTATION_ANOMALY'
        );
        throw new AuthenticationError('Session compromised. Please log in again.');
      }

      // Check temporal expiration boundary
      if (new Date(session.expiresAt).getTime() < Date.now()) {
        throw new AuthenticationError('Session expired or token revoked');
      }

      // 4. Rotate tokens (RTR) - Revoke old and generate new
      await this.userRepository.revokeSession(session.id);
      logger.info(
        { userId: payload.userId, sessionId: session.id, reason: 'Token rotated' },
        'AUTH_SESSION_REVOKED'
      );

      const newAccessToken = jwt.sign(
        { userId: payload.userId, role: 'USER' },
        env.JWT_ACCESS_SECRET,
        { expiresIn: '15m' }
      );

      const newRefreshToken = jwt.sign(
        { userId: payload.userId, jti: crypto.randomUUID() },
        env.JWT_REFRESH_SECRET,
        { expiresIn: '7d' }
      );

      const newTokenHash = hashToken(newRefreshToken);
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 7);

      const newSession = await this.userRepository.createSession(
        payload.userId,
        newTokenHash,
        userAgent,
        ipAddress,
        expiresAt
      );

      logger.info(
        { userId: payload.userId, ipAddress, userAgent, sessionId: newSession.id },
        'AUTH_LOGIN_SUCCESS'
      );

      return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken
      };
    } catch (error) {
      if (error instanceof jwt.JsonWebTokenError) {
        throw new AuthenticationError('Session expired or token revoked');
      }
      throw error;
    }
  }

  /**
   * Revoke session matching the provided Refresh Token.
   */
  async logoutUser(refreshToken) {
    if (!refreshToken) return;
    try {
      const tokenHash = hashToken(refreshToken);
      const session = await this.userRepository.findSessionIncludingRevoked(tokenHash);
      if (session && session.revokedAt === null) {
        await this.userRepository.revokeSession(session.id);
        logger.info(
          { userId: session.userId, sessionId: session.id, reason: 'User logged out' },
          'AUTH_SESSION_REVOKED'
        );
      }
    } catch (error) {
      // Fail silently for security during logouts
    }
  }

  /**
   * Verifies the email matching the verification token.
   */
  async verifyEmail(token) {
    const tokenHash = hashToken(token);
    const userToken = await this.userRepository.findUserToken(tokenHash, 'EMAIL_VERIFICATION');
    if (!userToken) {
      throw new ValidationError('Verification token is invalid or expired');
    }

    if (new Date(userToken.expiresAt).getTime() < Date.now()) {
      await this.userRepository.deleteUserToken(userToken.id);
      throw new ValidationError('Verification token is invalid or expired');
    }

    // Set user as active and verify
    await this.userRepository.updateUserStatus(userToken.userId, 'ACTIVE');

    // Evict verified token
    await this.userRepository.deleteUserToken(userToken.id);

    return true;
  }

  /**
   * Reissues a new email verification token. Enforces resend throttle constraints.
   */
  async resendVerification(email) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      // Return null to allow generic security response in controller
      return null;
    }

    if (user.status === 'ACTIVE') {
      throw new ValidationError('Account is already verified');
    }

    // 15-minute resend throttling control
    const latestToken = await this.userRepository.findLatestUserToken(user.id, 'EMAIL_VERIFICATION');
    if (latestToken) {
      const fifteenMinutesAgo = new Date(Date.now() - 15 * 60 * 1000);
      if (latestToken.createdAt > fifteenMinutesAgo) {
        throw new ValidationError('Please wait 15 minutes before requesting another verification email');
      }
    }

    // Evict all stale tokens of this type
    await this.userRepository.deleteUserTokensByType(user.id, 'EMAIL_VERIFICATION');

    // Generate new token
    const token = crypto.randomBytes(32).toString('hex');
    const tokenHash = hashToken(token);
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 1); // 24 hours TTL

    await this.userRepository.createUserToken(
      user.id,
      tokenHash,
      'EMAIL_VERIFICATION',
      expiresAt
    );

    return token;
  }

  /**
   * Generates a password reset token for the email.
   * Enumeration-safe: Always returns true or mock token internally.
   */
  async generatePasswordReset(email) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      // Prevent timing attacks by mimicking hash cycles
      await bcrypt.hash('dummy_pwd', 10);
      return null;
    }

    // 1. Generate secure random token
    const token = crypto.randomBytes(32).toString('hex');
    const tokenHash = hashToken(token);
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 1); // 1 hour TTL

    // 2. Persist token configuration
    await this.userRepository.createUserToken(
      user.id,
      tokenHash,
      'PASSWORD_RESET',
      expiresAt
    );

    return token;
  }

  /**
   * Validates token and resets password, invalidating all other user sessions.
   */
  async resetPassword(token, newPassword) {
    const tokenHash = hashToken(token);
    
    // 1. Find and validate token
    const userToken = await this.userRepository.findUserToken(tokenHash, 'PASSWORD_RESET');
    if (!userToken) {
      throw new ValidationError('Reset token is invalid or expired');
    }

    if (new Date(userToken.expiresAt).getTime() < Date.now()) {
      await this.userRepository.deleteUserToken(userToken.id);
      throw new ValidationError('Reset token is invalid or expired');
    }

    // 2. Hash new password
    const saltRounds = 10;
    const newPasswordHash = await bcrypt.hash(newPassword, saltRounds);

    // 3. Update database credentials and execute session invalidation across all devices
    await this.userRepository.updateUserPassword(userToken.userId, newPasswordHash);
    await this.userRepository.revokeAllUserSessions(userToken.userId);

    logger.info({ userId: userToken.userId }, 'AUTH_PASSWORD_CHANGE');
    
    // 4. Delete token to prevent reuse
    await this.userRepository.deleteUserToken(userToken.id);

    return true;
  }
}

export default AuthService;
