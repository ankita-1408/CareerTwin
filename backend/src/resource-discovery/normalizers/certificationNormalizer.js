import { normalizeResource } from './baseNormalizer.js';

export const certificationNormalizer = (rawItem) => {
  return normalizeResource({
    title: rawItem.title,
    provider: rawItem.provider,
    url: rawItem.url,
    type: 'CERTIFICATION',
    difficulty: rawItem.difficulty || 'ADVANCED',
    isFree: rawItem.isFree !== undefined ? rawItem.isFree : false, // Most certs cost money
    sourceVerified: true // Only official cert catalogs are used
  });
};
