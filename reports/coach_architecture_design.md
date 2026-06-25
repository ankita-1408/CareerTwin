# AI Coach Architecture Design Report

**Objective:** Build an autonomous layer capable of analyzing user data to optimize career roadmaps dynamically.

## Core Components
1. **Database Persistence:**
   - `CoachEvent`: Immutable ledger of detected behaviors.
   - `CoachInsight`: User-facing messaging regarding performance.
   - `RoadmapAdjustment`: Historical tracking of how the AI altered the user's roadmap.

2. **Analysis Cycle (`coachEngine.js`):**
   - Coordinates state evaluation. Triggered via scheduled background jobs rather than synchronous HTTP requests to ensure high performance.
   - Delegates state adjustments to internal processors (Event Service, Insight Service, Optimization Service).

3. **Dashboard Orchestration (`coachController.js`):**
   - Merges the calculated `CoachScore` with unread `Insights` and active `RiskFlags` into a clean REST endpoint.

**Verdict:** The decoupled architecture guarantees that coach analysis does not block active learning progression.
