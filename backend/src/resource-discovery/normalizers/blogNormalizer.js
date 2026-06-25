import { normalizeResource } from './baseNormalizer.js';

export const blogNormalizer = (rawItem) => {
  return normalizeResource({
    title: rawItem.title,
    provider: rawItem.provider,
    url: rawItem.url,
    type: 'BLOG',
    difficulty: rawItem.difficulty || 'INTERMEDIATE',
    isFree: true,
    sourceVerified: false // Blogs are external community resources
  });
};
