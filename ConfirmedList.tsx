'use client';

import { CheckCircle2, Quote } from 'lucide-react';
import type { ConfirmedRequirement } from '@/types/analysis';
import { Badge } from '@/components/ui/badge';

interface Props { items: ConfirmedRequirement[]; }

export default function ConfirmedList({ items }: Props) {
  if (items.length === 0) {
    return (
      <div className="rounded-xl bg-[#0d1526] border border-[#1f2a45] p-8 text-center">
        <p className="text-sm text-slate-500">No confirmed requirements found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5 animate-fade-up">
      {items.map((item) => (
        <div key={item.id} className="rounded-xl border border-emerald-500/15 bg-emerald-500/5 p-4 hover:border-emerald-500/30 transition-all duration-200 group">
          {/* Title */}
          <div className="flex items-start justify-between gap-3 mb-2">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-px" />
              <h4 className="text-sm font-semibold text-slate-100">{item.title}</h4>
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <Badge variant="confirmed">Confirmed</Badge>
              {item.category && (
                <Badge variant="outline" className="capitalize">{item.category}</Badge>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-xs text-slate-400 leading-relaxed ml-6.5 mb-2.5 ml-[26px]">
            {item.description}
          </p>

          {/* Source evidence */}
          {item.source_phrase && (
            <div className={cn(
              'ml-[26px] flex items-start gap-2.5 rounded-lg px-3 py-2.5',
              item.source_verified !== false
                ? 'bg-emerald-900/15 border border-emerald-500/15'
                : 'bg-amber-900/10 border border-amber-500/15'
            )}>
              <Quote className={cn(
                'w-3.5 h-3.5 flex-shrink-0 mt-px',
                item.source_verified !== false ? 'text-emerald-400' : 'text-amber-400'
              )} />
              <div>
                <span className={cn(
                  'text-[11px] font-semibold uppercase tracking-wide block mb-1',
                  item.source_verified !== false ? 'text-emerald-400/70' : 'text-amber-400/70'
                )}>
                  {item.source_verified !== false ? 'Source evidence' : 'Approximate match'}
                </span>
                <span className="text-xs text-slate-300 italic leading-relaxed">
                  &ldquo;{item.source_phrase}&rdquo;
                </span>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
