import { describe, it, expect } from 'vitest';
import intentRouterService from '../src/ai/intentRouterService.js';

describe('Intent Router Engine', () => {
  it('should route roadmap queries to RAG', () => {
    const intent = intentRouterService.classifyIntent('help with my roadmap');
    expect(intent).toBe('ROADMAP_HELP');
    const strat = intentRouterService.getRoutingStrategy(intent);
    expect(strat.useRag).toBe(true);
  });

  it('should route interview prep to memory', () => {
    const intent = intentRouterService.classifyIntent('how do i prepare for the interview?');
    expect(intent).toBe('INTERVIEW_PREP');
    const strat = intentRouterService.getRoutingStrategy(intent);
    expect(strat.useMemory).toBe(true);
    expect(strat.useRag).toBe(false);
  });
});
