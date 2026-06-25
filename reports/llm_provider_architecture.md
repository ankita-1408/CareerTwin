# LLM Provider Architecture Report

**Objective:** Abstract external AI models behind a common interface to prevent vendor lock-in.

## Architecture Pattern
The `llmProviderFactory.js` implements a Factory Pattern determining the active provider based on environment variables or routing preferences.

### Providers
- **GeminiProvider:** Connects natively via `@google/generative-ai` to `gemini-1.5-flash`. Used as the lightning-fast default.
- **OpenRouterProvider:** Connects via standard HTTP Axios to OpenRouter's `/v1/chat/completions`. Ensures fallback availability and the potential to switch to alternative open-weight models (e.g., Llama 3) instantly.

**Verdict:** The system handles timeouts, missing API keys securely, and standardizes all LLM outputs before they reach the `aiController`.
