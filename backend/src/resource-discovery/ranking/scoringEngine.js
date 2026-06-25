/**
 * Core Scoring Engine for Resources
 * 
 * Formula:
 * (relevance × 0.45) + (officialSource × 0.20) + (popularity × 0.10) + 
 * (engagement × 0.10) + (freeResource × 0.10) + (freshness × 0.05)
 */

export const calculateScore = (resource, context = {}) => {
  // 1. Relevance (0.0 to 1.0)
  // Can be injected via context if we do advanced vector matching, default 1.0 for hard-mapped skills
  const relevance = context.relevanceScore !== undefined ? context.relevanceScore : 1.0;

  // 2. Official Source (0.0 or 1.0)
  const officialSource = resource.sourceVerified ? 1.0 : 0.0;

  // 3. Popularity (0.0 to 1.0)
  // Normalized via Log10 assuming 10M views is max score 1.0
  let popularity = 0.5; // Default if unknown
  if (resource.views !== null && resource.views !== undefined) {
    popularity = Math.min(1.0, Math.log10(resource.views > 0 ? resource.views : 1) / 7.0);
  }

  // 4. Engagement (0.0 to 1.0)
  // Normalized assuming rating is out of 5
  let engagement = 0.5; // Default neutral if unknown
  if (resource.rating !== null && resource.rating !== undefined) {
    engagement = Math.min(1.0, resource.rating / 5.0);
  }

  // 5. Free Resource (0.0 or 1.0)
  const freeResource = resource.isFree ? 1.0 : 0.0;

  // 6. Freshness (0.0 to 1.0)
  // Simplistic freshness based on DB insertion date or explicitly passed in context
  let freshness = 1.0;
  if (context.daysOld) {
    // Linear decay, drops to 0 after 5 years (1825 days)
    freshness = Math.max(0.0, 1.0 - (context.daysOld / 1825.0));
  }

  // Final Calculation
  const score = 
    (relevance * 0.45) +
    (officialSource * 0.20) +
    (popularity * 0.10) +
    (engagement * 0.10) +
    (freeResource * 0.10) +
    (freshness * 0.05);

  return parseFloat(score.toFixed(4));
};
