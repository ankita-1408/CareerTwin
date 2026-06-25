# Ranking Engine Design Report

**Objective:** Prevent flat-list recommendation fatigue by categorizing resources dynamically while respecting scoring hierarchy.

## Categorization Strategy
The `rankingEngine.js` module:
1. Receives an array of candidate resources.
2. Applies the `scoringEngine` float score to every item.
3. Sorts the entire array descending (`b._score - a._score`).
4. Iterates and maps the sorted items into the six predefined structural groups:
   - `officialDocumentation`
   - `youtubeVideos`
   - `blogs`
   - `practicePlatforms`
   - `certifications`
   - `courses`

**Verdict:** By breaking the flat list into categories, the ranking engine supports multi-modal learning pathways (e.g., users can pick to read docs, then watch a video, then practice).
