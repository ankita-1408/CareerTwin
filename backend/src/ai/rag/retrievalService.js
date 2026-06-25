import vectorStoreService from './vectorStoreService.js';
import memoryRetrievalService from '../../services/memory/memoryRetrievalService.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class RetrievalService {
  /**
   * Orchestrates multi-source retrieval (RAG Vectors + Graph Memory).
   */
  async retrieveContext(userId, prompt, intent) {
    let ragDocs = [];
    let memories = [];

    // 1. Vector Search for Career Guidance / Resources
    if (['ROADMAP_HELP', 'SKILL_GAP_QUERY', 'RESOURCE_QUERY', 'CAREER_GUIDANCE'].includes(intent)) {
      ragDocs = await vectorStoreService.search(prompt, 3);
    }

    // 2. Exact Graph Retrieval for Personalization
    if (['CAREER_GUIDANCE', 'INTERVIEW_PREP', 'GENERAL_CHAT'].includes(intent) || intent === 'UNKNOWN') {
      memories = await memoryRetrievalService.getRelevantMemories(userId, prompt, 3);
    }

    // 3. Always pull last few conversation turns
    const recentInteractions = await memoryRetrievalService.getRecentInteractions(userId, 3);

    // 4. Inject Resume context
    const latestResume = await prisma.resume.findFirst({
      where: { userId },
      orderBy: { version: 'desc' },
      include: { analysis: true }
    });

    return {
      ragDocs,
      memories,
      recentInteractions: recentInteractions.reverse(), // chronological
      resumeContext: latestResume ? {
        parsedData: latestResume.parsedData,
        analysis: latestResume.analysis
      } : null
    };
  }
}

export default new RetrievalService();
