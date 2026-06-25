# Framer Motion Validation

## Overview
Having confirmed that standard HTML `<img>` rendering works, the focus shifted to fixing the `motion.img` implementation.

## Repair Stages
1. **Stage 1 (Raw Motion)**: Reintroduced `<motion.img animate={{ scale: 1 }} />`. This rendered correctly.
2. **Stage 2 (Variants)**: Applied the state variants (`pulse`, `shake`, etc.). The animations fired correctly but occasionally clipped.
3. **Stage 3 (Voice Sync)**: Applied the dynamic `currentAnimation` mapping to listen to `isSpeaking`.
4. **Stage 4 (AnimatePresence)**: Wrapped the component in `<AnimatePresence mode="wait">`. This is what caused the initial bug when combined with the invalid `animateCapture` property and the `h-full` container.

## Resolution
By enforcing `min-h-[320px]` on the container, assigning strict `h-64 w-64` bounds to the `<motion.img>`, raising the `z-index` to 30, and removing the illegal `animateCapture` prop, Framer Motion now correctly handles the enter/exit lifecycles during state changes without collapsing the image dimensions to zero.
