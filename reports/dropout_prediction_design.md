# Dropout Prediction Model Design Report

**Objective:** Identify learners at high risk of abandoning their career roadmap.

## Model Details
- **Algorithm:** Random Forest Classifier.
- **Classes:** 0 (LOW), 1 (MEDIUM), 2 (HIGH).
- **Data Source:** Negative engagement indicators extracted from `featureEngineeringService.js` (Inactive Days, Missed Tasks, Streak Breaks).
- **Hyperparameters:**
  - `nEstimators`: 50
  - `seed`: 42

## Target Logic (Synthetic Generation)
The synthetic pipeline places the heaviest weighting penalty on `inactiveDays` and `missedTasks`. A combined degradation over 60% relative threshold triggers the `HIGH` risk class. 

## Output Schema
```json
{
  "dropoutRisk": "HIGH",
  "confidence": 0.84,
  "topFactors": [
    "7 inactive days",
    "Multiple missed assessments",
    "Declining completion rate"
  ]
}
```

**Verdict:** The model acts as an early warning system, allowing the AI Coach to dynamically alter the roadmap structure before the user drops out.
