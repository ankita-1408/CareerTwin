# Resource Discovery Architecture Report

**Objective:** Combine normalization, modular providers, deduplication, and persistence into a single robust ingestion engine.

## Architecture Pipeline
1. **Providers Invocation:** The Discovery Service calls individual provider interfaces (`searchYouTube`, `searchBlogs`, etc.).
2. **Normalization:** Inside the providers, raw data is passed through `baseNormalizer.js`. Malformed items error out and are dropped.
3. **Deduplication:** The Service iterates over normalized records and calls `resourceRepository.findByUrl()`. If the URL exists, the record is skipped, preventing DB bloat and Unique Constraint errors.
4. **Persistence:** Valid, unique records are inserted into PostgreSQL and securely mapped to their associated `skillId`.

**Verdict:** The discovery layer acts as a scalable pipeline, capable of handling varying speeds and API structures, standardizing everything natively for CareerTwin's core.
