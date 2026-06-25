import app from './app.js';
import env from './config/env.js';
import db from './config/database.js';
import logger from './utils/logger.js';

let server;

/**
 * Boots the Express web application, verifying database connectivity
 * and setting SQLite performance options.
 */
async function startServer() {
  try {
    logger.info('Initializing server boot sequence...');
    
    // Validate database connection
    await db.$connect();
    logger.info('Database connection established successfully.');
    
    // Set PostgreSQL connection optimizations if needed (handled by Prisma pool)
    server = app.listen(env.PORT, () => {
      logger.info(`🚀 Server running in [${env.NODE_ENV}] mode on port ${env.PORT}`);
    });
  } catch (error) {
    logger.error(error, '❌ Server boot failure! Aborting startup...');
    process.exit(1);
  }
}

/**
 * Executes a clean disconnect of database connections and shuts down listeners.
 */
const gracefulShutdown = (signal) => {
  logger.info(`Received [${signal}] signal. Initiating graceful shutdown...`);
  
  if (server) {
    server.close(async () => {
      logger.info('Express HTTP server closed.');
      try {
        await db.$disconnect();
        logger.info('Database connection disconnected. Exit success.');
        process.exit(0);
      } catch (err) {
        logger.error(err, 'Error disconnecting database during shutdown.');
        process.exit(1);
      }
    });
  } else {
    process.exit(0);
  }
};

// OS Process signal registers
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

startServer();
