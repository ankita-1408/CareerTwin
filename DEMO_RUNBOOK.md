# CareerTwin DEMO RUNBOOK

This runbook outlines how to start CareerTwin for a demonstration and how to effectively showcase the platform using the pre-seeded Demo User versus a fresh "Day 1" User.

## Prerequisites
- Node.js (v18+)
- PostgreSQL (Running on default port 5432)
- Environment Variables configured in `backend/.env` and `frontend/.env`.

---

## 1. Starting the Application

### Backend
Open a terminal and navigate to the backend directory:
```bash
cd backend
npm install
npm run dev
```
The backend API should now be running on `http://localhost:5000`.

### Frontend
Open a second terminal and navigate to the frontend directory:
```bash
cd frontend
npm install
npm run dev
```
The frontend UI should now be available at `http://localhost:3000`.

---

## 2. Seeding the Demo User (Crucial for Presentations)

The platform includes a robust script to generate a fully fleshed-out user profile with a populated active roadmap, 4500 XP, badges, and ML probability scores.

Run the seeding script from the backend directory:
```bash
cd backend
node src/scripts/seedDemoData.js
```
*Expected Output: `DB Seeding Completed Successfully.`*

---

## 3. Demo Credentials

To present the full feature set (Analytics, Roadmap, Gamification, and ML Cards) without needing to manually complete onboarding:

**Email:** `demo@careertwin.ai`  
**Password:** `Demo123!@#`

Log in using these credentials to instantly access the populated Dashboard.

---

## 4. Demonstrating the "Day 1" User Flow

To demonstrate what a real user experiences upon registration:

1. Click **Register** on the auth screen.
2. Create a new account with any email/password.
3. Observe the "Day 1 Fallbacks" on the Dashboard:
   - ML Intelligence will read: *"Prediction will improve after you complete more tasks."*
   - Active Roadmap will prompt you to: *"Generate First Roadmap"*.
   - Leaderboard and XP will reflect 0 baseline stats.
4. Click **Generate First Roadmap** to trigger the Onboarding flow.
5. Select a Target Role, highlight current skills, and watch the platform dynamically compute the skill gap and generate a new learning track.
