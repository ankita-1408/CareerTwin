# Frontend Architecture Design Report

**Objective:** Transform CareerTwin into a full user-facing web app.

## Core Stack
- **Framework:** React 18 with Vite and TypeScript for maximal performance.
- **Styling:** TailwindCSS v3 for rapid utility-first styling. Deep Blue primary theme with Emerald and Purple accents to represent a premium, AI-first platform.
- **State Management:** Zustand to avoid Redux boilerplate while maintaining separate stores (`authStore`, `roadmapStore`, `coachStore`).
- **Routing:** React Router v6.

**Verdict:** The foundation is decoupled, scalable, and follows modern frontend best practices.
