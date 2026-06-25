# Voice Integration Design Report

## Objectives
Introduce Text-To-Speech (TTS) capabilities locally to ensure instantaneous feedback without running up third-party API bills.

## Approach: Native Web Speech API
- **`voiceService.ts`**: Encapsulates the `window.speechSynthesis` object. 
- **Voice Selection Algorithm**: Iterates through system voices, hunting explicitly for high-quality names (`Microsoft Zira`, `Google UK English Female`, etc.). Falls back safely.
- **Robustness**: Strips markdown artifacts (like asterisks and backticks) before speaking to prevent the voice from pronouncing structural syntax out loud.

## Controls
The `MentorVoiceControls` cleanly manages the global boolean flag, interrupting currently speaking streams on toggle, and offering Replay functionality.

**Verdict**: Flawless, latency-free localized voice implementation suitable for an MVP demo.
