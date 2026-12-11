import { callGroq, isGroqConfigured } from './groq';
import { callOpenAI, isOpenAIConfigured } from './openai';

export type AIProvider = 'groq' | 'openai';

const providers = [
  { name: 'groq' as const, configured: isGroqConfigured, call: callGroq },
  { name: 'openai' as const, configured: isOpenAIConfigured, call: callOpenAI },
];

export function getConfiguredProviders(): AIProvider[] {
  return providers
    .filter((provider) => provider.configured())
    .map((provider) => provider.name);
}

export async function callAIWithProvider(
  systemPrompt: string,
  userPrompt: string
): Promise<{ text: string; provider: AIProvider }> {
  const available = providers.filter((provider) => provider.configured());

  if (available.length === 0) {
    throw new Error(
      'No AI provider configured. Add GROQ_API_KEY or OPENAI_API_KEY to your .env.local file.'
    );
  }

  let lastError: unknown;

  for (const provider of available) {
    try {
      console.log(`[AI Provider] Trying ${provider.name}...`);
      const text = await provider.call(systemPrompt, userPrompt);
      console.log(`[AI Provider] ${provider.name} succeeded`);
      return { text, provider: provider.name };
    } catch (error) {
      console.error(`[AI Provider] ${provider.name} failed:`, error);
      lastError = error;
    }
  }

  throw lastError ?? new Error('All AI providers failed.');
}

export async function callAI(
  systemPrompt: string,
  userPrompt: string
): Promise<string> {
  const result = await callAIWithProvider(systemPrompt, userPrompt);
  return result.text;
}
