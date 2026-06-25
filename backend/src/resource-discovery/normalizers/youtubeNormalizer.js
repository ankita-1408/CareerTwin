import { normalizeResource } from './baseNormalizer.js';

export const youtubeNormalizer = (rawItem) => {
  return normalizeResource({
    title: rawItem.title,
    provider: 'YouTube',
    url: rawItem.url,
    type: 'YOUTUBE_VIDEO',
    difficulty: rawItem.difficulty || 'BEGINNER',
    views: rawItem.views ? parseInt(rawItem.views, 10) : null,
    isFree: true,
    sourceVerified: false // YouTube videos require user verification for validity
  });
};
