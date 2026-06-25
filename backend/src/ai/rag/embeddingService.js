import { GoogleGenerativeAI } from '@google/generative-ai';

export class EmbeddingService {
  constructor() {
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'mock-key');
    // Using Google's embedding model
    this.model = this.genAI.getGenerativeModel({ model: 'text-embedding-004' });
  }

  /**
   * Generates embeddings for a given text.
   */
  async generateEmbedding(text) {
    try {
      if (process.env.NODE_ENV === 'test' || !process.env.GEMINI_API_KEY) {
        // Mock 768-dimensional array for testing without network
        return Array(768).fill(0.1);
      }
      
      const result = await this.model.embedContent(text);
      const embedding = result.embedding;
      return embedding.values;
    } catch (e) {
      console.warn('[EmbeddingService] Failed to generate embedding via Gemini, returning zeroes.', e.message);
      return Array(768).fill(0.0);
    }
  }
}

export default new EmbeddingService();
