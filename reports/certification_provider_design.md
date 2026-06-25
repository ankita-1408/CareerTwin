# Certification Provider Design Report

**Objective:** Serve verified certification routes based on targeted keywords.

## Provider Details
- **Sources:** AWS, Azure, Google Cloud, Databricks, Snowflake.
- **Matching Logic:** Compares the search query against a mapped array of relevant keywords (e.g., 'gcp', 'spark').
- **Integrity:** `isFree` is statically mapped to `false` and `sourceVerified` is locked to `true`.

**Verdict:** Creates a fast, reliable, in-memory discovery route for high-value enterprise certifications.
