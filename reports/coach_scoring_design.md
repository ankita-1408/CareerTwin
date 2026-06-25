# Coach Scoring Design Report

**Objective:** Distill complex multi-dimensional analytics into a single actionable health metric (0-100).

## Scoring Algorithm (`coachScoreEngine.js`)
- **Base Score:** The user starts at `50` (Neutral).
- **Completion Rate Factor:** Scales dynamically from the `UserAnalytics` average rate. A drop below 50% pulls the score down, while high completion pushes it up.
- **Consistency Bonus:** Adds 1 point per day of active `currentStreak` (max +15).
- **Assessment Bonus:** Rewards taking challenging assessments (max +10).
- **Roadmap Progress:** Weights the raw progression percentage globally across all active roadmaps (max +10).
- **Clamping:** The final output is bounded `Math.max(0, Math.min(100, Math.round(score)))`.

## Status Bands
- **90-100:** Excellent
- **70-89:** Good
- **50-69:** At Risk
- **0-49:** Critical

**Verdict:** The Scoring Engine provides a highly accurate pulse of the learner's true velocity.
