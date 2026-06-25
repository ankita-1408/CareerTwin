import { PrismaClient } from '@prisma/client';
import env from './env.js';

let prisma;

if (env.NODE_ENV === 'production') {
  prisma = new PrismaClient();
} else {
  // Prevent multiple client instances during dev hot-reloads
  if (!global.globalPrismaClient) {
    global.globalPrismaClient = new PrismaClient({
      log: env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error']
    });
  }
  prisma = global.globalPrismaClient;
}

/**
 * Singleton Prisma Client connection instance.
 */
export const db = prisma;
export default db;
