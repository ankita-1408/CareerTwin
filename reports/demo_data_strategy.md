# Demo Data Strategy

## The Dual-Fallback Strategy
For presentation and live testing, CareerTwin utilizes a dual-state approach:

### 1. Seeded Demo Data (Presentation Mode)
For showcase events or quick validations, a pre-populated "Demo User" contains historical activity.
- **Seeding Script**: `backend/src/scripts/seedDemoData.js`.
- **Pre-populated Elements**:
  - `Domain`, `Role`, `Skill` catalog entries.
  - Active Roadmap with generated Milestones, Weeks, and Tasks.
  - Analytics and Gamification profiles with 4500 XP, Level 10, and a 7-day streak.
  - AI prediction history and badges.

### 2. Zero-State "Day 1" Fallbacks (Real User Mode)
When a real user registers, they start with no activity. The frontend handles this seamlessly:
- **Dashboard**: ML prediction cards display an italicized "Prediction will improve after you complete more tasks." instead of crashing.
- **Roadmaps**: An empty state card advises "You haven't generated a roadmap yet." and provides a quick link to the Onboarding generator.
- **Gamification**: Default XP, Level 1, and grayed-out initial badge milestones are rendered securely via `gamificationService`.

This strategy ensures CareerTwin functions flawlessly as both a pristine live product and an impressive, immediate demonstration platform.
