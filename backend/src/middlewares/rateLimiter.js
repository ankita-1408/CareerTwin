import rateLimit from 'express-rate-limit';
import env from '../config/env.js';

// Skip rate limiters during tests unless we explicitly want to test them
const skipInTest = () => env.NODE_ENV === 'test' && !process.env.TEST_RATE_LIMIT;

/**
 * Global API Rate Limiter middleware.
 * Restricts general queries to 100 requests per 15 minutes per IP address.
 */
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  skip: () => env.NODE_ENV === 'test', // Always skip global limiter in test environment
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      success: false,
      error: {
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'Too many requests from this IP. Please try again after 15 minutes.'
      }
    });
  }
});

/**
 * Rate Limiter for Login requests.
 * Restricts requests to 5 attempts per 15 minutes.
 */
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  skip: skipInTest,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      success: false,
      error: {
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'Too many login attempts. Please try again after 15 minutes.'
      }
    });
  }
});

/**
 * Rate Limiter for Registration requests.
 * Restricts requests to 3 attempts per 30 minutes.
 */
export const registerLimiter = rateLimit({
  windowMs: 30 * 60 * 1000, // 30 minutes
  max: 3,
  skip: skipInTest,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      success: false,
      error: {
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'Too many registration attempts. Please try again after 30 minutes.'
      }
    });
  }
});

/**
 * Rate Limiter for Forgot Password requests.
 * Restricts requests to 2 attempts per 1 hour.
 */
export const forgotPasswordLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 2,
  skip: skipInTest,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      success: false,
      error: {
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'Too many password reset requests. Please try again after 1 hour.'
      }
    });
  }
});

/**
 * Rate Limiter for Email Verification requests.
 * Restricts requests to 5 attempts per 15 minutes.
 */
export const verifyEmailLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  skip: skipInTest,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      success: false,
      error: {
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'Too many verification attempts. Please try again after 15 minutes.'
      }
    });
  }
});

/**
 * Rate Limiter for Token Refresh requests.
 * Restricts requests to 30 attempts per 5 minutes.
 */
export const refreshLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 30,
  skip: skipInTest,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      success: false,
      error: {
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'Too many refresh attempts. Please try again after 5 minutes.'
      }
    });
  }
});

export default apiLimiter;
