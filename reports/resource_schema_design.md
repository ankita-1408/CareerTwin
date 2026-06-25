# Phase 5: Resource Schema Design Report

**Objective:** Define the complete architectural blueprint for the Phase 5 Resource Foundation before executing schema migrations. This schema enables the ingestion, discovery, and recommendation of learning resources mapped directly to the Skill Gap Engine.

## Enumerations

```prisma
enum ResourceType {
  VIDEO          // YouTube, Udemy
  ARTICLE        // Blogs, Medium
  DOCUMENTATION  // Official MDN, React Docs
  COURSE         // Coursera, edX
  CERTIFICATION  // AWS Certified
  PRACTICE       // LeetCode, HackerRank
}

enum DifficultyLevel {
  BEGINNER
  INTERMEDIATE
  ADVANCED
}

enum InteractionType {
  VIEWED
  COMPLETED
  BOOKMARKED
  DISLIKED
}
```

## Entities

### `Resource`
Represents the external learning material.
- **id**: String (UUID)
- **title**: String
- **url**: String (Unique)
- **type**: ResourceType
- **difficulty**: DifficultyLevel
- **provider**: String (e.g. 'YouTube', 'Medium', 'LeetCode')
- **estimatedDuration**: Int (Minutes)
- **createdAt**: DateTime

### `ResourceSkill`
Associates a `Resource` to a specific `Skill` bridging the gap between external content and internal catalog architecture.
- **resourceId**: String
- **skillId**: String
- **relevanceScore**: Int (1-100)
- **@@id([resourceId, skillId])**

### `UserResourceInteraction`
Tracks how a User engages with a Resource, powering the Gamification and Recommendation engines.
- **id**: String (UUID)
- **userId**: String
- **resourceId**: String
- **type**: InteractionType
- **timestamp**: DateTime
- **@@unique([userId, resourceId, type])**

## Future Provider Mapping

1. **YouTube Scraper**: 
   - `provider`: 'YouTube'
   - `type`: `VIDEO`
   - `estimatedDuration`: Parsed from video duration.
2. **Blog Scrapers**:
   - `provider`: 'Medium', 'Dev.to'
   - `type`: `ARTICLE`
   - `estimatedDuration`: Calculated via read-time estimating APIs.
3. **Documentation Portals**:
   - `provider`: 'MDN Web Docs'
   - `type`: `DOCUMENTATION`
4. **Practice Platforms**:
   - `provider`: 'LeetCode'
   - `type`: `PRACTICE`

**Verdict:** The proposed schemas cleanly abstract learning resources away from raw text links, establishing a robust tagging and analytics layer.
