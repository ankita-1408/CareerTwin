"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AvatarStateMapper } from './AvatarStateMapper';

interface MentorSpeechBubbleProps {
  message: string;
  avatarState: string;
}

export default function MentorSpeechBubble({ message, avatarState }: MentorSpeechBubbleProps) {
  const [displayedText, setDisplayedText] = useState('');
  const config = AvatarStateMapper[avatarState] || AvatarStateMapper['NORMAL'];

  useEffect(() => {
    setDisplayedText('');
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(message.substring(0, i));
      i++;
      if (i > message.length) {
        clearInterval(interval);
      }
    }, 20); // Fast typewriter effect
    
    return () => clearInterval(interval);
  }, [message]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative bg-card p-4 rounded-2xl rounded-tl-none border shadow-md max-w-[85%]`}
    >
      <div className={`absolute -left-2 top-0 w-4 h-4 bg-card border-l border-t transform -rotate-45 translate-y-1`}></div>
      <p className="text-sm whitespace-pre-wrap leading-relaxed relative z-10">{displayedText}</p>
    </motion.div>
  );
}
