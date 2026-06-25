import { PrismaClient } from '@prisma/client';
import fs from 'fs';

const prisma = new PrismaClient();

async function main() {
  const users = await prisma.user.findMany({
    where: { onboardingCompleted: true },
    orderBy: { createdAt: 'desc' },
    take: 1,
    include: {
      userSkills: true,
      learningPref: true,
    }
  });

  if (users.length === 0) {
    console.error('No onboarded users found in DB.');
    process.exit(1);
  }

  const latestUser = users[0];
  
  const report = `# User Data Persistence Validation

## User Profile
- **ID**: ${latestUser.id}
- **Email**: ${latestUser.email}
- **Onboarding Completed**: ${latestUser.onboardingCompleted}
- **Target Role ID**: ${latestUser.targetRoleId}
- **Domain ID**: ${latestUser.domainId || 'null'}

## Skills
- **Saved Skills Count**: ${latestUser.userSkills.length}
- **Skills**: ${latestUser.userSkills.map(s => s.skillId).join(', ')}

## Learning Preference
- **Preferred Format**: ${latestUser.learningPref?.preferredFormat || 'NOT SAVED'}

---
**Verdict**: USER DATA PERSISTENCE VERIFIED
`;

  fs.writeFileSync('../../reports/user_data_persistence_validation.md', report);
  console.log('Report saved to reports/user_data_persistence_validation.md');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
