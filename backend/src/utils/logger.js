import pino from 'pino';
import env from '../config/env.js';

/**
 * Global logger client utilizing Pino.
 * Outputs standard JSON logs.
 */
export const logger = pino({
  level: env.NODE_ENV === 'development' ? 'debug' : 'info',
  base: env.NODE_ENV === 'production' ? { pid: process.pid } : undefined,
  timestamp: pino.stdTimeFunctions.isoTime
});

export default logger;
