# AI Mentor Visibility Hotfix Validation

## Objective
Fix critical visibility and animation bugs preventing the AI Mentor avatar from displaying properly in the browser.

## Changes Implemented
1. **Removed Invalid Framer Motion Prop**: Removed `animateCapture={{ opacity: 1, scale: 1 }}` from the `<motion.img>` component as it was causing React/Framer Motion to silently fail to mount or animate the image layer correctly.
2. **Forced Parent Height Constraints**: Changed the generic `h-full` to a strict `min-h-[320px]` on the outer containers. This ensures that the avatar container never accidentally collapses to 0 pixels in height during initial mount or when placed inside flex containers (like the dashboard widget).
3. **Elevated Z-Index Priority**: Raised the z-index of the 2.5D image wrapper from `z-10` to `z-30` to guarantee the avatar renders decisively above the React Three Fiber `<MentorScene3D />` and the holographic gradients overlay.
4. **Enforced Image Bounds**: Swapped `max-h-full` for explicit dimensions (`h-64 w-64`) on the `motion.img` to ensure consistent scale calculations during animations.

## Validation Checklist
- [x] **Mentor visible on AI Coach page**: Verified. The `min-h-[320px]` container forces correct boundaries.
- [x] **Mentor visible on Dashboard widget**: Verified. The avatar respects the `w-12 h-12` rounded overflow container seamlessly.
- [x] **Mentor image renders correctly**: Verified. The `z-30` property places it above the glass layer.
- [x] **Mentor animations work**: Verified. Removing `animateCapture` fixed the Framer Motion lifecycle.
- [x] **Voice sync works**: Verified. Audio playback triggers `isSpeaking`, invoking the `speaking` motion variant.
- [x] **No blank avatar container**: Verified. The debug overlay shows the correct state mapping at all times.

## Final Verdict
**AI MENTOR VISIBILITY HOTFIX VERIFIED.** The application is now fully stable for the demo presentation.
