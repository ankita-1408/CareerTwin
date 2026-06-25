import { calculateScore } from './scoringEngine.js';

/**
 * Ranks an array of resources, grouping them by their ResourceType.
 * 
 * Target Categories:
 * - officialDocumentation (DOCUMENTATION)
 * - youtubeVideos (YOUTUBE_VIDEO)
 * - blogs (BLOG)
 * - practicePlatforms (PRACTICE_PLATFORM)
 * - certifications (CERTIFICATION)
 * - courses (COURSE)
 */
export const rankAndGroupResources = (resources, context = {}) => {
  const grouped = {
    officialDocumentation: [],
    youtubeVideos: [],
    blogs: [],
    practicePlatforms: [],
    certifications: [],
    courses: []
  };

  // Map Prisma ResourceType to output categories
  const typeMapping = {
    'DOCUMENTATION': 'officialDocumentation',
    'YOUTUBE_VIDEO': 'youtubeVideos',
    'BLOG': 'blogs',
    'PRACTICE_PLATFORM': 'practicePlatforms',
    'CERTIFICATION': 'certifications',
    'COURSE': 'courses'
  };

  // 1. Score and map
  const scoredResources = resources.map(res => {
    const score = calculateScore(res, context);
    return { ...res, _score: score };
  });

  // 2. Sort all descending by score
  scoredResources.sort((a, b) => b._score - a._score);

  // 3. Group into categories
  for (const res of scoredResources) {
    const groupKey = typeMapping[res.type];
    if (groupKey && grouped[groupKey]) {
      grouped[groupKey].push(res);
    }
  }

  return grouped;
};
