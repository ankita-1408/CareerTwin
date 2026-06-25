import { normalizeResource } from './baseNormalizer.js';

export const practicePlatformNormalizer = (rawItem) => {
  return normalizeResource({
    title: rawItem.title,
    provider: rawItem.provider,
    url: rawItem.url,
    type: 'PRACTICE_PLATFORM',
    difficulty: rawItem.difficulty || 'INTERMEDIATE',
    isFree: rawItem.isFree !== undefined ? rawItem.isFree : true,
    sourceVerified: true // Practice platforms like LeetCode are verifiable by host
  });
};
