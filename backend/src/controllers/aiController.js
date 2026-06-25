import llmProviderFactory from '../ai/providers/llmProviderFactory.js';
import intentRouterService from '../ai/intentRouterService.js';
import emotionAnalysisService from '../ai/emotionAnalysisService.js';
import personalityService from '../ai/personalityService.js';
import retrievalService from '../ai/rag/retrievalService.js';
import contextAssembler from '../ai/rag/contextAssembler.js';
import conversationMemoryService from '../services/memory/conversationMemoryService.js';

export const handleAiChat = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.query?.userId || 'mock-user-id';
    const { prompt, mode = 'COACH_MODE' } = req.body;

    // 1. Analyze Emotion & Intent
    const { emotion, confidence: emotionConfidence } = emotionAnalysisService.analyzeEmotion(prompt);
    const intent = intentRouterService.classifyIntent(prompt);

    // 2. Retrieve Context (RAG + Memory)
    const retrievalResult = await retrievalService.retrieveContext(userId, prompt, intent);
    const assembledPrompt = contextAssembler.assemble(prompt, retrievalResult);

    // 3. Generate Personality
    const systemInstruction = personalityService.getSystemInstruction(mode, emotion);

    // 4. Execute LLM
    const provider = llmProviderFactory.getProvider();
    const responseText = await provider.generate(assembledPrompt, systemInstruction);

    // 5. Memory Engine - Log Interaction asynchronously
    conversationMemoryService.logInteraction(userId, prompt, responseText, intent, emotion).catch(e => console.warn(e));

    // 6. Return Payload
    return res.status(200).json({
      success: true,
      data: {
        message: responseText,
        conversationMode: mode,
        avatarState: emotion,
        confidence: emotionConfidence,
        sources: retrievalResult.ragDocs.map(d => d.id),
        memoryUsed: retrievalResult.memories.map(m => m.id)
      }
    });

  } catch (error) {
    next(error);
  }
};

export const getAiMemory = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.query?.userId || 'mock-user-id';
    const result = await retrievalService.retrieveContext(userId, 'Retrieve all memory context', 'UNKNOWN');
    return res.status(200).json({ success: true, data: result.memories });
  } catch (error) {
    next(error);
  }
};

export const getAiContext = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.query?.userId || 'mock-user-id';
    const result = await retrievalService.retrieveContext(userId, 'Retrieve all RAG context', 'UNKNOWN');
    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};
