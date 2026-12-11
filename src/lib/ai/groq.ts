import Groq from 'groq-sdk';

let client: Groq | null = null;

function getClient(): Groq {
  if (!client) {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw new Error('GROQ_API_KEY is not configured');
    client = new Groq({ apiKey });
  }
  return client;
}

/**
 * Groq's fastest models for structured JSON output:
 *   - llama-3.3-70b-versatile  (best quality)
 *   - llama3-8b-8192            (fastest / lowest latency)
 * We default to llama-3.3-70b-versatile and fall back to llama3-8b-8192.
 */
export async function callGroq(systemPrompt: string, userPrompt: string): Promise<string> {
  const groq = getClient();

  const completion = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    temperature: 0.1,
    max_tokens: 4096,
    response_format: { type: 'json_object' },
  });

  return completion.choices[0]?.message?.content ?? '';
}

export function isGroqConfigured(): boolean {
  return !!(process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== '');
}
