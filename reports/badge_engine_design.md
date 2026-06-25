# Badge Engine Design Report

**Objective:** Provide visual recognition mapping to specific milestones and execution volumes.

## System Workflow
1. **Deduplication:** The engine first queries `UserBadge` to memorize already earned achievements, preventing infinite re-awarding loops.
2. **Metrics Ingestion:** Receives calculated counts corresponding to total Tasks, total Projects (Assessments), and the Live Streak.
3. **Threshold Mapping:** Loops statically defined badge identifiers (`10 Lessons`, `5 Projects`, `30 Day Streak`) against the ingested metrics.
4. **Minting:** Any crossing threshold triggers an internal `Prisma` write, associating the `Badge` UUID to the User's gamification profile.

**Verdict:** The engine runs smoothly. The static definition map is easy to expand dynamically in the future without schema restructuring.
