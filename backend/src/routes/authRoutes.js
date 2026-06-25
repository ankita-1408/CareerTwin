import { Router } from 'express';
import db from '../config/database.js';
import UserRepository from '../repositories/userRepository.js';
import AuthService from '../services/authService.js';
import AuthController from '../controllers/authController.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import validateBody from '../middlewares/validationMiddleware.js';
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  verifyEmailSchema,
  resendVerificationSchema
} from '../validators/authValidator.js';
import {
  loginLimiter,
  registerLimiter,
  forgotPasswordLimiter,
  verifyEmailLimiter,
  refreshLimiter
} from '../middlewares/rateLimiter.js';

const router = Router();

// Instantiate layers and inject dependencies
const userRepository = new UserRepository(db);
const authService = new AuthService(userRepository);
const authController = new AuthController(authService);

/**
 * Public Routes
 */

// POST /api/v1/auth/register
router.post('/register', registerLimiter, validateBody(registerSchema), authController.register);

// POST /api/v1/auth/login
router.post('/login', loginLimiter, validateBody(loginSchema), authController.login);

// POST /api/v1/auth/verify-email
router.post('/verify-email', verifyEmailLimiter, validateBody(verifyEmailSchema), authController.verifyEmail);

// POST /api/v1/auth/resend-verification
router.post('/resend-verification', verifyEmailLimiter, validateBody(resendVerificationSchema), authController.resendVerification);

// POST /api/v1/auth/logout
router.post('/logout', authController.logout);

// POST /api/v1/auth/refresh
router.post('/refresh', refreshLimiter, authController.refresh);

// POST /api/v1/auth/forgot-password
router.post('/forgot-password', forgotPasswordLimiter, validateBody(forgotPasswordSchema), authController.forgotPassword);

// POST /api/v1/auth/reset-password
router.post('/reset-password', validateBody(resetPasswordSchema), authController.resetPassword);

/**
 * Protected Routes
 */

// GET /api/v1/auth/me
router.get('/me', authMiddleware, authController.me);

export default router;
