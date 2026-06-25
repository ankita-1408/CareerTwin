# AI Chat APIs Design Report

**Objective:** Expose the orchestration layer to the CareerTwin frontend UI.

## Endpoints Created
- **`POST /api/v1/ai/chat`**: The primary conversational interface. Expects `{ prompt, mode }`. Returns the LLM generated string alongside extracted metadata (`conversationMode`, `avatarState` (emotion), `confidence`, `sources`, `memoryUsed`).
- **`POST /api/v1/ai/interview`**: Wraps the chat endpoint but enforces `INTERVIEW_MODE` personality constraints natively on the client request payload.
- **`POST /api/v1/ai/career-advice`**: Syntactic sugar for standard RAG chat interactions.
- **`GET /api/v1/ai/memory` & `/context`**: Diagnostic routes for querying the current user's aggregated graph and vector knowledge base.

**Verdict:** The API contract matches exactly with the frontend requirements established in Phase 14 deliverables.
