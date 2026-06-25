'use client';

import React, { useState, useEffect } from 'react';
import { useCoachStore } from '@/stores/coachStore';
import { coachApi } from '@/lib/api/coach';
import { voiceService } from '@/lib/api/voiceService';
import { Send, Loader2 } from 'lucide-react';
import MentorPanel from '@/components/mentor/MentorPanel';
import MentorSpeechBubble from '@/components/mentor/MentorSpeechBubble';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function AICoach() {
  const { messages, avatarState, addMessage, setAvatarState } = useCoachStore();
  const [input, setInput] = useState('');
  const [mode, setMode] = useState('COACH_MODE');
  const [loading, setLoading] = useState(false);
  
  // Voice State
  const [voiceEnabled, setVoiceEnabled] = useState(voiceService.isEnabled());
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastMessage, setLastMessage] = useState('');

  // Auto-speak new messages if voice is enabled
  useEffect(() => {
    const lastCoachMsg = messages.filter(m => m.role === 'coach').pop();
    if (lastCoachMsg && lastCoachMsg.content !== lastMessage && voiceEnabled) {
      setLastMessage(lastCoachMsg.content);
      setIsSpeaking(true);
      voiceService.speak(lastCoachMsg.content, () => setIsSpeaking(false));
    }
  }, [messages, voiceEnabled, lastMessage]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    voiceService.stop();
    setIsSpeaking(false);

    const userText = input;
    setInput('');
    addMessage({ role: 'user', content: userText });
    setLoading(true);
    setAvatarState('THINKING');

    try {
      const res = await coachApi.chat(userText, mode);
      addMessage({ 
        role: 'coach', 
        content: res.data?.message || res.message, 
        avatarState: res.data?.avatarState || res.avatarState,
        confidence: res.data?.confidence || res.confidence
      });
      setAvatarState(res.data?.avatarState || res.avatarState || 'NORMAL');
    } catch (err) {
      addMessage({ role: 'coach', content: 'I am sorry, my connection to the matrix dropped.', avatarState: 'CONCERNED' });
      setAvatarState('CONCERNED');
    } finally {
      setLoading(false);
    }
  };

  const handleReplay = () => {
    const lastCoachMsg = messages.filter(m => m.role === 'coach').pop();
    if (lastCoachMsg && voiceEnabled) {
      setIsSpeaking(true);
      voiceService.speak(lastCoachMsg.content, () => setIsSpeaking(false));
    }
  };

  // Get metadata from latest message
  const currentConfidence = messages[messages.length - 1]?.confidence || 0.95;

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Coach Mentor</h1>
          <p className="text-sm text-muted-foreground">Immersive 3D AI Career Companion</p>
        </div>
        <select 
          value={mode} 
          onChange={(e) => setMode(e.target.value)}
          className="px-3 py-2 border rounded-md bg-card text-sm"
        >
          <option value="COACH_MODE">Coach Mode</option>
          <option value="MENTOR_MODE">Mentor Mode</option>
          <option value="FRIEND_MODE">Friend Mode</option>
          <option value="INTERVIEW_MODE">Interview Mode</option>
        </select>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-6 min-h-0">
        {/* Mentor Avatar Panel - Full width on mobile, 1/3 on desktop */}
        <MentorPanel 
          className="w-full md:w-1/3 shrink-0"
          avatarState={avatarState}
          confidence={currentConfidence}
          isSpeaking={isSpeaking}
          onReplay={handleReplay}
          voiceEnabled={voiceEnabled}
          setVoiceEnabled={setVoiceEnabled}
        />

        {/* Chat Interface */}
        <div className="flex-1 flex flex-col bg-card rounded-xl border shadow-sm overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {m.role === 'user' ? (
                  <div className="max-w-[80%] rounded-2xl px-4 py-2 bg-primary text-primary-foreground rounded-br-none">
                    <p className="text-sm whitespace-pre-wrap">{m.content}</p>
                  </div>
                ) : (
                  <MentorSpeechBubble message={m.content} avatarState={m.avatarState || 'NORMAL'} />
                )}
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-muted rounded-2xl rounded-bl-none px-4 py-2 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Thinking...</span>
                </div>
              </div>
            )}
          </div>
          
          <div className="p-4 border-t bg-card">
            <form onSubmit={handleSend} className="flex gap-2">
              <Input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask your mentor anything..."
                className="flex-1"
              />
              <Button
                type="submit"
                disabled={loading || !input.trim()}
                className="w-10 h-10 p-0"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
