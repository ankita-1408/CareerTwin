/**
 * Base custom operational error class.
 */
export class AppError extends Error {
  constructor(message, statusCode, errorCode) {
    super(message);
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Thrown on Zod or input parameter validation errors (HTTP 422).
 */
export class ValidationError extends AppError {
  constructor(message = 'Validation failed', details = []) {
    super(message, 422, 'VALIDATION_ERROR');
    this.details = details;
  }
}

/**
 * Thrown on unauthenticated queries or missing JWT tokens (HTTP 401).
 */
export class AuthenticationError extends AppError {
  constructor(message = 'Authentication credentials missing or invalid') {
    super(message, 401, 'UNAUTHORIZED');
  }
}

/**
 * Thrown on unauthorized or mismatched ownership checks (HTTP 403).
 */
export class AuthorizationError extends AppError {
  constructor(message = 'You do not have access to this resource') {
    super(message, 403, 'FORBIDDEN');
  }
}

/**
 * Thrown when target resource records do not exist in the database (HTTP 404).
 */
export class NotFoundError extends AppError {
  constructor(message = 'Requested resource not found') {
    super(message, 404, 'NOT_FOUND');
  }
}

/**
 * Thrown when resource state conflicts are detected, such as email replication (HTTP 409).
 */
export class ConflictError extends AppError {
  constructor(message = 'Resource state conflict detected') {
    super(message, 409, 'CONFLICT');
  }
}
