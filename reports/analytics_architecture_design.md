# Analytics Architecture Design

**Objective:** Implement a robust Analytics Platform to monitor user behavior, resource effectiveness, and roadmap performance, setting the stage for adaptive AI coaching.

## Architecture Components

1. **Database Schema (Prisma)**
   - `UserAnalytics`: Tracks overall user engagement (tasks completed, learning minutes, average completion rate).
   - `ResourceAnalytics`: Monitors resource interactions (views, clicks, completions) to calculate an `effectivenessScore`.
   - `RoadmapAnalytics`: Evaluates roadmap performance (completion rates, milestone progression).

2. **Analytics Orchestrator (`analyticsService.js`)**
   - Central hub for telemetry processing.
   - Routes incoming events (e.g., `TASK_COMPLETED`, `RESOURCE_VIEWED`) to their respective specialized services.
   - Computes the aggregate Dashboard payload matching the defined UI contract.

3. **Specialized Services**
   - `userAnalyticsService.js`
   - `resourceAnalyticsService.js`
   - `roadmapAnalyticsService.js`
   - These services ensure relational integrity via `ensureAnalyticsExists` auto-provisioning blocks.

**Verdict:** The system decouples event generation (telemetry) from event persistence, ensuring core transactional flows (like task completion) aren't bogged down by complex analytic aggregations.
