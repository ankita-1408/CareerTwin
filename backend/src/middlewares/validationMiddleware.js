import { ValidationError } from '../utils/AppError.js';

/**
 * Middleware factory that validates request body against a Zod schema.
 * Maps ZodError formatting to the standard custom ValidationError class.
 */
export const validateBody = (schema) => {
  return (req, res, next) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      if (error.name === 'ZodError' || error.errors) {
        const details = error.errors.map((err) => ({
          field: err.path.join('.'),
          message: err.message
        }));
        return next(new ValidationError('Validation failed', details));
      }
      next(error);
    }
  };
};

export default validateBody;
