# Frontend API Mapping

This document maps the Frontend Services to Backend Routes for Phase 16.5.

## Authentication (`authService.ts`)
- `login()` -> `POST /api/v1/auth/login`
- `register()` -> `POST /api/v1/auth/register`

## Catalog & Skill Gap (`catalogService.ts`)
- `getRoles()` -> `GET /api/v1/catalog/roles`
- `getRoleSkills(roleId)` -> `GET /api/v1/catalog/roles/:roleId/skills`
- `calculateSkillGap()` -> `POST /api/v1/catalog/skill-gap`

## Roadmap (`roadmapService.ts`)
- `getRoadmap()` -> `GET /api/v1/roadmaps/active`
- `generateRoadmap()` -> `POST /api/v1/roadmaps/generate`
- `completeTask(taskId)` -> `PATCH /api/v1/roadmaps/tasks/:taskId/complete`

## Gamification (`gamificationService.ts`)
- `getProfile()` -> `GET /api/v1/gamification/profile`
- `getLeaderboard()` -> `GET /api/v1/gamification/leaderboard`

## Analytics (`analyticsService.ts`)
- `getOverview()` -> `GET /api/v1/analytics/dashboard`
- `getRoadmapStats()` -> `GET /api/v1/analytics/roadmaps`

## ML Intelligence (`mlService.ts`)
- `getSuccessScore()` -> `GET /api/v1/ml/success-score`
- `getDropoutRisk()` -> `GET /api/v1/ml/dropout-risk`
- `getResourcePreference()` -> `GET /api/v1/ml/resource-preference`

## AI Coach (`coachService.ts`)
- `chat()` -> `POST /api/v1/coach/chat`
- `getInsights()` -> `GET /api/v1/coach/insights`
- `getDashboard()` -> `GET /api/v1/coach/dashboard`
