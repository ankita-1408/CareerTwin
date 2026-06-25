import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting DB Seeding...');

  // 1. Seed Domain & Roles
  const domain = await prisma.domain.upsert({
    where: { name: 'Software Engineering' },
    update: {},
    create: { name: 'Software Engineering' },
  });

  const role = await prisma.role.upsert({
    where: { name: 'Full-Stack Engineer' },
    update: {},
    create: {
      name: 'Full-Stack Engineer',
      domain: { connect: { id: domain.id } },
      description: 'Handles both frontend and backend systems.',
    }
  });

  // 2. Seed Skills
  const skillsData = [
    { name: 'React', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'System Design', category: 'Architecture' }
  ];

  for (const s of skillsData) {
    await prisma.skill.upsert({
      where: { name: s.name },
      update: {},
      create: s
    });
  }

  // 3. Create Demo User
  const hashedPassword = await bcrypt.hash('demo123', 10);
  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@careertwin.ai' },
    update: { status: 'ACTIVE' },
    create: {
      email: 'demo@careertwin.ai',
      passwordHash: hashedPassword,
      status: 'ACTIVE'
    }
  });

  // 4. Create Gamification Profile
  await prisma.userGamification.upsert({
    where: { userId: demoUser.id },
    update: { totalXp: 4500, currentLevel: 10, currentStreak: 7 },
    create: {
      userId: demoUser.id,
      totalXp: 4500,
      currentLevel: 10,
      currentStreak: 7
    }
  });

  // 5. Create a Roadmap for Demo User
  const existingRoadmap = await prisma.roadmap.findFirst({
    where: { userId: demoUser.id }
  });

  if (!existingRoadmap) {
    const roadmap = await prisma.roadmap.create({
      data: {
        userId: demoUser.id,
        targetRoleId: role.id,
        title: 'Full-Stack Engineer Roadmap',
        status: 'ACTIVE'
      }
    });

    const milestone = await prisma.milestone.create({
      data: {
        roadmapId: roadmap.id,
        title: 'Advanced React Patterns',
        description: 'Master the most complex patterns in the React ecosystem.',
        sequence: 1,
        progress: 50
      }
    });

    const weekPlan = await prisma.weekPlan.create({
      data: {
        milestoneId: milestone.id,
        weekNumber: 1,
        title: 'Week 1'
      }
    });

    await prisma.dayTask.createMany({
      data: [
        { weekPlanId: weekPlan.id, title: 'Learn React Hooks Deep Dive', description: 'Deep dive into hooks', estimatedMinutes: 60, completed: true, dayNumber: 1, xpReward: 50 },
        { weekPlanId: weekPlan.id, title: 'Build Custom Zustand Store', description: 'State management', estimatedMinutes: 120, completed: false, dayNumber: 2, xpReward: 100 }
      ]
    });
  }

  // 6. Seed Analytics
  await prisma.userBehavior.upsert({
    where: { userId: demoUser.id },
    update: {},
    create: {
      userId: demoUser.id,
      learningMinutes: 1450,
      averageSessionDuration: 45,
      preferredResourceType: 'VIDEO',
      streakBreaks: 1
    }
  });

  console.log('DB Seeding Completed Successfully.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
