# Intent Router Design Report

**Objective:** Map unstructured user prompts to the correct backend extraction engine.

## Supported Intents & Routing
- **ROADMAP_HELP, SKILL_GAP_QUERY, RESOURCE_QUERY:** Routed strictly to RAG Vector Database (`useRag = true`). Extracts explicit domain knowledge and curriculum files.
- **INTERVIEW_PREP, GENERAL_CHAT:** Routed strictly to Conversation Memory (`useMemory = true`). Recalls what the user is preparing for.
- **CAREER_GUIDANCE:** Hybrid routing (`useRag = true`, `useMemory = true`). Pulls both general domain advice and personalized historical context.
- **UNKNOWN:** Fallback routing to memory and LLM generative knowledge.

**Verdict:** The intent router ensures that the LLM is only given the context it explicitly needs, reducing token usage and hallucination rates.
