'use client';

import { Eye, ArrowRight } from 'lucide-react';
import type { VagueTerm } from '@/types/analysis';

interface Props { items: VagueTerm[]; }

export default function VagueTermsList({ items }: Props) {
  if (items.length === 0) {
    return (
      <div className="rounded-xl bg-[#0d1526] border border-[#1f2a45] p-8 text-center">
        <p className="text-sm text-slate-500">No vague terms detected.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5 animate-fade-up">
      {items.map((item, i) => (
        <div key={i} className="rounded-xl border border-purple-500/15 bg-purple-500/5 p-4 hover:border-purple-500/25 transition-all duration-200">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-7 h-7 rounded-lg bg-purple-500/15 flex items-center justify-center flex-shrink-0">
              <Eye className="w-3.5 h-3.5 text-purple-400" />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-semibold text-slate-100">
                &ldquo;{item.term}&rdquo;
              </span>
              <span className="text-[11px] text-purple-400/70 font-medium bg-purple-500/10 px-2 py-0.5 rounded-full">vague term</span>
            </div>
          </div>

          <div className="ml-[26px] space-y-2">
            <div className="rounded-lg bg-[#111827] border border-[#1f2a45] px-3 py-2.5">
              <span className="text-[11px] font-semibold text-purple-300/70 uppercase tracking-wide block mb-1">In context</span>
              <span className="text-xs text-slate-300 italic">&ldquo;{item.source_phrase}&rdquo;</span>
            </div>

            <div className="rounded-lg bg-[#111827] border border-[#1f2a45] px-3 py-2.5">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide block mb-1">Why vague</span>
              <span className="text-xs text-slate-400 leading-relaxed">{item.reason}</span>
            </div>

            <div className="rounded-lg bg-violet-900/15 border border-violet-500/15 px-3 py-2.5 flex items-start gap-2">
              <ArrowRight className="w-3.5 h-3.5 text-violet-400 flex-shrink-0 mt-px" />
              <div>
                <span className="text-[11px] font-semibold text-violet-300/70 uppercase tracking-wide block mb-1">Ask instead</span>
                <span className="text-xs text-slate-300 leading-relaxed">{item.suggested_clarification}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
