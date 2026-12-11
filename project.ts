import type { AnalysisResult } from './analysis';

export interface ProjectBriefSection {
  id: string;
  title: string;
  content: string;
  is_confirmed: boolean;
}

export interface ProjectBrief {
  project_title: string;
  project_overview: string;
  project_objectives: string[];
  confirmed_scope: string[];
  deliverables: string[];
  features: string[];
  constraints: string[];
  timeline: string;
  responsibilities: string[];
  acceptance_criteria: string[];
  open_decisions: string[];
}

export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  status: 'confirmed' | 'to_be_confirmed';
  related_requirement_ids: string[];
  checked: boolean;
}

export interface Project {
  id: string;
  user_id: string;
  project_title: string;
  original_request: string;
  analysis_result: AnalysisResult;
  project_brief: ProjectBrief | null;
  deliverables: ChecklistItem[];
  client_questions: ClientQuestionItem[];
  created_at: string;
  updated_at: string;
}

export interface ClientQuestionItem {
  id: string;
  question: string;
  priority: 'high' | 'medium' | 'low';
  related_item_id: string;
  related_item_type: string;
}
