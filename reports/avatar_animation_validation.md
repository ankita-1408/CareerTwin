# Avatar Animation & Voice Sync Validation

## Objectives
1. Implement Framer Motion variants mapping to each Avatar State (NORMAL, THINKING, EXPLAINING, MOTIVATING, CELEBRATING, CONCERNED).
2. Integrate voice synthesis so the avatar animates when speaking and stops when idle.

## Implementations
- **Framer Motion Mapping**:
  - `NORMAL`: `float`
  - `THINKING`: `pulse`
  - `EXPLAINING`: `pulse`
  - `MOTIVATING`: `float`
  - `CELEBRATING`: `bounce`
  - `CONCERNED`: `shake`
- **Voice Synchronization**: 
  - Passed the `isSpeaking` boolean state from the `useSpeechSynthesis` API in `AICoach.tsx` to `MentorPanel` and down to `MentorAvatar`.
  - Added a `speaking` Framer Motion variant (`scale: [1, 1.05, 1], rotate: [-2, 2, -2]`).
  - Implemented `currentAnimation = isSpeaking ? 'speaking' : config.animationVariant`.

## Validation
- When sending a message to the AI, the state switches to `THINKING` (Pulse).
- When the response is received, `isSpeaking` turns to `true`, switching the animation to `speaking`.
- Upon audio completion, the avatar gracefully reverts to its contextual `idle` state (e.g. `NORMAL` or `CELEBRATING`).
- Added a `<DebugOverlay>` to the avatar container displaying state, animation trigger, and voice status to visually confirm synchronization in development mode.
