import { normalizeResource } from './baseNormalizer.js';

export const documentationNormalizer = (rawItem) => {
  return normalizeResource({
    title: rawItem.title,
    provider: rawItem.provider,
    url: rawItem.url,
    type: 'DOCUMENTATION',
    difficulty: rawItem.difficulty || 'INTERMEDIATE',
    isFree: true,
    sourceVerified: true // Official docs are whitelist verified
  });
};
