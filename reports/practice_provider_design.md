# Practice Provider Design Report

**Objective:** Map skills dynamically to standard competitive programming and data science platforms.

## Provider Details
- **Supported:** LeetCode, HackerRank, Kaggle, DataCamp.
- **Mapping:** Injects the query string directly into standard search URL parameters.
- **Data Validation:** Output strictly coerced to `PRACTICE_PLATFORM` via the normalizer.

**Verdict:** Creates reliable routing for users seeking hands-on syntax and algorithmic practice.
