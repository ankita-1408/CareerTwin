# XP Engine Design Report

**Objective:** Standardize and automate experience point distribution based on the weight of the completed task.

## Rules Engine Implementation
The `xpEngine.js` intercepts task titles and categorizes the underlying effort:
- **TASK_LEARNING:** 25 XP (Default fallback for standard day tasks)
- **TASK_PRACTICE:** 40 XP (Triggered when 'practice' or 'project' keywords appear in the scope)
- **TASK_ASSESSMENT:** 100 XP (Triggered exclusively on Day 7 milestone checkpoints)

## High-Level Overrides
While task-level processing is automated, the engine retains static definitions for larger macroscopic completions (Week=200, Milestone=500, Roadmap=2000) allowing future expansion hooks.

**Verdict:** XP rewards accurately reflect the computational or cognitive load expected from the user.
