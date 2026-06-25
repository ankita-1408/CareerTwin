# Roadmap Architecture Design Report

**Objective:** Transform CareerTwin into a structured career execution platform by establishing a hierarchical learning framework.

## Data Model Hierarchy
The `schema.prisma` was successfully upgraded with the following structured models:
1. **Roadmap:** The root entity, binding a User to a specific Target Role. Includes dynamic duration and progress metrics.
2. **Milestone:** Distinct chapters of the Roadmap. Each Milestone maps 1:1 with a missing skill identified by the Skill Gap Engine. Priority dictates sequence.
3. **WeekPlan:** A granular subset of a Milestone, ensuring that large topics are broken into manageable 7-day increments.
4. **DayTask:** The fundamental executable unit. Contains strict attributes like `estimatedMinutes`, `xpReward`, and `completed`.
5. **DayTaskResource:** A specialized join table binding a daily task to specific learning materials (e.g. YouTube Video, Official Docs) pulled from the Recommendation Engine.

**Verdict:** The new schema strictly enforces structured execution while remaining modular enough to support adaptive rescheduling in the future.
