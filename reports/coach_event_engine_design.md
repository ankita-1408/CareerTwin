# Coach Event Engine Design Report

**Objective:** Map distinct user behaviors to actionable system events.

## Implemented Event Types
- **INACTIVE_USER:** High severity. No logins detected.
- **LOW_COMPLETION_RATE:** High severity. Task completion drops below 40%.
- **HIGH_PERFORMER:** Low severity. Task completion exceeds 90%.
- **STALLED_ROADMAP:** High severity. 7 days without milestone progress.
- **RESOURCE_MISMATCH:** Medium severity. Consistent skipping of specific resource formats.
- **FAST_LEARNER:** Low severity. Finishing tasks ahead of schedule.
- **STREAK_BREAK:** Medium severity. Chain broken.
- **ASSESSMENT_FAILURE:** High severity. Failing critical checkpoints.

## Engine Mechanics
- Events are appended immutably via `coachEventService.js`.
- They carry severity flags allowing the Dashboard to filter noise and only surface `HIGH/CRITICAL` risk alerts.

**Verdict:** The Event Engine successfully categorizes raw analytics into semantic triggers.
