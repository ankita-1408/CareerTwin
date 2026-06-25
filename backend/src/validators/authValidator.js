import { z } from 'zod';

/**
 * Validates password complexity:
 * Min 8 characters, at least 1 uppercase, 1 lowercase, 1 number, 1 special character.
 */
const passwordValidation = z
  .string()
  .min(8, 'Password must be at least 8 characters long')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^a-zA-Z0-9]/, 'Password must contain at least one special character');

/**
 * Register schema validation configuration.
 */
export const registerSchema = z.object({
  email: z.string().email('Invalid email address format'),
  password: passwordValidation
});

/**
 * Login schema validation configuration.
 */
export const loginSchema = z.object({
  email: z.string().email('Invalid email address format'),
  password: z.string().min(1, 'Password is required')
});

/**
 * Forgot password validation schema.
 */
export const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address format')
});

/**
 * Reset password validation schema.
 */
export const resetPasswordSchema = z.object({
  token: z.string().min(1, 'Reset token is required'),
  newPassword: passwordValidation
});

/**
 * Email verification validation schema.
 */
export const verifyEmailSchema = z.object({
  token: z.string().min(1, 'Verification token is required')
});

/**
 * Resend email verification validation schema.
 */
export const resendVerificationSchema = z.object({
  email: z.string().email('Invalid email address format')
});
