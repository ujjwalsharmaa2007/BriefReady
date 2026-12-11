import { NextRequest, NextResponse } from 'next/server';
import { callAI } from '@/lib/ai/provider';
import { QUESTIONS_SYSTEM_PROMPT, QUESTIONS_USER_PROMPT } from '@/lib/ai/prompts';
import { GenerateQuestionsRequestSchema } from '@/lib/validation/schemas';
import { z } from 'zod';

const QuestionsArraySchema = z.array(
  z.object({
    id: z.string(),
    question: z.string(),
    priority: z.enum(['high', 'medium', 'low']),
    related_item_id: z.string(),
    related_item_type: z.enum(['unclear', 'missing', 'vague']),
  })
);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = GenerateQuestionsRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message ?? 'Invalid request' },
        { status: 400 }
      );
    }

    const { unclear, missing, vague_terms, original_request } = parsed.data;

    const dataStr = JSON.stringify({ unclear, missing, vague_terms, original_request }, null, 2);
    const rawResponse = await callAI(QUESTIONS_SYSTEM_PROMPT, QUESTIONS_USER_PROMPT(dataStr));

    let parsedJson: unknown;
    try {
      const cleaned = rawResponse.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      parsedJson = JSON.parse(cleaned);
      // Handle both array and {questions: [...]} shapes
      if (!Array.isArray(parsedJson) && typeof parsedJson === 'object' && parsedJson !== null) {
        const obj = parsedJson as Record<string, unknown>;
        if (Array.isArray(obj.questions)) parsedJson = obj.questions;
        else if (Array.isArray(obj.client_questions)) parsedJson = obj.client_questions;
      }
    } catch {
      return NextResponse.json(
        { error: 'AI returned an invalid response. Please try again.' },
        { status: 500 }
      );
    }

    const validated = QuestionsArraySchema.safeParse(parsedJson);
    if (!validated.success) {
      return NextResponse.json(
        { error: 'Question generation failed. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: validated.data });
  } catch (err) {
    console.error('[generate-questions] Error:', err);
    return NextResponse.json(
      { error: 'Failed to generate questions. Please try again.' },
      { status: 500 }
    );
  }
}
