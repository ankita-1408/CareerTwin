# Scoring Engine Design Report

**Objective:** Standardize the evaluation of discovered resources using a weighted mathematical formula.

## Algorithmic Weights
The `scoringEngine.js` evaluates every resource based on the following constants:
- **Relevance (45%):** Contextually driven or defaulted to 1.0 if strictly mapped to a missing skill.
- **Official Source (20%):** Boolean check; awards 0.20 if `sourceVerified === true`.
- **Popularity (10%):** Logarithmic scale normalized over 10M views (`Math.log10(views)/7`).
- **Engagement (10%):** Linear normalization based on a 5-star rating system (`rating / 5`).
- **Economics (10%):** Boolean check; awards 0.10 if `isFree === true`.
- **Freshness (5%):** Contextually injected linear decay (dropping to 0 after 5 years).

**Verdict:** The engine computes a deterministic float between `0.0` and `1.0` (e.g. `0.8540`) ensuring mathematically fair comparisons across disparate learning platforms.
