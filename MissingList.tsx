'use client';

import { AlertTriangle, MessageSquare, Zap } from 'lucide-react';
import type { MissingInformation } from '@/types/analysis';
import { Badge } from '@/components/ui/badge';

interface Props { items: MissingInformation[]; }

export default function MissingList({ items }: Props) {
  if (items.length === 0) {
    return (
      <div className="rounded-xl bg-[#0d1526] border border-[#1f2a45] p-8 text-center">
        <p className="text-sm text-slate-500">No missing information detected.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5 animate-fade-up">
      {items.map((item) => (
        <div key={item.id} className="rounded-xl border border-amber-500/15 bg-amber-500/5 p-4 hover:border-amber-500/25 transition-all duration-200">
          {/* Title */}
          <div className="flex items-start justify-between gap-3 mb-1.5">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-px" />
              <h4 className="text-sm font-semibold text-slate-100">{item.decision}</h4>
            </div>
            <Badge variant="unclear">Missing</Badge>
          </div>

          {/* Not specified label */}
          <p className="text-[11px] font-medium text-amber-500/60 italic ml-[26px] mb-3">
            Not specified in the request
          </p>

          {/* Details */}
          <div className="ml-[26px] grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2.5">
            <div className="rounded-lg bg-[#111827] border border-[#1f2a45] p-3">
              <span className="text-[11px] font-semibold text-amber-300 uppercase tracking-wide block mb-1.5">Why it matters</span>
              <p className="text-xs text-slate-400 leading-relaxed">{item.why_it_matters}</p>
            </div>
            <div className="rounded-lg bg-[#111827] border border-[#1f2a45] p-3">
              <div className="flex items-center gap-1.5 mb-1.5">
                <Zap className="w-3 h-3 text-blue-400" />
                <span className="text-[11px] font-semibold text-blue-300 uppercase tracking-wide">Impact</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{item.impact}</p>
            </div>
          </div>

          {item.suggested_question && (
            <div className="ml-[26px] rounded-lg bg-violet-900/15 border border-violet-500/15 px-3 py-2.5 flex items-start gap-2.5">
              <MessageSquare className="w-3.5 h-3.5 text-violet-400 flex-shrink-0 mt-px" />
              <div>
                <span className="text-[11px] font-semibold text-violet-300 uppercase tracking-wide block mb-1">Suggested question</span>
                <p className="text-xs text-slate-300 leading-relaxed italic">&ldquo;{item.suggested_question}&rdquo;</p>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
