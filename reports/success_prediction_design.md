# Success Prediction Model Design Report

**Objective:** Predict the probability of a user successfully completing their active roadmap.

## Model Details
- **Algorithm:** Random Forest Classifier (RFC). Though the target is fundamentally continuous (0-100 probability), `ml-random-forest` operates reliably over classification bins (10 distinct bins) which are then scaled back to a 0-100 percentage.
- **Data Source:** Scaled vectors from `featureEngineeringService.js` (including XP, Streak, Level, and Roadmap Progress).
- **Hyperparameters:**
  - `nEstimators`: 50
  - `maxFeatures`: 3
  - `replacement`: true
  - `seed`: 42 (ensuring reproducible synthetic boots)

## Output Schema
```json
{
  "successProbability": 82,
  "confidence": 0.89,
  "topFactors": [
    "Strong learning streak",
    "High assessment scores",
    "Consistent roadmap progress"
  ]
}
```

**Verdict:** The model scales complex behavioral metadata into a single intelligible percentage, serving as the core KPI for the Phase 12 AI Coach.
