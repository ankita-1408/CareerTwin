import { create } from 'zustand';

interface CoachState {
  messages: Array<{ id: string, role: 'user' | 'coach', content: string, avatarState?: string, confidence?: number }>;
  avatarState: string;
  addMessage: (msg: { role: 'user' | 'coach', content: string, avatarState?: string, confidence?: number }) => void;
  setAvatarState: (state: string) => void;
}

export const useCoachStore = create<CoachState>((set) => ({
  messages: [{ id: '1', role: 'coach', content: 'Hello! I am your CareerTwin AI mentor. How can I help you today?', avatarState: 'NORMAL', confidence: 1.0 }],
  avatarState: 'NORMAL',
  addMessage: (msg) => set((state) => ({ 
    messages: [...state.messages, { ...msg, id: Date.now().toString() }],
    avatarState: msg.avatarState || state.avatarState 
  })),
  setAvatarState: (avatarState) => set({ avatarState })
}));
