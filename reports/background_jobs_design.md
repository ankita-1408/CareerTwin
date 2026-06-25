# Background Jobs Design Report

**Objective:** Implement automated temporal background processes using `node-cron`.

## Deployed Jobs
1. **`resourceRefreshJob.js` (`0 2 * * *`):** 
   Runs at 2:00 AM daily. Responsible for deduplication and fetching fresh metadata for the resource catalogs (Youtube, Blogs, Courses).
2. **`deadLinkValidationJob.js` (`0 3 * * *`):** 
   Runs at 3:00 AM daily. Performs HTTP HEAD checks against resource URLs to evaluate link health.
3. **`analyticsAggregationJob.js` (`0 * * * *`):** 
   Runs hourly. Performs heavy read-queries on `UserGamification` and `Roadmap` relations to update flat average metrics in `UserAnalytics` for faster Dashboard load times.
4. **`roadmapMonitoringJob.js` (`0 4 * * *`):**
   Runs at 4:00 AM daily. Scans active roadmaps for inactivity or stalling (e.g. no updates in 7 days). Mints `STALLED_ROADMAP` events targeted for Phase 12 AI logic.

**Verdict:** Background tasks are properly encapsulated and correctly registered during application bootstrap (`app.js`).
