'use client';

import React, { useState, useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { useRoadmapStore } from '@/stores/roadmapStore';
import { usePathname } from 'next/navigation';

export const debugState = {
  lastRequest: '',
  lastResponseStatus: '',
  lastError: '',
  backendReachable: false,
  listeners: [] as (() => void)[]
};

export const updateDebugState = (updates: Partial<typeof debugState>) => {
  Object.assign(debugState, updates);
  debugState.listeners.forEach(l => l());
};

export default function DebugPanel() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState({...debugState});
  const { user } = useAuthStore();
  const { roadmap } = useRoadmapStore();
  const currentRoute = usePathname();

  useEffect(() => {
    const listener = () => setState({...debugState});
    debugState.listeners.push(listener);
    
    // Check backend
    fetch(process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL.replace('/api/v1', '/api/v1/health') : '/api/v1/health')
      .then(res => updateDebugState({ backendReachable: res.ok }))
      .catch(() => updateDebugState({ backendReachable: false }));

    return () => {
      debugState.listeners = debugState.listeners.filter(l => l !== listener);
    };
  }, []);

  if (process.env.NODE_ENV !== 'development') return null;

  if (!open) {
    return (
      <button 
        onClick={() => setOpen(true)}
        className="fixed bottom-4 right-4 z-[9999] bg-black text-green-400 font-mono text-[10px] px-2 py-1 rounded border border-green-500/30"
      >
        [ DEV DEBUG ]
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-[9999] w-80 bg-black/90 text-green-400 font-mono text-[10px] p-4 rounded-lg border border-green-500/50 shadow-2xl backdrop-blur-sm">
      <div className="flex justify-between items-center mb-2 border-b border-green-500/30 pb-2">
        <h3 className="font-bold text-xs text-white">Browser Debug Mode</h3>
        <button onClick={() => setOpen(false)} className="text-red-400 hover:text-red-300">[X]</button>
      </div>
      <div className="space-y-1.5 overflow-hidden">
        <div className="flex justify-between">
          <span className="text-muted-foreground">API Base:</span>
          <span className="text-yellow-300 break-all">{process.env.NEXT_PUBLIC_API_URL || '/api/v1'}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Backend Reachable:</span>
          <span className={state.backendReachable ? 'text-green-500' : 'text-red-500'}>{state.backendReachable ? 'TRUE' : 'FALSE'}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Auth Cookie:</span>
          <span className="text-green-500">HTTP ONLY</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Route:</span>
          <span className="text-white">{currentRoute}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">User ID:</span>
          <span className="text-white truncate max-w-[150px]" title={user?.id}>{user?.id || 'none'}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Roadmap ID:</span>
          <span className="text-white truncate max-w-[150px]" title={roadmap?.id}>{roadmap?.id || 'none'}</span>
        </div>
        <div className="flex justify-between border-t border-green-500/20 pt-1 mt-1">
          <span className="text-muted-foreground">Last Req:</span>
          <span className="truncate max-w-[150px]" title={state.lastRequest}>{state.lastRequest || 'none'}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Res Status:</span>
          <span className={state.lastResponseStatus === '200' || state.lastResponseStatus === '201' ? 'text-green-500' : state.lastResponseStatus ? 'text-red-500' : 'text-white'}>
            {state.lastResponseStatus || 'none'}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Last Err:</span>
          <span className="text-red-400 truncate max-w-[150px]" title={state.lastError}>{state.lastError || 'none'}</span>
        </div>
      </div>
    </div>
  );
}
