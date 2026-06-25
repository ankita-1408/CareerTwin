import { google } from 'googleapis';
import env from '../../config/env.js';
import { youtubeNormalizer } from '../normalizers/youtubeNormalizer.js';

const youtube = google.youtube({
  version: 'v3',
  auth: env.YOUTUBE_API_KEY || 'dummy_api_key_for_testing'
});

export const searchYouTube = async (query, maxResults = 5) => {
  try {
    const res = await youtube.search.list({
      part: 'snippet',
      q: `${query} tutorial course`,
      type: 'video',
      maxResults,
      videoEmbeddable: 'true'
    });

    if (!res.data.items) return [];

    const normalizedResults = [];
    for (const item of res.data.items) {
      // Basic views extraction usually requires a separate videos.list call,
      // but for demonstration we'll set it to null if we don't do the extra fetch.
      const videoId = item.id.videoId;
      
      const rawData = {
        title: item.snippet.title,
        url: `https://youtube.com/watch?v=${videoId}`,
        views: null, // Would require extra API call for stats
        difficulty: 'BEGINNER' // Basic inference, can be expanded
      };

      try {
        normalizedResults.push(youtubeNormalizer(rawData));
      } catch (err) {
        // Skip malformed records
      }
    }

    return normalizedResults;
  } catch (error) {
    console.error('YouTube API Error:', error.message);
    return []; // Fail gracefully for discovery flow
  }
};
