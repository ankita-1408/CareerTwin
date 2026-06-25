import express from 'express';
import requestLogger from './middlewares/requestLogger.js';
import securityMiddleware from './middlewares/security.js';
import apiLimiter from './middlewares/rateLimiter.js';
import healthRouter from './routes/health.routes.js';
import authRouter from './routes/authRoutes.js';
import catalogRoutes from './routes/catalogRoutes.js';
import resourceRoutes from './routes/resourceRoutes.js';
import resourceDiscoveryRoutes from './routes/resourceDiscoveryRoutes.js';
import recommendationRoutes from './routes/recommendationRoutes.js';
import roadmapRoutes from './routes/roadmapRoutes.js';
import gamificationRoutes from './routes/gamificationRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import coachRoutes from './routes/coachRoutes.js';
import mlRoutes from './routes/mlRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import userRoutes from './routes/userRoutes.js';
import resumeRoutes from './routes/v1/resumeRoutes.js';
import errorMiddleware from './middlewares/errorMiddleware.js';

import { initResourceRefreshJob } from './jobs/resourceRefreshJob.js';
import { initDeadLinkValidationJob } from './jobs/deadLinkValidationJob.js';
import { initAnalyticsAggregationJob } from './jobs/analyticsAggregationJob.js';
import { initRoadmapMonitoringJob } from './jobs/roadmapMonitoringJob.js';
import { initCoachMonitoringJob } from './jobs/coachMonitoringJob.js';

const app = express();

// 1. Request logger correlation ID injector
app.use(requestLogger);

// 2, 3, 4, 5. Security middlewares (Helmet, CORS, CookieParser, XSS sanitizer)
app.use(securityMiddleware);

// 6. Global rate limiting
app.use(apiLimiter);

// 7. JSON body parser
app.use(express.json());

// 8. Application routes
app.use('/api/v1', healthRouter);
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/catalog', catalogRoutes);
app.use('/api/v1/resources', resourceRoutes);
app.use('/api/v1/resources/discover', resourceDiscoveryRoutes);
app.use('/api/v1/resources', recommendationRoutes);
app.use('/api/v1/roadmaps', roadmapRoutes);
app.use('/api/v1/gamification', gamificationRoutes);
app.use('/api/v1/analytics', analyticsRoutes);
app.use('/api/v1/coach', coachRoutes);
app.use('/api/v1/ml', mlRoutes);
app.use('/api/v1/ai', aiRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/resume', resumeRoutes);

// Initialize Jobs
initResourceRefreshJob();
initDeadLinkValidationJob();
initAnalyticsAggregationJob();
initRoadmapMonitoringJob();
initCoachMonitoringJob();

// Fallback 404 handler
app.use((req, res, next) => {
  const err = new Error(`Cannot ${req.method} ${req.originalUrl}`);
  err.statusCode = 404;
  err.errorCode = 'NOT_FOUND';
  next(err);
});

// 9. Centralized error middleware
app.use(errorMiddleware);

export default app;
