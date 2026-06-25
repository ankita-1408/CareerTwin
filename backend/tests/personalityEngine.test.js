import { describe, it, expect } from 'vitest';
import personalityService from '../src/ai/personalityService.js';

describe('Personality Engine', () => {
  it('should construct COACH_MODE appropriately', () => {
    const instruction = personalityService.getSystemInstruction('COACH_MODE', 'NEUTRAL');
    expect(instruction).toContain('tactical career coach');
  });

  it('should construct INTERVIEW_MODE appropriately', () => {
    const instruction = personalityService.getSystemInstruction('INTERVIEW_MODE', 'NEUTRAL');
    expect(instruction).toContain('strict hiring manager');
  });

  it('should append emotion validation', () => {
    const instruction = personalityService.getSystemInstruction('COACH_MODE', 'FRUSTRATED');
    expect(instruction).toContain('expressing frustration');
  });
});
