import axios from 'axios';
import { documentationNormalizer } from '../normalizers/documentationNormalizer.js';

const officialSources = {
  'Node.js': 'https://nodejs.org/docs',
  'Express.js': 'https://expressjs.com/',
  'React': 'https://react.dev/',
  'PostgreSQL': 'https://www.postgresql.org/docs/',
  'Prisma': 'https://www.prisma.io/docs/',
  'AWS': 'https://docs.aws.amazon.com/',
  'Docker': 'https://docs.docker.com/',
  'TypeScript': 'https://www.typescriptlang.org/docs/',
  'Python': 'https://docs.python.org/3/',
  'Pandas': 'https://pandas.pydata.org/docs/',
  'NumPy': 'https://numpy.org/doc/'
};

export const discoverDocumentation = async (skillName) => {
  const url = officialSources[skillName];
  if (!url) return [];

  try {
    // Validate reachability
    const response = await axios.head(url, { timeout: 5000 }).catch(e => e.response);
    if (!response || response.status >= 400) {
      return [];
    }

    const rawData = {
      title: `${skillName} Official Documentation`,
      provider: skillName,
      url: url,
      difficulty: 'INTERMEDIATE'
    };

    return [documentationNormalizer(rawData)];
  } catch (err) {
    return [];
  }
};
