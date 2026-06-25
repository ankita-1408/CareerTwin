import GeminiProvider from './geminiProvider.js';
import OpenRouterProvider from './openRouterProvider.js';

export class LLMProviderFactory {
  /**
   * Retrieves the requested LLM provider.
   * @param {string} providerName - 'gemini' or 'openrouter'
   */
  static getProvider(providerName = 'gemini') {
    switch (providerName.toLowerCase()) {
      case 'openrouter':
        return new OpenRouterProvider();
      case 'gemini':
      default:
        return new GeminiProvider();
    }
  }
}

export default LLMProviderFactory;
