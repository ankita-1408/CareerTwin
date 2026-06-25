# Live Task Completion Validation

## Verification
- **Action**: Clicking the "Complete" circle on a task in the Daily view.
- **Optimistic UI**: The task circle immediately turns into a green checkmark, and the text gets a strike-through.
- **API Call**: `PATCH /api/v1/roadmaps/tasks/{taskId}/complete` is fired.
- **State Sync**: The response successfully returns 200 OK. `Roadmap.tsx` immediately refetches `roadmapService.getRoadmap()` to guarantee identical state with the backend, pushing the global completion percentage up.
- **Gamification/Dashboard Sync**: Because the `/complete` endpoint adds XP to the user on the backend, navigating to the Dashboard or Gamification pages subsequently fetches the updated global state (XP, streaks, next level bounds).

**Result**: Task completion works flawlessly end-to-end.
