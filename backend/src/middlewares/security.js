import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import xss from 'xss';
import env from '../config/env.js';

/**
 * Recursive sanitizer helper to purge XSS strings.
 */
const sanitizeData = (data) => {
  if (typeof data === 'string') {
    return xss(data);
  }
  if (Array.isArray(data)) {
    return data.map(sanitizeData);
  }
  if (typeof data === 'object' && data !== null) {
    const clean = {};
    for (const key in data) {
      clean[key] = sanitizeData(data[key]);
    }
    return clean;
  }
  return data;
};

/**
 * Express middleware to sanitize body, query, and params against stored XSS inputs.
 */
export const xssSanitizer = (req, res, next) => {
  if (req.body) req.body = sanitizeData(req.body);
  if (req.query) req.query = sanitizeData(req.query);
  if (req.params) req.params = sanitizeData(req.params);
  next();
};

/**
 * Standard security middleware bundle mapping Helmet, CORS, CookieParser, and XSS sanitization.
 */
export const securityMiddleware = [
  helmet(),
  cors({
    origin: [env.FRONTEND_URL, 'http://localhost:3000', 'http://localhost:5173'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Correlation-ID']
  }),
  cookieParser(env.JWT_ACCESS_SECRET),
  xssSanitizer
];

export default securityMiddleware;
