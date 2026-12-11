'use client';

import { HelpCircle, Quote, Lightbulb, Zap } from 'lucide-react';
import type { UnclearRequirement } from '@/types/analysis';
import { Badge } from '@/components/ui/badge';

interface Props { items: UnclearRequirement[]; }

export default function UnclearList({ items }: Props) {
  if (items.length === 0) {
    return (
      <div className="rounded-xl bg-[#0d1526] border border-[#1f2a45] p-8 text-center">
        <p className="text-sm text-slate-500">No unclear requirements detected.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5 animate-fade-up">
      {items.map((item) => (
        <div key={item.id} className="rounded-xl border border-red-500/15 bg-red-500/5 p-4 hover:border-red-500/25 transition-all duration-200">
          {/* Title */}
          <div className="flex items-start justify-between gap-3 mb-2">
            <div className="flex items-center gap-2.5">
              <HelpCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-px" />
              <h4 className="text-sm font-semibold text-slate-100">{item.title}</h4>
            </div>
            <Badge variant="missing">Unclear</Badge>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed ml-[26px] mb-3">{item.description}</p>

          {/* Source */}
          {item.source_phrase && (
            <div className="ml-[26px] flex items-start gap-2.5 rounded-lg bg-red-900/10 border border-red-500/15 px-3 py-2.5 mb-3">
              <Quote className="w-3.5 h-3.5 text-red-300 flex-shrink-0 mt-px" />
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wide text-red-400/70 block mb-1">Source phrase</span>
                <span className="text-xs text-slate-300 italic">&ldquo;{item.source_phrase}&rdquo;</span>
              </div>
            </div>
          )}

          {/* Details grid */}
          <div className="ml-[26px] grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2.5">
            <div className="rounded-lg bg-[#111827] border border-[#1f2a45] p-3">
              <div className="flex items-center gap-1.5 mb-1.5">
                <Lightbulb className="w-3 h-3 text-amber-400" />
                <span className="text-[11px] font-semibold text-amber-300 uppercase tracking-wide">Why unclear</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{item.why_unclear}</p>
            </div>
            <div className="rounded-lg bg-[#111827] border border-[#1f2a45] p-3">
              <div className="flex items-center gap-1.5 mb-1.5">
                <Zap className="w-3 h-3 text-blue-400" />
                <span className="text-[11px] font-semibold text-blue-300 uppercase tracking-wide">Impact</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{item.impact}</p>
            </div>
          </div>

          {item.decision_needed && (
            <div className="ml-[26px] rounded-lg bg-violet-900/15 border border-violet-500/15 px-3 py-2.5">
              <span className="text-[11px] font-semibold text-violet-300 uppercase tracking-wide block mb-1">Decision needed</span>
              <p className="text-xs text-slate-300 leading-relaxed">{item.decision_needed}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
