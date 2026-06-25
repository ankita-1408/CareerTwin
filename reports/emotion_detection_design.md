# Emotion Detection Design Report

**Objective:** Understand user frustration or excitement to adapt the AI Coach's tone dynamically.

## Heuristics Engine
- The `EmotionAnalysisService` performs static keyword matching on the user's prompt.
- **MOTIVATED/EXCITED:** Detects keywords like "ready", "amazing", "yay", mapping to high energy responses.
- **FRUSTRATED/BURNT_OUT:** Detects keywords like "hate", "stuck", "tired", mapping to empathetic, slow-paced responses.
- **CONFUSED:** Detects "help", "lost", "hard", mapping to explanatory analogies.
- **Confidence:** Calculated purely by keyword hit density. Maximum confidence caps at 0.95 to account for heuristic unreliability.

**Verdict:** The emotion engine successfully flags intent, allowing the Personality engine to formulate appropriate context.
