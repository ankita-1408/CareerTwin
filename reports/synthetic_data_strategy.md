# Synthetic Data Strategy Report

**Objective:** Overcome the cold-start problem by generating synthetic training data for the Machine Learning models.

## Stop Condition Fulfillment
As defined in the prompt guidelines, if sufficient real user data is unavailable, we must implement a synthetic pipeline. At this stage of development (Phase 13), CareerTwin has no real user history. Therefore, we utilize the `HYBRID` / `SYNTHETIC` mode.

## Data Generation Implementation
- **Target Distribution:** 1,000 synthetic records are generated per model to ensure sufficient leaf nodes during the training cycle.
- **Success Model (`generateSuccessDataset`):** Uses stochastic heuristics scaling `progress`, `streak`, and `assessments` to build a realistic covariance toward the final target score.
- **Dropout Risk (`generateDropoutDataset`):** Applies heavy penalties for `inactiveDays` and `missedTasks`, binning users strictly into `0` (LOW), `1` (MEDIUM), and `2` (HIGH).
- **Resource Preference (`generateResourcePreferenceDataset`):** Generates random affinities across four document types to seed the base model structure.

**Assumptions Documented:**
1. Synthetic target outputs are highly correlated to their linear inputs, which oversimplifies real human learning variance.
2. The initial models serve as structural baselines. They will naturally drift toward real variance as real data replaces the synthetic batches.

**Verdict:** The Synthetic pipeline successfully prevents cold-start blocking and ensures the ML stack is fully operational on Day 1.
