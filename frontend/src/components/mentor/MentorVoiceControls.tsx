"use client";
import React from 'react';
import { Volume2, VolumeX, Square, Play } from 'lucide-react';
import { voiceService } from '@/lib/api/voiceService';

interface MentorVoiceControlsProps {
  isSpeaking: boolean;
  onReplay: () => void;
  voiceEnabled: boolean;
  setVoiceEnabled: (val: boolean) => void;
}

export default function MentorVoiceControls({ isSpeaking, onReplay, voiceEnabled, setVoiceEnabled }: MentorVoiceControlsProps) {
  
  const handleToggleVoice = () => {
    const newVal = !voiceEnabled;
    setVoiceEnabled(newVal);
    voiceService.setVoiceEnabled(newVal);
  };

  const handleStop = () => {
    voiceService.stop();
  };

  return (
    <div className="flex items-center gap-2 bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border shadow-sm">
      <button 
        onClick={handleToggleVoice}
        className={`p-1.5 rounded-full transition-colors ${voiceEnabled ? 'text-emeraldSuccess hover:bg-emeraldSuccess/10' : 'text-muted-foreground hover:bg-muted'}`}
        title={voiceEnabled ? "Mute Voice" : "Enable Voice"}
      >
        {voiceEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
      </button>

      <div className="w-px h-4 bg-border mx-1" />

      {isSpeaking ? (
        <button 
          onClick={handleStop}
          className="p-1.5 rounded-full text-destructive hover:bg-destructive/10 transition-colors"
          title="Stop Speaking"
        >
          <Square size={16} fill="currentColor" />
        </button>
      ) : (
        <button 
          onClick={onReplay}
          className="p-1.5 rounded-full text-primary hover:bg-primary/10 transition-colors"
          title="Replay Message"
          disabled={!voiceEnabled}
        >
          <Play size={16} fill="currentColor" />
        </button>
      )}
    </div>
  );
}
