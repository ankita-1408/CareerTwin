# Resource Monitoring Design Report

**Objective:** Maintain a healthy, up-to-date repository of learning materials while protecting against internet decay (link rot).

## Dead Link Validation Protocol
- **Validation Engine:** `deadLinkValidationJob.js` sweeps through the database resource URLs, utilizing Axios to transmit low-overhead `HEAD` requests with a tight 5000ms timeout threshold.
- **Fail-Safe Mechanism:** As explicitly mandated, resources are **never automatically deleted**. If an endpoint responds with a 404, 500, or times out, the script flags the failure via logs (and eventually a database state field). 
- **Effectiveness Scoring:** Resources are scored in `resourceAnalyticsService.js` on a strict ratio of `Completions / Views * 100`. This allows the Recommendation Engine to organically downgrade ineffective materials.

**Verdict:** Resources are tracked, validated, and ranked intelligently, securing the catalog for production usage.
