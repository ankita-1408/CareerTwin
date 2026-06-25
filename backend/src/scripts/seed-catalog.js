import { PrismaClient } from '@prisma/client';
import logger from '../utils/logger.js';

const prisma = new PrismaClient();

async function main() {
  logger.info('Starting Expanded Career Catalog Seed...');

  // 1. Domains
  const domainsData = [
    { name: 'Software Development', description: 'Building software systems.' },
    { name: 'Data & AI', description: 'Working with data and machine learning.' },
    { name: 'Cloud & Infrastructure', description: 'Managing cloud systems and networks.' },
    { name: 'Finance', description: 'Financial planning and analysis.' },
    { name: 'HR', description: 'Human resources and talent acquisition.' }
  ];

  const domainMap = {};
  for (const d of domainsData) {
    const domain = await prisma.domain.upsert({
      where: { name: d.name },
      update: { description: d.description },
      create: d,
    });
    domainMap[d.name] = domain.id;
  }

  // 2. Roles
  const rolesData = [
    { name: 'Frontend Developer', domainName: 'Software Development' },
    { name: 'Backend Developer', domainName: 'Software Development' },
    { name: 'Full Stack Developer', domainName: 'Software Development' },
    { name: 'Data Analyst', domainName: 'Data & AI' },
    { name: 'Data Scientist', domainName: 'Data & AI' },
    { name: 'Machine Learning Engineer', domainName: 'Data & AI' },
    { name: 'AWS Cloud Engineer', domainName: 'Cloud & Infrastructure' },
    { name: 'Cloud Architect', domainName: 'Cloud & Infrastructure' },
    { name: 'Financial Analyst', domainName: 'Finance' },
    { name: 'HR Executive', domainName: 'HR' },
    { name: 'Talent Acquisition Specialist', domainName: 'HR' }
  ];

  const roleMap = {};
  for (const r of rolesData) {
    const role = await prisma.role.upsert({
      where: { name: r.name },
      update: { domainId: domainMap[r.domainName] },
      create: { name: r.name, domainId: domainMap[r.domainName] },
    });
    roleMap[r.name] = role.id;
  }

  // 3. Skills
  const skillsData = [
    { name: 'HTML', category: 'Programming Language', description: 'Markup language for web.' },
    { name: 'CSS', category: 'Programming Language', description: 'Style sheet language.' },
    { name: 'JavaScript', category: 'Programming Language', description: 'Core web programming language.' },
    { name: 'React', category: 'Frontend Framework', description: 'UI library by Facebook.' },
    { name: 'Git', category: 'DevOps', description: 'Version control system.' },
    { name: 'Node.js', category: 'Backend Runtime', description: 'JS runtime built on V8.' },
    { name: 'Express.js', category: 'Backend Framework', description: 'Web framework for Node.js.' },
    { name: 'SQL', category: 'Database', description: 'Structured Query Language.' },
    { name: 'REST APIs', category: 'Backend Framework', description: 'API architectural style.' },
    { name: 'Docker', category: 'DevOps', description: 'Containerization platform.' },
    { name: 'Excel', category: 'Data Tool', description: 'Spreadsheet software.' },
    { name: 'Power BI', category: 'Data Tool', description: 'Business analytics service.' },
    { name: 'Python', category: 'Programming Language', description: 'General-purpose programming language.' },
    { name: 'Machine Learning', category: 'Data Science', description: 'Algorithms and statistical models.' },
    { name: 'Statistics', category: 'Mathematics', description: 'Data collection and analysis.' },
    { name: 'Pandas', category: 'Data Science Library', description: 'Data manipulation and analysis.' },
    { name: 'NumPy', category: 'Data Science Library', description: 'Scientific computing in Python.' },
    { name: 'AWS', category: 'Cloud Platform', description: 'Amazon Web Services.' },
    { name: 'Linux', category: 'Operating System', description: 'Open-source OS.' },
    { name: 'Networking', category: 'Infrastructure', description: 'Computer networks.' },
    { name: 'Terraform', category: 'DevOps', description: 'Infrastructure as Code.' },
    { name: 'Finance Principles', category: 'Finance', description: 'Financial modeling.' },
    { name: 'Accounting', category: 'Finance', description: 'Financial reporting.' },
    { name: 'Communication', category: 'Soft Skill', description: 'Effective verbal/written communication.' },
    { name: 'Interviewing', category: 'HR', description: 'Talent evaluation.' }
  ];

  const skillMap = {};
  for (const s of skillsData) {
    const skill = await prisma.skill.upsert({
      where: { name: s.name },
      update: { category: s.category, description: s.description },
      create: s,
    });
    skillMap[s.name] = skill.id;
  }

  // 4. RoleSkills Mapping
  const roleSkillsData = [
    // Frontend Developer
    { roleName: 'Frontend Developer', skillName: 'HTML', priority: 'HIGH' },
    { roleName: 'Frontend Developer', skillName: 'CSS', priority: 'HIGH' },
    { roleName: 'Frontend Developer', skillName: 'JavaScript', priority: 'HIGH' },
    { roleName: 'Frontend Developer', skillName: 'React', priority: 'HIGH' },
    { roleName: 'Frontend Developer', skillName: 'Git', priority: 'MEDIUM' },
    
    // Backend Developer
    { roleName: 'Backend Developer', skillName: 'Node.js', priority: 'HIGH' },
    { roleName: 'Backend Developer', skillName: 'Express.js', priority: 'HIGH' },
    { roleName: 'Backend Developer', skillName: 'SQL', priority: 'HIGH' },
    { roleName: 'Backend Developer', skillName: 'REST APIs', priority: 'HIGH' },
    { roleName: 'Backend Developer', skillName: 'Git', priority: 'MEDIUM' },
    { roleName: 'Backend Developer', skillName: 'Docker', priority: 'MEDIUM' },

    // Data Analyst
    { roleName: 'Data Analyst', skillName: 'SQL', priority: 'HIGH' },
    { roleName: 'Data Analyst', skillName: 'Excel', priority: 'HIGH' },
    { roleName: 'Data Analyst', skillName: 'Power BI', priority: 'HIGH' },
    { roleName: 'Data Analyst', skillName: 'Python', priority: 'MEDIUM' },

    // Data Scientist
    { roleName: 'Data Scientist', skillName: 'Python', priority: 'HIGH' },
    { roleName: 'Data Scientist', skillName: 'Machine Learning', priority: 'HIGH' },
    { roleName: 'Data Scientist', skillName: 'Statistics', priority: 'HIGH' },
    { roleName: 'Data Scientist', skillName: 'Pandas', priority: 'MEDIUM' },
    { roleName: 'Data Scientist', skillName: 'NumPy', priority: 'MEDIUM' },

    // AWS Cloud Engineer
    { roleName: 'AWS Cloud Engineer', skillName: 'AWS', priority: 'HIGH' },
    { roleName: 'AWS Cloud Engineer', skillName: 'Linux', priority: 'HIGH' },
    { roleName: 'AWS Cloud Engineer', skillName: 'Networking', priority: 'HIGH' },
    { roleName: 'AWS Cloud Engineer', skillName: 'Docker', priority: 'MEDIUM' },
    { roleName: 'AWS Cloud Engineer', skillName: 'Terraform', priority: 'MEDIUM' },

    // Full Stack Developer
    { roleName: 'Full Stack Developer', skillName: 'HTML', priority: 'HIGH' },
    { roleName: 'Full Stack Developer', skillName: 'CSS', priority: 'HIGH' },
    { roleName: 'Full Stack Developer', skillName: 'JavaScript', priority: 'HIGH' },
    { roleName: 'Full Stack Developer', skillName: 'React', priority: 'HIGH' },
    { roleName: 'Full Stack Developer', skillName: 'Node.js', priority: 'HIGH' },
    { roleName: 'Full Stack Developer', skillName: 'Express.js', priority: 'MEDIUM' },
    { roleName: 'Full Stack Developer', skillName: 'SQL', priority: 'HIGH' },
    { roleName: 'Full Stack Developer', skillName: 'Git', priority: 'HIGH' },

    // Machine Learning Engineer
    { roleName: 'Machine Learning Engineer', skillName: 'Python', priority: 'HIGH' },
    { roleName: 'Machine Learning Engineer', skillName: 'Machine Learning', priority: 'HIGH' },
    { roleName: 'Machine Learning Engineer', skillName: 'Statistics', priority: 'HIGH' },
    { roleName: 'Machine Learning Engineer', skillName: 'SQL', priority: 'MEDIUM' },
    { roleName: 'Machine Learning Engineer', skillName: 'Docker', priority: 'MEDIUM' },

    // Cloud Architect
    { roleName: 'Cloud Architect', skillName: 'AWS', priority: 'HIGH' },
    { roleName: 'Cloud Architect', skillName: 'Linux', priority: 'HIGH' },
    { roleName: 'Cloud Architect', skillName: 'Networking', priority: 'HIGH' },
    { roleName: 'Cloud Architect', skillName: 'Terraform', priority: 'HIGH' },
    { roleName: 'Cloud Architect', skillName: 'Docker', priority: 'HIGH' },

    // Financial Analyst
    { roleName: 'Financial Analyst', skillName: 'Excel', priority: 'HIGH' },
    { roleName: 'Financial Analyst', skillName: 'Finance Principles', priority: 'HIGH' },
    { roleName: 'Financial Analyst', skillName: 'Accounting', priority: 'HIGH' },
    { roleName: 'Financial Analyst', skillName: 'Power BI', priority: 'MEDIUM' },

    // HR Executive
    { roleName: 'HR Executive', skillName: 'Communication', priority: 'HIGH' },
    { roleName: 'HR Executive', skillName: 'Interviewing', priority: 'MEDIUM' },
    { roleName: 'HR Executive', skillName: 'Excel', priority: 'MEDIUM' },

    // Talent Acquisition Specialist
    { roleName: 'Talent Acquisition Specialist', skillName: 'Communication', priority: 'HIGH' },
    { roleName: 'Talent Acquisition Specialist', skillName: 'Interviewing', priority: 'HIGH' }
  ];

  for (const rs of roleSkillsData) {
    if (!roleMap[rs.roleName] || !skillMap[rs.skillName]) continue;
    
    await prisma.roleSkill.upsert({
      where: {
        roleId_skillId: { roleId: roleMap[rs.roleName], skillId: skillMap[rs.skillName] }
      },
      update: { priority: rs.priority, isMandatory: true },
      create: { roleId: roleMap[rs.roleName], skillId: skillMap[rs.skillName], priority: rs.priority, isMandatory: true },
    });
  }

  logger.info('Expanded Seed Completed Successfully.');
}

main()
  .catch((e) => {
    logger.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
