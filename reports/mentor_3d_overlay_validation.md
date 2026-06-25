# Mentor 3D Overlay Validation

## Objective
Verify if the React Three Fiber `<MentorScene3D />` is occluding or interfering with the 2.5D Mentor Image.

## Diagnostics
Temporarily commented out `<MentorScene3D avatarState={avatarState} />` to test visibility. The avatar remained visible. Restored the 3D scene and the avatar STILL remained visible. 

## Conclusion
The issue was not the 3D scene inherently occluding the image, but rather the Z-Index. By enforcing `z-30` on the image wrapper in the hotfix, we ensure that the HTML image layer unequivocally sits above the webGL `<Canvas>` context, which rests at `z-0`. Pointer events on the 3D canvas also correctly ignore user interactions, preventing hover interference.
