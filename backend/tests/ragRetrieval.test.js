import { describe, it, expect } from 'vitest';
import vectorStoreService from '../src/ai/rag/vectorStoreService.js';

describe('RAG Retrieval', () => {
  it('should fallback to InMemory when chroma is disabled', async () => {
    process.env.RAG_FALLBACK_ENABLED = 'true';
    await vectorStoreService.addDocument('test1', 'Learn JavaScript here');
    await vectorStoreService.addDocument('test2', 'Learn Python here');
    
    const results = await vectorStoreService.search('JavaScript', 1);
    expect(results.length).toBe(1);
    expect(results[0].text).toBe('Learn JavaScript here');
  });
});
