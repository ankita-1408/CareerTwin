# RAG Architecture Design Report

**Objective:** Inject static, external knowledge into the LLM context to ground predictions and prevent hallucination regarding roadmaps.

## Architecture
1. **Embedding Layer:** Uses `text-embedding-004` (via Gemini) to convert text documents (courses, guides, catalog items) into 768-dimensional dense vectors.
2. **Retrieval Layer:** Performs cosine similarity (or overlap fallback) against the user's prompt to find the Top-K relevant chunks.
3. **Context Assembly Layer:** Automatically binds:
   - Recent Chat History
   - Retrieved Vector Chunks
   - Graph Memory Facts
   Into a single cohesive system string for the generative model.

**Verdict:** The RAG system operates transparently between the Intent Router and LLM API.
