# Normalization Layer Design Report

**Objective:** Guarantee that all data ingested from external providers (YouTube, Blogs, Docs, etc.) strictly adheres to the CareerTwin internal Prisma `Resource` schema.

## Common DTO Contract
All provider functions must pipe their raw payloads through the `baseNormalizer.js` which enforces the following standard schema:

```json
{
  "title": "String",
  "provider": "String",
  "url": "String",
  "type": "Enum(ResourceType)",
  "difficulty": "Enum(DifficultyLevel)",
  "rating": "Float | null",
  "views": "Int | null",
  "isFree": "Boolean",
  "sourceVerified": "Boolean"
}
```

## Normalization Validation Rules
1. **Missing Required Fields:** If `title`, `provider`, `url`, or `type` are missing, the normalizer throws an Error blocking the ingestion.
2. **Invalid Type Constraints:** Type must strictly match one of the defined `ResourceType` values.
3. **Invalid Difficulty Constraints:** Defaults to `BEGINNER` if null or invalid.
4. **Source Verification Defaults:** Official Documentation, Certifications, and Practice Platforms default to `true`. Community resources like YouTube or Blogs default to `false`.

**Verdict:** The normalization layer is successfully architected and implemented across all 6 provider channels, ensuring maximum data integrity for the discovery engine.
