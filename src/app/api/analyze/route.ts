import { NextRequest, NextResponse } from 'next/server';
import { callAIWithProvider, getConfiguredProviders } from '@/lib/ai/provider';
import { ANALYSIS_SYSTEM_PROMPT, ANALYSIS_USER_PROMPT } from '@/lib/ai/prompts';
import { AnalysisResultSchema, AnalyzeRequestSchema } from '@/lib/validation/schemas';
import { verifySourcePhrase } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = AnalyzeRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message ?? 'Invalid request' },
        { status: 400 }
      );
    }

    const { original_request } = parsed.data;

    if (getConfiguredProviders().length === 0) {
      return NextResponse.json(
        {
          error: 'No AI provider configured. Add GROQ_API_KEY or OPENAI_API_KEY to your .env.local file.',
          setup_required: true,
        },
        { status: 503 }
      );
    }

    const aiResult = await callAIWithProvider(ANALYSIS_SYSTEM_PROMPT, ANALYSIS_USER_PROMPT(original_request));
    const rawResponse = aiResult.text;
    const provider = aiResult.provider;

    // Strip markdown code fences if present
    const cleaned = rawResponse
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/```\s*$/i, '')
      .trim();

    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(cleaned);
    } catch {
      console.error('[analyze] JSON parse failed. Raw response:', rawResponse.slice(0, 500));
      return NextResponse.json(
        { error: 'AI returned an unreadable response. Please try again.' },
        { status: 500 }
      );
    }

    const validated = AnalysisResultSchema.safeParse(parsedJson);
    if (!validated.success) {
      console.error('[analyze] Zod validation errors:', JSON.stringify(validated.error.errors, null, 2));

      // Attempt a soft repair: fill in defaults for optional/missing arrays
      const raw = parsedJson as Record<string, unknown>;
      const repaired = {
        summary: (raw.summary as string) ?? 'Analysis complete.',
        confirmed: Array.isArray(raw.confirmed) ? raw.confirmed : [],
        unclear: Array.isArray(raw.unclear) ? raw.unclear : [],
        missing: Array.isArray(raw.missing) ? raw.missing : [],
        vague_terms: Array.isArray(raw.vague_terms) ? raw.vague_terms : [],
        contradictions: Array.isArray(raw.contradictions) ? raw.contradictions : [],
        deliverables: Array.isArray(raw.deliverables) ? raw.deliverables : [],
        client_questions: Array.isArray(raw.client_questions) ? raw.client_questions : [],
      };

      const revalidated = AnalysisResultSchema.safeParse(repaired);
      if (!revalidated.success) {
        console.error('[analyze] Repair also failed:', JSON.stringify(revalidated.error.errors, null, 2));
        return NextResponse.json(
          { error: 'AI response did not match the expected structure. Please try again.' },
          { status: 500 }
        );
      }

      return buildSuccessResponse(revalidated.data, original_request, provider);
    }

    return buildSuccessResponse(validated.data, original_request, provider);

  } catch (err: unknown) {
    console.error('[analyze] Unhandled error:', err);
    const message = err instanceof Error ? err.message : 'Unknown error';

    if (message.includes('API_KEY') || message.includes('not configured') || message.includes('No AI provider')) {
      return NextResponse.json({ error: message, setup_required: true }, { status: 503 });
    }

    if (message.includes('rate limit') || message.includes('429')) {
      return NextResponse.json(
        { error: 'AI provider rate limit reached. Please wait a moment and try again.' },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: 'Something went wrong while analyzing your request. Please try again.' },
      { status: 500 }
    );
  }
}

function buildSuccessResponse(
  result: ReturnType<typeof AnalysisResultSchema.parse>,
  original_request: string,
  provider: string
) {
  // Verify source phrases exist in original text
  const confirmedVerified = result.confirmed.map((item) => ({
    ...item,
    source_verified: verifySourcePhrase(original_request, item.source_phrase),
  }));
  const unclearVerified = result.unclear.map((item) => ({
    ...item,
    source_verified: verifySourcePhrase(original_request, item.source_phrase),
  }));

  return NextResponse.json({
    success: true,
    data: { ...result, confirmed: confirmedVerified, unclear: unclearVerified },
    original_request,
    provider,
  });
}
