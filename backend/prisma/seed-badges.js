import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const initialBadges = [
  // Learning Badges
  { name: 'First Lesson', description: 'Complete your first learning task.', xpReward: 50, icon: 'book' },
  { name: '10 Lessons', description: 'Complete 10 learning tasks.', xpReward: 200, icon: 'book-open' },
  { name: '50 Lessons', description: 'Complete 50 learning tasks.', xpReward: 1000, icon: 'library' },
  { name: '100 Lessons', description: 'Complete 100 learning tasks.', xpReward: 2500, icon: 'graduation-cap' },
  
  // Practice Badges
  { name: 'First Project', description: 'Complete your first assessment project.', xpReward: 100, icon: 'code' },
  { name: '5 Projects', description: 'Complete 5 assessment projects.', xpReward: 500, icon: 'laptop' },
  { name: '10 Projects', description: 'Complete 10 assessment projects.', xpReward: 1500, icon: 'server' },

  // Consistency Badges
  { name: '7 Day Streak', description: 'Maintain a 7-day learning streak.', xpReward: 100, icon: 'flame' },
  { name: '30 Day Streak', description: 'Maintain a 30-day learning streak.', xpReward: 500, icon: 'zap' },
  { name: '100 Day Streak', description: 'Maintain a 100-day learning streak.', xpReward: 2000, icon: 'star' },

  // Career Badges
  { name: 'Frontend Specialist', description: 'Complete all React and CSS modules.', xpReward: 1000, icon: 'layout' },
  { name: 'Backend Specialist', description: 'Complete all Node and Database modules.', xpReward: 1000, icon: 'database' },
  { name: 'Data Analyst', description: 'Complete Python and SQL modules.', xpReward: 1000, icon: 'pie-chart' },
  { name: 'AWS Explorer', description: 'Complete AWS cloud modules.', xpReward: 1000, icon: 'cloud' }
];

async function main() {
  console.log('Seeding Badges...');
  
  for (const b of initialBadges) {
    // Upsert to avoid duplicate errors if run multiple times
    const exists = await prisma.badge.findFirst({ where: { name: b.name } });
    if (!exists) {
      await prisma.badge.create({ data: b });
      console.log(`Created badge: ${b.name}`);
    }
  }

  console.log('Badge Seeding Complete.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
