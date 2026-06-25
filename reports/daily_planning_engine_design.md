# Daily Planning Engine Design Report

**Objective:** Map missing skills and recommended resources into daily executable chunks.

## Daily Task Strategy
The `roadmapGeneratorService.js` creates a standard 7-day loop per chunk:
- **Days 1-6 (Learning Phase):** Focuses strictly on knowledge acquisition. The engine extracts the top recommended resources from the grouped recommendation categories (Docs, YouTube, Blogs, Practice Platforms) and attaches them directly to the `DayTask`. Each day is assigned an estimated time of 60 minutes and yields 25 XP upon completion.
- **Day 7 (Assessment Phase):** Forces practical execution. No passive resources are attached. The description mandates a quiz or mini-project covering the week's skill. The estimated time doubles to 120 minutes and yields 100 XP.

**Verdict:** This engine successfully transforms theoretical recommendations into an actionable, gamified syllabus.
