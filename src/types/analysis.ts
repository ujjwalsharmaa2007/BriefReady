export interface ConfirmedRequirement {
  id: string;
  title: string;
  description: string;
  source_phrase: string;
  category: string;
  source_verified?: boolean;
}

export interface UnclearRequirement {
  id: string;
  title: string;
  description: string;
  source_phrase: string;
  why_unclear: string;
  decision_needed: string;
  impact: string;
  source_verified?: boolean;
}

export interface MissingInformation {
  id: string;
  decision: string;
  why_it_matters: string;
  impact: string;
  suggested_question: string;
}

export interface VagueTerm {
  term: string;
  source_phrase: string;
  reason: string;
  suggested_clarification: string;
}

export interface Contradiction {
  id: string;
  statement_a: string;
  statement_b: string;
  source_phrase_a: string;
  source_phrase_b: string;
  why_conflict: string;
  suggested_question: string;
}

export interface Deliverable {
  id: string;
  title: string;
  description: string;
  status: 'confirmed' | 'to_be_confirmed';
  related_requirement_ids: string[];
}

export interface ClientQuestion {
  id: string;
  question: string;
  priority: 'high' | 'medium' | 'low';
  related_item_id: string;
  related_item_type: 'unclear' | 'missing' | 'vague';
}

export interface AnalysisResult {
  summary: string;
  confirmed: ConfirmedRequirement[];
  unclear: UnclearRequirement[];
  missing: MissingInformation[];
  vague_terms: VagueTerm[];
  contradictions: Contradiction[];
  deliverables: Deliverable[];
  client_questions: ClientQuestion[];
}

export interface AnalysisResponse {
  success: boolean;
  data?: AnalysisResult;
  error?: string;
  original_request: string;
}
