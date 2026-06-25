# Course Provider Design Report

**Objective:** Standardize the discovery of structured learning paths across major MOOCs.

## Provider Details
- **Sources:** Coursera, edX, freeCodeCamp.
- **Mapping:** Injects the query string directly into standard search URL parameters.
- **Economics:** Passes correct `isFree` parameters based on provider (freeCodeCamp defaults to `true`).

**Verdict:** Creates reliable routing for users seeking comprehensive structured learning paths.
