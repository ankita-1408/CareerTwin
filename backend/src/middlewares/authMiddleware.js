import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import { AuthenticationError } from '../utils/AppError.js';

/**
 * Express middleware to protect private API endpoints.
 * Decrypts and verifies HS256 JWT access tokens from HttpOnly cookies or Bearer headers.
 * Populates req.user upon validation success.
 */
export const authMiddleware = (req, res, next) => {
  try {
    let token = null;

    // 1. Primary Strategy: Parse HttpOnly Cookie
    if (req.cookies && req.cookies.token_access) {
      token = req.cookies.token_access;
    }
    // 2. Fallback Strategy: Parse Authorization Header
    else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      throw new AuthenticationError('Access token is missing');
    }

    // 3. Verify signature using JWT_ACCESS_SECRET
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET);

    // 4. Populate request context
    req.user = {
      id: payload.userId,
      role: payload.role || 'USER'
    };

    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError || error instanceof jwt.TokenExpiredError) {
      return next(new AuthenticationError('Session expired or access token invalid'));
    }
    next(error);
  }
};

export const verifyToken = authMiddleware;
export default authMiddleware;
