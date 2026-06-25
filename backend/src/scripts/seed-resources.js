import { PrismaClient } from '@prisma/client';
import logger from '../utils/logger.js';

const prisma = new PrismaClient();

async function main() {
  logger.info('Starting Resource Seed...');

  const resourcesData = [
    // Official Documentation
    {
      title: 'React Official Documentation',
      provider: 'React',
      url: 'https://react.dev',
      type: 'DOCUMENTATION',
      difficulty: 'BEGINNER',
      isFree: true,
      sourceVerified: true
    },
    {
      title: 'Node.js Official Documentation',
      provider: 'Node.js',
      url: 'https://nodejs.org/docs',
      type: 'DOCUMENTATION',
      difficulty: 'INTERMEDIATE',
      isFree: true,
      sourceVerified: true
    },
    {
      title: 'PostgreSQL Official Documentation',
      provider: 'PostgreSQL',
      url: 'https://www.postgresql.org/docs/',
      type: 'DOCUMENTATION',
      difficulty: 'INTERMEDIATE',
      isFree: true,
      sourceVerified: true
    },
    {
      title: 'Prisma Official Documentation',
      provider: 'Prisma',
      url: 'https://www.prisma.io/docs',
      type: 'DOCUMENTATION',
      difficulty: 'BEGINNER',
      isFree: true,
      sourceVerified: true
    },
    // YouTube
    {
      title: 'React for Beginners 2024',
      provider: 'YouTube',
      url: 'https://youtube.com/watch?v=sample-react',
      type: 'YOUTUBE_VIDEO',
      difficulty: 'BEGINNER',
      isFree: true,
      sourceVerified: false
    },
    {
      title: 'Advanced Node.js Patterns',
      provider: 'YouTube',
      url: 'https://youtube.com/watch?v=sample-node',
      type: 'YOUTUBE_VIDEO',
      difficulty: 'ADVANCED',
      isFree: true,
      sourceVerified: false
    },
    // Practice Platforms
    {
      title: 'LeetCode',
      provider: 'LeetCode',
      url: 'https://leetcode.com',
      type: 'PRACTICE_PLATFORM',
      difficulty: 'INTERMEDIATE',
      isFree: false,
      sourceVerified: true
    },
    {
      title: 'HackerRank',
      provider: 'HackerRank',
      url: 'https://hackerrank.com',
      type: 'PRACTICE_PLATFORM',
      difficulty: 'BEGINNER',
      isFree: true,
      sourceVerified: true
    },
    // Certifications
    {
      title: 'AWS Certified Cloud Practitioner',
      provider: 'AWS',
      url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
      type: 'CERTIFICATION',
      difficulty: 'BEGINNER',
      isFree: false,
      sourceVerified: true
    },
    {
      title: 'Microsoft Certified: Azure Fundamentals',
      provider: 'Microsoft',
      url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/',
      type: 'CERTIFICATION',
      difficulty: 'BEGINNER',
      isFree: false,
      sourceVerified: true
    }
  ];

  for (const r of resourcesData) {
    await prisma.resource.upsert({
      where: { url: r.url },
      update: r,
      create: r,
    });
  }

  logger.info('Resource Seed Completed Successfully.');
}

main()
  .catch((e) => {
    logger.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
