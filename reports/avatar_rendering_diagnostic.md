# Avatar Rendering Diagnostic

## Overview
Investigated why the AI Mentor Avatar was remaining completely invisible despite state updates confirming that `AvatarStateMapper` was correctly resolving the string `'avatar_CONCERNED.png'`.

## Diagnostics
1. Temporarily stripped `AnimatePresence` and `motion.img` from `MentorAvatar.tsx`.
2. Replaced them with a standard HTML `<img>` tag with explicit dimensions (`w-64 h-64`).

## Finding
The raw image tag renders the PNG successfully. The problem is definitively tied to the Framer Motion implementation, specifically the lifecycle and styling properties injected by the `motion.img` component and its parent wrapper.

**Conclusion**: The image path is correct. Proceeding to Framer Motion repair.
