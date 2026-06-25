import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import express from 'express';
import aiRoutes from '../src/routes/aiRoutes.js';

const app = express();
app.use(express.json());
app.use('/api/v1/ai', aiRoutes);

vi.mock('../src/ai/providers/llmProviderFactory.js', () => {
  return {
    default: {
      getProvider: vi.fn().mockReturnValue({
        generate: vi.fn().mockResolvedValue('Mocked AI response')
      })
    }
  };
});

describe('AI Chat APIs', () => {
  it('should return mocked response on /chat', async () => {
    const res = await request(app)
      .post('/api/v1/ai/chat')
      .send({ prompt: 'Hello', mode: 'COACH_MODE' });
      
    expect(res.status).toBe(200);
    expect(res.body.data.message).toBe('Mocked AI response');
    expect(res.body.data.conversationMode).toBe('COACH_MODE');
    expect(res.body.data.avatarState).toBe('NEUTRAL'); // "Hello" is NEUTRAL
  });
});
