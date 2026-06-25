"use client";
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AvatarStateMapper } from './AvatarStateMapper';
import MentorScene3D from './MentorScene3D';

interface MentorAvatarProps {
  avatarState: string;
  isSpeaking?: boolean;
}

export default function MentorAvatar({ avatarState, isSpeaking }: MentorAvatarProps) {
  const config = AvatarStateMapper[avatarState] || AvatarStateMapper['NORMAL'];

  const variants: any = {
    idle: { y: [0, -5, 0], transition: { repeat: Infinity, duration: 4, ease: "easeInOut" } },
    float: { y: [0, -10, 0], transition: { repeat: Infinity, duration: 3, ease: "easeInOut" } },
    pulse: { scale: [1, 1.02, 1], transition: { repeat: Infinity, duration: 2, ease: "easeInOut" } },
    bounce: { y: [0, -15, 0], transition: { repeat: Infinity, duration: 0.6, ease: "easeOut" } },
    shake: { x: [-2, 2, -2, 2, 0], transition: { repeat: Infinity, duration: 0.5 } },
    speaking: { scale: [1, 1.05, 1], rotate: [-2, 2, -2], transition: { repeat: Infinity, duration: 0.8 } }
  };

  const currentAnimation = isSpeaking ? 'speaking' : config.animationVariant;

  return (
    <div className="relative w-full min-h-[320px] rounded-2xl overflow-hidden bg-deepBlue shadow-inner flex items-center justify-center">
      {/* 3D Background Container - TEMPORARILY DISABLED FOR 2D MVP STABILITY */}
      {/* <MentorScene3D avatarState={avatarState} /> */}
      
      {/* 2.5D Overlay Image */}
      <div className="relative z-30 w-full min-h-[320px] flex items-center justify-center p-4">
        <AnimatePresence mode="wait">
          <motion.img
            key={avatarState}
            src={config.image}
            alt="AI Mentor"
            variants={variants}
            animate={currentAnimation}
            initial={{ opacity: 0, scale: 0.9 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="h-64 w-64 object-contain filter drop-shadow-2xl"
          />
        </AnimatePresence>
      </div>

      {/* Holographic overlay */}
      <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-t from-deepBlue/50 via-transparent to-transparent mix-blend-overlay"></div>

      {/* Debug Overlay */}
      {process.env.NODE_ENV === 'development' && (
        <div className="absolute top-2 left-2 z-50 bg-black/80 text-[10px] text-green-400 font-mono p-2 rounded pointer-events-none">
          <p>State: {avatarState}</p>
          <p>Anim: {currentAnimation}</p>
          <p>Voice: {isSpeaking ? 'SPEAKING' : 'IDLE'}</p>
          <p>Path: {config.image.split('/').pop()}</p>
        </div>
      )}
    </div>
  );
}
