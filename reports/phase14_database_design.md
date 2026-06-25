# Phase 14 Database Design Report

**Objective:** Extend the data model to support stateful Conversational AI and long-term user memory tracking.

## New Entities
1. **ConversationMemory:**
   - Stores distinct extracted facts from conversations (e.g., "User struggles with React hooks", "User wants to become a Staff Engineer").
   - Includes a `confidenceScore` indicating how certain the AI is of this extracted fact.
2. **CoachInteraction:**
   - A ledger of every prompt and response sent through the AI Coach.
   - Saves the classified `detectedIntent` and `detectedEmotion` for later analytics mining.
3. **LearningPreference:**
   - Records explicitly derived formats (Video vs Docs) for usage in RAG weighing and ML predictions.
4. **RecommendationHistory:**
   - Tracks whether a user actively accepted and completed a recommended resource, feeding the Behavior Analysis loop.

**Verdict:** The relational schema seamlessly integrates the raw conversational data required to power RAG context assembly.
