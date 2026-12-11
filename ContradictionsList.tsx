'use client';

import { GitMerge, CheckCircle2, ArrowLeftRight } from 'lucide-react';
import type { Contradiction } from '@/types/analysis';

interface Props { items: Contradiction[]; }

export default function ContradictionsList({ items }: Props) {
  if (items.length === 0) {
    return (
      <div className="rounded-xl bg-[#111827] border border-[#1f2a45] p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-200">No contradictions detected</p>
          <p className="text-xs text-slate-500 mt-0.5">The client request does not contain conflicting statements.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2.5 animate-fade-up">
      {items.map((item) => (
        <div key={item.id} className="rounded-xl border border-orange-500/15 bg-orange-500/5 p-4">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-7 h-7 rounded-lg bg-orange-500/15 flex items-center justify-center flex-shrink-0">
              <GitMerge className="w-3.5 h-3.5 text-orange-400" />
            </div>
            <span className="text-sm font-semibold text-slate-100">Contradiction detected</span>
          </div>

          <div className="ml-[26px] space-y-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="rounded-lg bg-[#111827] border border-orange-500/15 p-3">
                <span className="text-[11px] font-semibold text-orange-300/70 uppercase tracking-wide block mb-1.5">Statement A</span>
                <p className="text-xs text-slate-300 italic leading-relaxed">&ldquo;{item.source_phrase_a}&rdquo;</p>
              </div>
              <div className="rounded-lg bg-[#111827] border border-orange-500/15 p-3">
                <span className="text-[11px] font-semibold text-orange-300/70 uppercase tracking-wide block mb-1.5">Statement B</span>
                <p className="text-xs text-slate-300 italic leading-relaxed">&ldquo;{item.source_phrase_b}&rdquo;</p>
              </div>
            </div>

            <div className="rounded-lg bg-[#111827] border border-[#1f2a45] px-3 py-2.5 flex items-start gap-2">
              <ArrowLeftRight className="w-3.5 h-3.5 text-orange-400 flex-shrink-0 mt-px" />
              <div>
                <span className="text-[11px] font-semibold text-orange-300/70 uppercase tracking-wide block mb-1">Why they conflict</span>
                <p className="text-xs text-slate-400 leading-relaxed">{item.why_conflict}</p>
              </div>
            </div>

            <div className="rounded-lg bg-violet-900/15 border border-violet-500/15 px-3 py-2.5">
              <span className="text-[11px] font-semibold text-violet-300/70 uppercase tracking-wide block mb-1">Resolve by asking</span>
              <p className="text-xs text-slate-300 leading-relaxed">{item.suggested_question}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
