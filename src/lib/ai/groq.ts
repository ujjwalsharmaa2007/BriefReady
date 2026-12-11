import Groq from 'groq-sdk';

let client: Groq | null = null;

function getClient(): Groq {
  if (!client) {
    const apiKey = process.env.GROQ_API_KEY?.trim();
    if (!apiKey) throw new Error('GROQ_API_KEY is not configured');
    client = new Groq({ apiKey });
  }
  return client;
}

export async function callGroq(
  systemPrompt: string,
  userPrompt: string
): Promise<string> {
  const groq = getClient();

  const completion = await groq.chat.completions.create({
    model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    max_completion_tokens: 4096,
    response_format: { type: 'json_object' },
  });

  return completion.choices[0]?.message?.content ?? '';
}

export function isGroqConfigured(): boolean {
  return Boolean(process.env.GROQ_API_KEY?.trim());
}
