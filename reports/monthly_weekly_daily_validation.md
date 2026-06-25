# Monthly, Weekly, and Daily Planning Validation

## Objective
Convert the single, flat roadmap timeline into three distinct chronological views: Monthly, Weekly, and Daily.

## Components Created
- **`PlanningTabs.tsx`**: A toggle bar enabling swift switching between `MONTHLY`, `WEEKLY`, and `DAILY`.
- **`MonthlyPlanView.tsx`**: Aggregates the `milestone.weeks` array into 4-week Month blocks. Calculates overall task completion progress for that month block.
- **`WeeklyPlanView.tsx`**: Lists out individual weeks, their core focus, progress percentages, and attaches a mock Weekly Assessment.
- **`DailyPlanView.tsx`**: Replaces the old timeline. Shows specific tasks, XP rewards, time estimates, and dynamically mapped resource attachments (Documentation, YouTube, Practice).

## Integration
`Roadmap.tsx` was completely overhauled to maintain `activeTab` state and selectively render the correct View component, passing down the live `roadmap` payload and the `handleCompleteTask` hook.

## Results
The roadmap is now significantly easier to navigate, directly aligning with the user expectation of a tiered learning curriculum. Tasks can be checked off directly from the `DailyPlanView`.
