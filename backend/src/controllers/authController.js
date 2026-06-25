import env from '../config/env.js';
import { AuthenticationError } from '../utils/AppError.js';

// Standard cookie config parameters
const cookieConfig = (maxAge) => ({
  httpOnly: true,
  secure: env.NODE_ENV !== 'development', // Secure only in prod/staging/test
  sameSite: 'strict',
  path: '/',
  maxAge
});

/**
 * Controller coordinating HTTP endpoint mappings to AuthService workflows.
 */
export class AuthController {
  constructor(authService) {
    this.authService = authService;
  }

  /**
   * POST /api/v1/auth/register
   * Registers a new user credentials record and initiates email verification.
   */
  register = async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const result = await this.authService.registerUser({ email, password });
      const { verificationToken, ...user } = result;

      // Provide verification token in headers in non-production environments
      if (verificationToken && env.NODE_ENV !== 'production') {
        res.setHeader('X-Debug-Verification-Token', verificationToken);
        
        // MVP Hotfix: Auto-verify demo/dev users so they can login immediately
        await this.authService.verifyEmail(verificationToken);
        user.status = 'ACTIVE';
      }

      return res.status(201).json({
        success: true,
        data: { user },
        message: 'User registered successfully. Please verify your email.'
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * POST /api/v1/auth/verify-email
   * Confirms email address and unlocks the user account.
   */
  verifyEmail = async (req, res, next) => {
    try {
      const { token } = req.body;
      await this.authService.verifyEmail(token);

      return res.status(200).json({
        success: true,
        message: 'Email verified successfully. You can now log in.'
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * POST /api/v1/auth/resend-verification
   * Re-issues verification token if original is lost/expired.
   */
  resendVerification = async (req, res, next) => {
    try {
      const { email } = req.body;
      const token = await this.authService.resendVerification(email);

      // Provide verification token in headers in non-production environments
      if (token && env.NODE_ENV !== 'production') {
        res.setHeader('X-Debug-Verification-Token', token);
      }

      // Enumeration safe response
      return res.status(200).json({
        success: true,
        message: 'If the email is registered and unverified, a new verification link has been sent.'
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * POST /api/v1/auth/login
   * Authenticates user and issues access/refresh tokens in secure cookies.
   */
  login = async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const userAgent = req.headers['user-agent'] || 'unknown';
      const ipAddress = req.ip || req.connection.remoteAddress || 'unknown';

      const { user, accessToken, refreshToken } = await this.authService.loginUser({
        email,
        password,
        userAgent,
        ipAddress
      });

      // Set HttpOnly cookies
      res.cookie('token_access', accessToken, cookieConfig(15 * 60 * 1000)); // 15 mins
      res.cookie('token_refresh', refreshToken, cookieConfig(7 * 24 * 60 * 60 * 1000)); // 7 days

      return res.status(200).json({
        success: true,
        data: { user, accessToken }, // accessToken returned for fallback usage
        message: 'Login successful'
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * POST /api/v1/auth/logout
   * Destroys active session cookies and revokes refresh tokens in the database.
   */
  logout = async (req, res, next) => {
    try {
      const refreshToken = req.cookies?.token_refresh || req.body?.refreshToken;
      
      if (refreshToken) {
        await this.authService.logoutUser(refreshToken);
      }

      // Evict cookie values from client browser headers
      res.clearCookie('token_access', { path: '/' });
      res.clearCookie('token_refresh', { path: '/' });

      return res.status(200).json({
        success: true,
        message: 'Logout successful'
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * POST /api/v1/auth/refresh
   * Rotates active refresh tokens and issues a new access token.
   */
  refresh = async (req, res, next) => {
    try {
      const refreshToken = req.cookies?.token_refresh || req.body?.refreshToken;
      const userAgent = req.headers['user-agent'] || 'unknown';
      const ipAddress = req.ip || req.connection.remoteAddress || 'unknown';

      if (!refreshToken) {
        throw new AuthenticationError('Session expired or refresh token is missing');
      }

      const tokens = await this.authService.refreshSession({
        refreshToken,
        userAgent,
        ipAddress
      });

      // Re-issue rotated secure cookies
      res.cookie('token_access', tokens.accessToken, cookieConfig(15 * 60 * 1000));
      res.cookie('token_refresh', tokens.refreshToken, cookieConfig(7 * 24 * 60 * 60 * 1000));

      return res.status(200).json({
        success: true,
        data: { accessToken: tokens.accessToken },
        message: 'Session refreshed successfully'
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * GET /api/v1/auth/me
   * Retrieves active metadata user context from parsed token payloads.
   */
  me = async (req, res, next) => {
    try {
      const userId = req.user.id;
      const user = await this.authService.userRepository.findById(userId);
      
      if (!user) {
        throw new AuthenticationError('User profile not found');
      }

      const { passwordHash: _, ...userWithoutPassword } = user;
      return res.status(200).json({
        success: true,
        data: { user: userWithoutPassword }
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * POST /api/v1/auth/forgot-password
   * Issues password reset verification tokens without revealing email presence.
   */
  forgotPassword = async (req, res, next) => {
    try {
      const { email } = req.body;
      const token = await this.authService.generatePasswordReset(email);

      // In production, this token would be emailed. For development/testing:
      // We log it and attach a debug header if not in production mode.
      if (token && env.NODE_ENV !== 'production') {
        res.setHeader('X-Debug-Reset-Token', token);
      }

      return res.status(200).json({
        success: true,
        message: 'If the email exists, a reset link has been sent.'
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * POST /api/v1/auth/reset-password
   * Validates hex tokens and updates password credentials.
   */
  resetPassword = async (req, res, next) => {
    try {
      const { token, newPassword } = req.body;
      await this.authService.resetPassword(token, newPassword);

      return res.status(200).json({
        success: true,
        message: 'Password updated successfully. Please log in again.'
      });
    } catch (error) {
      next(error);
    }
  };
}

export default AuthController;
