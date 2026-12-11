import { z } from 'zod';

export const ConfirmedRequirementSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  description: z.string().min(1),
  source_phrase: z.string().min(1),
  category: z.string().min(1),
});

export const UnclearRequirementSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  description: z.string().min(1),
  source_phrase: z.string().min(1),
  why_unclear: z.string().min(1),
  decision_needed: z.string().min(1),
  impact: z.string().min(1),
});

export const MissingInformationSchema = z.object({
  id: z.string(),
  decision: z.string().min(1),
  why_it_matters: z.string().min(1),
  impact: z.string().min(1),
  suggested_question: z.string().min(1),
});

export const VagueTermSchema = z.object({
  term: z.string().min(1),
  source_phrase: z.string().min(1),
  reason: z.string().min(1),
  // accept either field name the AI might return
  suggested_clarification: z.string().optional(),
  clarification: z.string().optional(),
  suggestion: z.string().optional(),
}).transform((v) => ({
  term: v.term,
  source_phrase: v.source_phrase,
  reason: v.reason,
  suggested_clarification: v.suggested_clarification ?? v.clarification ?? v.suggestion ?? 'Clarify the specific meaning.',
}));

export const ContradictionSchema = z.object({
  id: z.string(),
  statement_a: z.string().min(1),
  statement_b: z.string().min(1),
  source_phrase_a: z.string().min(1),
  source_phrase_b: z.string().min(1),
  why_conflict: z.string().min(1),
  suggested_question: z.string().min(1),
});

export const DeliverableSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  description: z.string().min(1),
  status: z.enum(['confirmed', 'to_be_confirmed']),
  related_requirement_ids: z.array(z.string()),
});

export const ClientQuestionSchema = z.object({
  id: z.string(),
  question: z.string().min(1),
  priority: z.enum(['high', 'medium', 'low']),
  related_item_id: z.string(),
  related_item_type: z.enum(['unclear', 'missing', 'vague']),
});

export const AnalysisResultSchema = z.object({
  summary: z.string().min(1),
  confirmed: z.array(ConfirmedRequirementSchema),
  unclear: z.array(UnclearRequirementSchema),
  missing: z.array(MissingInformationSchema),
  vague_terms: z.array(VagueTermSchema),
  contradictions: z.array(ContradictionSchema),
  deliverables: z.array(DeliverableSchema),
  client_questions: z.array(ClientQuestionSchema),
});

export type AnalysisResultSchemaType = z.infer<typeof AnalysisResultSchema>;

export const AnalyzeRequestSchema = z.object({
  original_request: z
    .string()
    .min(10, 'Request must be at least 10 characters')
    .max(5000, 'Request must be under 5000 characters'),
});

export const GenerateBriefRequestSchema = z.object({
  analysis: AnalysisResultSchema,
  original_request: z.string().min(1),
});

export const GenerateQuestionsRequestSchema = z.object({
  unclear: z.array(UnclearRequirementSchema),
  missing: z.array(MissingInformationSchema),
  vague_terms: z.array(VagueTermSchema),
  original_request: z.string().min(1),
});
