import { normalizeResource } from './baseNormalizer.js';

export const courseNormalizer = (rawItem) => {
  return normalizeResource({
    title: rawItem.title,
    provider: rawItem.provider,
    url: rawItem.url,
    type: 'COURSE',
    difficulty: rawItem.difficulty || 'BEGINNER',
    isFree: rawItem.isFree !== undefined ? rawItem.isFree : false,
    sourceVerified: false // Needs user verification depending on platform
  });
};
