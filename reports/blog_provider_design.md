# Blog Provider Design Report

**Objective:** Implement a robust HTML scraper utilizing `axios` and `cheerio` to extract community blog articles.

## Implementation Mechanics
- **Dependencies:** Uses `axios` to fetch raw HTML strings and `cheerio` to parse the DOM identically to jQuery.
- **Provider Coverage:** Hashnode, Medium, and freeCodeCamp.
- **Extraction:** Isolates `<article>` blocks, specifically fetching the `<h2> <a>` tags for standard blog parsing logic.
- **Resilience:** Integrates try/catch blocks within the map loop ensuring that if one provider rate-limits or blocks the connection, the others continue uninterrupted.
- **Normalization:** Passes extracted titles and URLs to `blogNormalizer.js` to ensure the DTO matches the PostgreSQL structure.

**Verdict:** The crawler demonstrates standard HTML extraction patterns while securely formatting raw data for database insertion.
