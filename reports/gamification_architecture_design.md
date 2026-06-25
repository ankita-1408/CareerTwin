# Gamification Architecture Design Report

**Objective:** Transform CareerTwin into a habit-forming platform by integrating a progressive Gamification System directly into the execution flow.

## Architectural Flow
1. **Trigger Hook:** Gamification is strictly hooked into the core progression mechanic: `PATCH /roadmaps/tasks/:taskId/complete`.
2. **Orchestration Layer:** `gamificationService.js` intercepts the completion signal, calculating XP, interpreting streaks, scaling levels, and evaluating badges synchronously.
3. **Persisted Models:**
   - `UserGamification`: Maintains the user's running totals (XP, Level, current/longest streaks).
   - `Badge` & `UserBadge`: Static dictionary of available achievements and the many-to-many join tracking unlock timestamps.
4. **Dashboard Output:** Aggregates DB metrics into a flat, UI-ready payload containing level status, visual badges, and high-level progress counters.

**Verdict:** The system operates securely with absolute referential integrity linked directly to user action. No orphaned XP is permitted.
