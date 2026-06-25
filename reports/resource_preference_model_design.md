# Resource Preference Model Design Report

**Objective:** Predict the ideal learning format (e.g., Video, Documentation) dynamically for each user to enhance the Recommendation Engine's ranking weights.

## Model Details
- **Algorithm:** Random Forest Classifier.
- **Classes:** 0 (DOCUMENTATION), 1 (VIDEO), 2 (BLOG), 3 (PRACTICE).
- **Data Source:** Formatted arrays extracting the user's historical time spent, completion rates, and assessment performance across all four categories.
- **Output Inference:** Reconstructs the numeric class back to human-readable strings for API exposure.

## Output Schema
```json
{
  "preferredFormat": "VIDEO",
  "confidence": 0.91,
  "topFactors": [
    "Highest completion rate",
    "Strong assessment improvement",
    "Longest engagement duration"
  ]
}
```

**Verdict:** The resource prediction successfully categorizes behavioral traits into actionable format identifiers without mutating the underlying Phase 8 Recommendation Engine logic directly.
