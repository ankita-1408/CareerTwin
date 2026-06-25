# Model Registry Design Report

**Objective:** Ensure highly available, fast, and cached access to trained ML Models during inference cycles.

## Implementation Mechanics
1. **Serialization (`mlTrainingService.js`):**
   - Models are trained using standard memory arrays.
   - Upon completion, `.toJSON()` is invoked.
   - The serialized JSON payload is written to the persistent file system at `models/[ModelName].json`.
2. **Deserialization & Caching (`modelRegistryService.js`):**
   - Models are loaded into an in-memory Map object (`this.models`).
   - If an inference call is made and the Map is empty, it attempts to read the `.json` file from disk.
   - If the file is missing (cold start), it synchronously invokes `mlTrainingService.trainAllModels()` to provision the system securely before fulfilling the inference.

**Verdict:** The Model Registry securely bridges offline batch-training cycles with highly concurrent, realtime API inference requests.
