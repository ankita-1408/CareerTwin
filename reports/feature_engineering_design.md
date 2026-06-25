# Feature Engineering Design Report

**Objective:** Map relational relational analytics data to flat vectors optimized for Random Forest Classifiers.

## Pipeline Breakdown
1. **Success Prediction Features (8 Dimensions):**
   - `roadmapCompletionPercent`, `xp` (normalized), `level` (normalized), `streak` (normalized), `assessments`, `learningMins` (normalized), `resourceCompletionRate`, `practiceCompletionRate`.
2. **Dropout Risk Features (5 Dimensions):**
   - `inactiveDays` (bounded by 30 days), `missedTasks` (bounded by 20), `decliningRate`, `streakBreaks` (bounded by 10), `assessmentPerformance`.
3. **Resource Preference Features (4 Dimensions):**
   - `completionRateByType`, `engagementByType`, `assessmentImprovement`, `learningTimePerType`.

## Scaling
Inputs are scaled aggressively between `0.0` and `1.0` using explicit bounded division (e.g. `xp / 10000`, `streakBreaks / 10`) to prevent gradient or splitting distortions across disparate scalar ranges within the tree nodes.

**Verdict:** The feature engineering pipelines properly convert scattered graph relationships into compact numerical representations.
