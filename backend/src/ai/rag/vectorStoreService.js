import { ChromaClient } from 'chromadb';
import embeddingService from './embeddingService.js';

class InMemoryVectorStore {
  constructor() {
    this.documents = [];
  }
  
  async add(id, text, metadata) {
    const embedding = await embeddingService.generateEmbedding(text);
    this.documents.push({ id, text, metadata, embedding });
  }

  async search(queryText, limit = 5) {
    // A primitive mock for semantic search (using word overlaps instead of true cosine sim for speed)
    const qWords = queryText.toLowerCase().split(' ');
    
    const scored = this.documents.map(doc => {
      const dWords = doc.text.toLowerCase().split(' ');
      const overlaps = qWords.filter(w => w.length > 3 && dWords.includes(w)).length;
      return { ...doc, score: overlaps };
    });

    return scored.sort((a, b) => b.score - a.score).slice(0, limit);
  }
}

export class VectorStoreService {
  constructor() {
    this.useChroma = !process.env.RAG_FALLBACK_ENABLED || process.env.RAG_FALLBACK_ENABLED !== 'true';
    this.isInitialized = false;
    this.chroma = null;
    this.collection = null;
    this.inMemory = new InMemoryVectorStore();
  }

  async init() {
    if (this.isInitialized) return;

    if (this.useChroma && process.env.CHROMA_URL) {
      try {
        this.chroma = new ChromaClient({ path: process.env.CHROMA_URL });
        // Test connection
        await this.chroma.heartbeat();
        this.collection = await this.chroma.getOrCreateCollection({ name: 'careertwin_rag' });
        console.log('[VectorStore] Connected to ChromaDB successfully.');
      } catch (err) {
        console.warn('[VectorStore] ChromaDB connection failed. Falling back to InMemory.', err.message);
        this.useChroma = false;
      }
    } else {
      this.useChroma = false;
    }

    if (!this.useChroma) {
      console.log('[VectorStore] Using InMemory Mock Vector Store.');
    }
    
    this.isInitialized = true;
  }

  async addDocument(id, text, metadata = {}) {
    await this.init();
    
    if (this.useChroma) {
      const embedding = await embeddingService.generateEmbedding(text);
      await this.collection.add({
        ids: [id],
        embeddings: [embedding],
        metadatas: [metadata],
        documents: [text]
      });
    } else {
      await this.inMemory.add(id, text, metadata);
    }
  }

  async search(queryText, limit = 5) {
    await this.init();

    if (this.useChroma) {
      const queryEmbedding = await embeddingService.generateEmbedding(queryText);
      const results = await this.collection.query({
        queryEmbeddings: [queryEmbedding],
        nResults: limit
      });

      // Format Chroma output
      const formatted = [];
      if (results.documents[0]) {
        for (let i = 0; i < results.documents[0].length; i++) {
          formatted.push({
            id: results.ids[0][i],
            text: results.documents[0][i],
            metadata: results.metadatas[0][i],
            score: results.distances ? results.distances[0][i] : 0
          });
        }
      }
      return formatted;
    } else {
      return await this.inMemory.search(queryText, limit);
    }
  }
}

export default new VectorStoreService();
