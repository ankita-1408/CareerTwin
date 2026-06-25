import { describe, it, expect } from 'vitest';
import emotionAnalysisService from '../src/ai/emotionAnalysisService.js';

describe('Emotion Engine', () => {
  it('should detect motivation', () => {
    const res = emotionAnalysisService.analyzeEmotion('I am excited to start');
    expect(res.emotion).toBe('EXCITED');
  });

  it('should detect frustration', () => {
    const res = emotionAnalysisService.analyzeEmotion('I hate this and am giving up');
    expect(res.emotion).toBe('FRUSTRATED');
  });

  it('should default to neutral', () => {
    const res = emotionAnalysisService.analyzeEmotion('What is a linked list?');
    expect(res.emotion).toBe('NEUTRAL');
  });
});
