'use client';

import { useState, useCallback } from 'react';
import type { AnalysisResult } from '@/types/analysis';
import type { ProjectBrief, ChecklistItem, ClientQuestionItem } from '@/types/project';

export interface AnalysisState {
  status: 'idle' | 'analyzing' | 'done' | 'error';
  originalRequest: string;
  analysis: AnalysisResult | null;
  projectBrief: ProjectBrief | null;
  checklist: ChecklistItem[];
  questions: ClientQuestionItem[];
  error: string | null;
  setupRequired: boolean;
}

const initialState: AnalysisState = {
  status: 'idle',
  originalRequest: '',
  analysis: null,
  projectBrief: null,
  checklist: [],
  questions: [],
  error: null,
  setupRequired: false,
};

export function useAnalysis() {
  const [state, setState] = useState<AnalysisState>(initialState);

  const analyze = useCallback(async (request: string) => {
    setState((s) => ({ ...s, status: 'analyzing', error: null, setupRequired: false }));
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ original_request: request }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setState((s) => ({
          ...s,
          status: 'error',
          error: json.error ?? 'Analysis failed.',
          setupRequired: json.setup_required ?? false,
        }));
        return;
      }
      setState((s) => ({
        ...s,
        status: 'done',
        originalRequest: request,
        analysis: json.data,
        // Reset downstream results
        projectBrief: null,
        checklist: [],
        questions: json.data.client_questions ?? [],
      }));
    } catch {
      setState((s) => ({
        ...s,
        status: 'error',
        error: 'Network error. Please check your connection and try again.',
      }));
    }
  }, []);

  const generateBrief = useCallback(async () => {
    if (!state.analysis) return;
    try {
      const res = await fetch('/api/generate-brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ analysis: state.analysis, original_request: state.originalRequest }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error ?? 'Brief generation failed.');
      }
      const brief: ProjectBrief = json.data;
      // Build checklist from deliverables
      const checklist: ChecklistItem[] = (state.analysis.deliverables ?? []).map((d, i) => ({
        id: d.id ?? `chk-${i}`,
        title: d.title,
        description: d.description,
        status: d.status,
        related_requirement_ids: d.related_requirement_ids,
        checked: d.status === 'confirmed',
      }));
      setState((s) => ({ ...s, projectBrief: brief, checklist }));
      return brief;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Brief generation failed.';
      throw new Error(msg);
    }
  }, [state.analysis, state.originalRequest]);

  const regenerateQuestions = useCallback(async () => {
    if (!state.analysis) return;
    try {
      const res = await fetch('/api/generate-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          unclear: state.analysis.unclear,
          missing: state.analysis.missing,
          vague_terms: state.analysis.vague_terms,
          original_request: state.originalRequest,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.error);
      setState((s) => ({ ...s, questions: json.data }));
    } catch (err) {
      console.error('Regenerate questions failed:', err);
    }
  }, [state.analysis, state.originalRequest]);

  const updateBrief = useCallback((brief: ProjectBrief) => {
    setState((s) => ({ ...s, projectBrief: brief }));
  }, []);

  const updateChecklist = useCallback((checklist: ChecklistItem[]) => {
    setState((s) => ({ ...s, checklist }));
  }, []);

  const updateQuestions = useCallback((questions: ClientQuestionItem[]) => {
    setState((s) => ({ ...s, questions }));
  }, []);

  const reset = useCallback(() => {
    setState(initialState);
  }, []);

  return {
    ...state,
    analyze,
    generateBrief,
    regenerateQuestions,
    updateBrief,
    updateChecklist,
    updateQuestions,
    reset,
  };
}
