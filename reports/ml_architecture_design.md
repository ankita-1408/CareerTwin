# Machine Learning Architecture Design Report

**Objective:** Transform CareerTwin from an analytics collector into a predictive intelligence platform.

## Architectural Layers
1. **Data Lake & Schemas:** Extending the PostgreSQL database with `UserBehavior`, `ModelPrediction`, `PredictionHistory`, and `TrainingDatasetMetadata`. This structure ensures all inputs and outputs of the ML layer are strictly audited and historized.
2. **Feature Engineering (`featureEngineeringService.js`):** Extracts, normalizes, and packages telemetry dimensions into 2D arrays (X) for model consumption.
3. **Training & Synthesis (`mlTrainingService.js`, `syntheticDataService.js`):** Utilizes `ml-random-forest` to train predictive classifiers offline or via scheduled jobs. Implements hybrid data bootstrapping when real datasets are insufficient.
4. **Model Registry (`modelRegistryService.js`):** Deserializes JSON-based RFC trees into application memory to ensure blazing fast inference without blocking I/O calls to the database.
5. **Inference & Explainability (`predictionService.js`):** Executes live user vectors against the cached models, translating raw matrix outputs into human-readable predictions accompanied by dynamic confidence bounds and factor reasoning.

**Verdict:** The ML Architecture natively wraps Node.js capabilities to generate highly performant, server-side inferences without the overhead of external Python microservices.
