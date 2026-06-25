import crypto from 'crypto';
import logger from '../utils/logger.js';

/**
 * Express middleware to inject unique traceId correlation headers
 * and log request execution metrics.
 */
export const requestLogger = (req, res, next) => {
  const traceId = req.headers['x-correlation-id'] || crypto.randomUUID();
  
  // Attach correlation ID to request context
  req.traceId = traceId;
  
  // Expose correlation ID to client response headers
  res.setHeader('X-Correlation-ID', traceId);
  
  const startTime = process.hrtime();

  res.on('finish', () => {
    const diff = process.hrtime(startTime);
    const responseTimeMs = (diff[0] * 1e3 + diff[1] * 1e-6).toFixed(2);
    
    logger.info({
      traceId,
      method: req.method,
      url: req.originalUrl || req.url,
      status: res.statusCode,
      responseTime: `${responseTimeMs}ms`
    }, `HTTP ${req.method} ${req.originalUrl || req.url} - ${res.statusCode}`);
  });

  next();
};

export default requestLogger;
