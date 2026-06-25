# Vector Database Design Report

**Objective:** Store and rapidly retrieve semantic embeddings of text resources without blocking standard Postgres operations.

## Technology Choice
- **ChromaDB:** A dedicated, open-source vector store running in a secondary container.
- **Why Chroma?** Fast, natively supports Node.js via `chromadb` client, and separates heavy array-distance calculations from the core relational Postgres DB.

## Fallback Strategy
- The system checks `RAG_FALLBACK_ENABLED`.
- If true (or if the Chroma client fails to heartbeat), the system routes all vector operations to an `InMemoryVectorStore`.
- This ensures local development and automated CI/CD pipelines do not arbitrarily crash when missing a heavy Docker dependency.

**Verdict:** Robust vector architecture supporting graceful degradation.
