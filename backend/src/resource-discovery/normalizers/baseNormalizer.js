/**
 * Common schema for normalizing a discovered resource into a DTO
 */
export const normalizeResource = (data) => {
  if (!data.title || !data.provider || !data.url || !data.type) {
    throw new Error(`Malformed resource: Missing required fields. Received: ${JSON.stringify(data)}`);
  }

  // Enforce types
  const validTypes = ['BLOG', 'YOUTUBE_VIDEO', 'COURSE', 'CERTIFICATION', 'DOCUMENTATION', 'PRACTICE_PLATFORM'];
  if (!validTypes.includes(data.type)) {
    throw new Error(`Invalid type: ${data.type}`);
  }

  const validDifficulties = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'];
  let difficulty = data.difficulty || 'BEGINNER';
  if (!validDifficulties.includes(difficulty)) {
    difficulty = 'BEGINNER';
  }

  return {
    title: data.title,
    provider: data.provider,
    url: data.url,
    type: data.type,
    difficulty,
    rating: data.rating || null,
    views: data.views || null,
    isFree: data.isFree !== undefined ? data.isFree : true,
    sourceVerified: data.sourceVerified || false,
  };
};
