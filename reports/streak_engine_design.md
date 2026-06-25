# Streak Engine Design Report

**Objective:** Reward consistency and daily habits without penalizing multiple activities on the same day.

## Logic Specifications
- **Temporal Alignment:** Activity timestamps are truncated to the beginning of the local day. This normalizes mathematical comparisons to integer diffs.
- **Missed Days (`diff > 1`):** Completely resets the streak to 1, breaking the chain.
- **Consecutive Days (`diff === 1`):** Increments `currentStreak`. If `currentStreak` surpasses `longestStreak`, the high score is overridden.
- **Same Day Activity (`diff === 0`):** Processing is skipped to prevent double-awarding streak milestone bonuses on a single day.
- **Threshold Bonuses:** Breaking 7, 30, and 100-day thresholds automatically yields massive XP bonuses (100, 500, 1500 respectively) injected directly into the user's Total XP calculation block.

**Verdict:** Engine accurately identifies continuity and enforces strict reset conditions upon failure.
