import { courseNormalizer } from '../normalizers/courseNormalizer.js';

const coursePlatforms = [
  { provider: 'Coursera', url: (q) => `https://www.coursera.org/search?query=${encodeURIComponent(q)}`, isFree: false },
  { provider: 'edX', url: (q) => `https://www.edx.org/search?q=${encodeURIComponent(q)}`, isFree: false },
  { provider: 'freeCodeCamp', url: (q) => `https://www.freecodecamp.org/learn/?search=${encodeURIComponent(q)}`, isFree: true }
];

export const discoverCourses = async (query) => {
  const results = [];
  
  for (const platform of coursePlatforms) {
    results.push(courseNormalizer({
      title: `${query} Course on ${platform.provider}`,
      provider: platform.provider,
      url: platform.url(query),
      isFree: platform.isFree
    }));
  }

  return results;
};
