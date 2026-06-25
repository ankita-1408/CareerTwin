import logger from '../utils/logger.js';
import env from '../config/env.js';

/**
 * Global Express centralized error handling middleware.
 * Catches all thrown operational errors and formats responses in standardized JSON formats.
 * Hides debugging stacks in production mode.
 */
export const errorMiddleware = (err, req, res, _next) => {
  const traceId = req.traceId || 'unknown';
  const statusCode = err.statusCode || 500;
  const errorCode = err.errorCode || 'INTERNAL_SERVER_ERROR';
  const message = err.message || 'An unexpected error occurred';

  // Log detailed trace with correlation ID
  logger.error({
    traceId,
    code: errorCode,
    status: statusCode,
    message: err.message,
    stack: err.stack,
    details: err.details || undefined
  }, `Error handled: ${message}`);

  const errorResponse = {
    success: false,
    error: {
      code: errorCode,
      message: message
    }
  };

  // Append debug information in development
  if (env.NODE_ENV === 'development') {
    errorResponse.error.stack = err.stack;
    if (err.details) {
      errorResponse.error.details = err.details;
    }
  }

  res.status(statusCode).json(errorResponse);
};

export default errorMiddleware;
