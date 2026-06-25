# Phase 16.5 Authentication MVP Hotfix

## Issue Addressed
Newly registered users in the MVP Demo could not log in because their accounts defaulted to a `PENDING_VERIFICATION` status, preventing them from accessing the application without an external email verification workflow that is not built for the frontend demo.

## Solution Implemented: Option A (Auto-Verify for Demo)
To maintain an unbroken end-to-end demo flow while preserving production-grade security, the `register` handler in the `AuthController` was updated to auto-verify users in non-production environments.

### Backend Changes
* **`authController.js`**: Hooked into the existing `env.NODE_ENV !== 'production'` block inside `register` to automatically invoke `authService.verifyEmail(verificationToken)`.
* This updates the new user's status to `ACTIVE` directly at signup.

### Frontend Changes
* **`Register.tsx`**: Updated the redirect to `navigate('/login?registered=true')`.
* **`Login.tsx`**: Added URL parameter inspection. If the user successfully logs in and `?registered=true` is present, they are seamlessly routed to `/onboarding` instead of `/dashboard`.

## Verification 
A Playwright browser automation script was executed and proved:
1. Registration succeeds and sets status to `ACTIVE`.
2. Login accepts the newly created credentials without throwing a `PENDING_VERIFICATION` error.
3. The UI correctly observes the `registered=true` flag and redirects the user into the Onboarding workflow.
4. Onboarding completes successfully and routes to the Dashboard.

**Result:** The MVP flow "Register → Login → Onboarding → Dashboard" is entirely operational without manual email checks.
