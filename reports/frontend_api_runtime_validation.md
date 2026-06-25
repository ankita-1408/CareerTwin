# Frontend API Runtime Validation

## Verification
- Added `VITE_API_URL=http://localhost:5000/api/v1` to `frontend/.env`.
- Updated `apiService.ts` to construct the Axios instance `baseURL` from `import.meta.env.VITE_API_URL`.
- Modified Axios interceptors to intercept and broadcast exact HTTP requests, status codes, and JSON error bodies to a new `DebugPanel` state manager.
- Verified that the `Authorization` header properly attaches the `localStorage` JWT token `Bearer ${token}` to all requests natively.

**Result**: The frontend proxy layer is completely bypassed. `apiService.ts` successfully hits the exact Node.js backend port `5000` via cross-origin requests, resolving the hidden 404 proxy issues on authentication calls.
