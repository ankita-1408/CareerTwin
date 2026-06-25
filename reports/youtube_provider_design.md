# YouTube Provider Design Report

**Objective:** Integrate the YouTube Data API v3 to dynamically discover and validate learning videos without relying on fragile HTML scraping.

## Integration Architecture
- **Dependency:** `googleapis`
- **Authentication:** Validated `YOUTUBE_API_KEY` loaded dynamically from environment variables.
- **Search Parameters:** Queries are appended with "tutorial course" and `type: video`, enforcing `videoEmbeddable: true`.

## Data Mapping & Normalization
The `searchYouTube` function iterates over the Google payload and passes records into `youtubeNormalizer.js`.
- **Title:** `item.snippet.title`
- **URL:** Constructed via `https://youtube.com/watch?v={videoId}`
- **Type:** `YOUTUBE_VIDEO`
- **Views:** Passed as null (unless secondary video stats call is made)
- **SourceVerified:** Defaults to `false` indicating community trust.

**Verdict:** The provider effectively leverages official APIs, shielding the database from rate limits or scraping failures.
