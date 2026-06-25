import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const roles = await prisma.role.findMany({
    include: { roleSkills: true }
  });

  const emptyRoles = roles.filter(r => r.roleSkills.length === 0);
  console.log('Total roles:', roles.length);
  console.log('Roles with 0 skills:', emptyRoles.length);
  emptyRoles.forEach(r => console.log('- ', r.name));
}

main().catch(console.error).finally(() => prisma.$disconnect());
