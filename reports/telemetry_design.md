# Telemetry Design Report

**Objective:** Define the strategy for capturing discrete learning events seamlessly within the application lifecycle.

## Telemetry Hooks
- **Trigger Points:** 
  - `TASK_COMPLETED`: Hooked into `roadmapGeneratorService.js` directly after gamification processing. Captures boolean flag for assessments and injects estimated effort.
  - `RESOURCE_VIEWED / RESOURCE_CLICKED / RESOURCE_COMPLETED`: Routed via standard controller actions mapped in the API surface.
  
## Payload Abstraction
The telemetry payload isolates raw data identifiers:
```json
{
  "userId": "uuid",
  "isAssessment": true,
  "estimatedMinutes": 45,
  "roadmapId": "uuid"
}
```

## Resilience
By placing tracking calls as non-blocking promises or isolated sync steps immediately before returning success responses, the main user experience remains perfectly smooth.

**Verdict:** Telemetry hooks are correctly distributed and capturing the core progression mechanisms required to fuel Phase 12 AI logic.
