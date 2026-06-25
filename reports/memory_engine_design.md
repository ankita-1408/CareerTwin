# Memory Engine Design Report

**Objective:** Build a contextual memory store that prevents the AI Coach from asking redundant questions.

## Core Modules
1. **ConversationMemoryService:** Interacts with the Prisma DB to save explicitly identified user facts (MemoryType/Value).
2. **MemoryScoringService:** Calculates a relevance score for memories by:
   - Starting with an initial confidence.
   - Decaying based on the age of the memory (Memories fade slightly over time).
   - Bumping based on keyword matching against the current prompt.
3. **MemoryRetrievalService:** Bridges the database and scoring mechanism to fetch the top-N relevant memories and recent conversation turns.

**Verdict:** The memory system effectively creates long-term statefulness, enhancing the illusion of a continuous mentor relationship.
