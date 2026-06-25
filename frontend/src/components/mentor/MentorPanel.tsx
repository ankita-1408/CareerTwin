"use client";
import React, { useEffect } from 'react';
import MentorAvatar from './MentorAvatar';
import MentorVoiceControls from './MentorVoiceControls';
import { Info, BrainCircuit } from 'lucide-react';
import { voiceService } from '@/lib/api/voiceService';

interface MentorPanelProps {
  avatarState: string;
  confidence?: number;
  sources?: string[];
  isSpeaking: boolean;
  onReplay: () => void;
  voiceEnabled: boolean;
  setVoiceEnabled: (val: boolean) => void;
  className?: string;
}

export default function MentorPanel({ 
  avatarState, 
  confidence = 0.95, 
  sources = ['Memory Graph', 'Vector DB'], 
  isSpeaking, 
  onReplay,
  voiceEnabled,
  setVoiceEnabled,
  className = ''
}: MentorPanelProps) {
  
  // Cleanup voice on unmount
  useEffect(() => {
    return () => {
      voiceService.stop();
    };
  }, []);

  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      <div className="relative flex-1 rounded-2xl overflow-hidden border border-border shadow-lg bg-card min-h-[300px]">
        <MentorAvatar avatarState={avatarState} isSpeaking={isSpeaking} />
        
        {/* Voice Controls Overlay */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-30">
          <MentorVoiceControls 
            isSpeaking={isSpeaking} 
            onReplay={onReplay} 
            voiceEnabled={voiceEnabled}
            setVoiceEnabled={setVoiceEnabled}
          />
        </div>
      </div>

      {/* Diagnostics Panel (Hidden on very small screens, shown as drawer/modal or stacked) */}
      <div className="p-4 bg-card rounded-2xl border shadow-sm hidden sm:block">
        <div className="flex items-center gap-2 text-sm font-medium mb-3 text-emeraldSuccess">
          <BrainCircuit className="w-4 h-4" /> Cognitive Telemetry
        </div>
        <div className="space-y-2 text-xs text-muted-foreground">
          <div className="flex justify-between items-center">
            <span>RAG Confidence:</span>
            <div className="flex items-center gap-2">
              <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emeraldSuccess" 
                  style={{ width: `${(confidence * 100).toFixed(0)}%` }}
                />
              </div>
              <span className="font-semibold text-emeraldSuccess">{(confidence * 100).toFixed(0)}%</span>
            </div>
          </div>
          <div className="flex justify-between items-start pt-1 border-t">
            <span>Active Sources:</span>
            <div className="flex flex-col items-end gap-1">
              {sources.map(s => (
                <span key={s} className="px-1.5 py-0.5 bg-primary/10 text-primary rounded text-[10px] font-medium">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
