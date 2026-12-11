import { callGemini, isGeminiConfigured } from './gemini';
import { callOpenAI, isOpenAIConfigured } from './openai';
import { callGroq, isGroqConfigured } from './groq';

export type AIProvider = 'gemini' | 'openai' | 'groq';

/**
 * Provider priority order:
 *   1. Groq  — if GROQ_API_KEY is set (fastest, free tier available)
 *   2. Gemini — if GEMINI_API_KEY is set
 *   3. OpenAI — if OPENAI_API_KEY is set
 *
 * Each provider is tried in order. If one fails and the next is configured,
 * it falls through automatically. The app never crashes just because one
 * provider is missing.
 */
export async function callAI(systemPrompt: string, userPrompt: string): Promise<string> {
  const providers: Array<{ name: AIProvider; configured: boolean; call: () => Promise<string> }> = [
    {
      name: 'groq',
      configured: isGroqConfigured(),
      call: () => callGroq(systemPrompt, userPrompt),
    },
    {
      name: 'gemini',
      configured: isGeminiConfigured(),
      call: () => callGemini(systemPrompt, userPrompt),
    },
    {
      name: 'openai',
      configured: isOpenAIConfigured(),
      call: () => callOpenAI(systemPrompt, userPrompt),
    },
  ];

  const available = providers.filter((p) => p.configured);

  if (available.length === 0) {
    throw new Error(
      'No AI provider configured. Add at least one of: GROQ_API_KEY, GEMINI_API_KEY, or OPENAI_API_KEY to your .env.local file.'
    );
  }

  let lastError: unknown;

  for (const provider of available) {
    try {
      console.log(`[AI Provider] Trying ${provider.name}...`);
      const result = await provider.call();
      console.log(`[AI Provider] ✓ ${provider.name} succeeded`);
      return result;
    } catch (err) {
      console.error(`[AI Provider] ✗ ${provider.name} failed:`, err);
      lastError = err;
      // Continue to next provider
    }
  }

  throw lastError ?? new Error('All AI providers failed.');
}

export function getActiveProvider(): AIProvider | null {
  if (isGroqConfigured()) return 'groq';
  if (isGeminiConfigured()) return 'gemini';
  if (isOpenAIConfigured()) return 'openai';
  return null;
}

export function getConfiguredProviders(): AIProvider[] {
  const providers: AIProvider[] = [];
  if (isGroqConfigured()) providers.push('groq');
  if (isGeminiConfigured()) providers.push('gemini');
  if (isOpenAIConfigured()) providers.push('openai');
  return providers;
}
