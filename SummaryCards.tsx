'use client';

import { CheckCircle2, AlertTriangle, HelpCircle } from 'lucide-react';
import type { AnalysisResult } from '@/types/analysis';
import { cn } from '@/lib/utils';

interface SummaryCardsProps {
  analysis: AnalysisResult;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function SummaryCards({ analysis, activeTab, onTabChange }: SummaryCardsProps) {
  const cards = [
    {
      key: 'confirmed',
      label: 'Clear',
      subtitle: 'Requirements that are well defined.',
      count: analysis.confirmed.length,
      Icon: CheckCircle2,
      iconColor: 'text-emerald-400',
      iconBg: 'bg-emerald-500/15',
      countBg: 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/20',
      border: 'border-[#1f2a45]',
      activeBorder: 'border-emerald-500/40',
      activeBg: 'bg-emerald-500/5',
      dotColor: 'bg-emerald-400',
      items: analysis.confirmed.slice(0, 3).map((c) => c.title),
    },
    {
      key: 'missing',
      label: 'Missing',
      subtitle: 'Key details not provided.',
      count: analysis.missing.length,
      Icon: AlertTriangle,
      iconColor: 'text-amber-400',
      iconBg: 'bg-amber-500/15',
      countBg: 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/20',
      border: 'border-[#1f2a45]',
      activeBorder: 'border-amber-500/40',
      activeBg: 'bg-amber-500/5',
      dotColor: 'bg-amber-400',
      items: analysis.missing.slice(0, 3).map((m) => m.decision),
    },
    {
      key: 'unclear',
      label: 'Unclear',
      subtitle: 'Ambiguous or vague requests.',
      count: analysis.unclear.length,
      Icon: HelpCircle,
      iconColor: 'text-red-400',
      iconBg: 'bg-red-500/15',
      countBg: 'bg-red-500/15 text-red-300 ring-1 ring-red-500/20',
      border: 'border-[#1f2a45]',
      activeBorder: 'border-red-500/40',
      activeBg: 'bg-red-500/5',
      dotColor: 'bg-red-400',
      items: analysis.unclear.slice(0, 3).map((u) => u.title),
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {cards.map((card) => {
        const { Icon } = card;
        const isActive = activeTab === card.key;
        return (
          <button
            key={card.key}
            onClick={() => onTabChange(card.key)}
            className={cn(
              'text-left rounded-2xl border p-4 transition-all duration-200 hover:shadow-lg group',
              'bg-[#111827]',
              isActive ? `${card.activeBorder} ${card.activeBg}` : `${card.border} hover:border-[#2a3a5c]`
            )}
          >
            {/* Title row */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5">
                <div className={cn('w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0', card.iconBg)}>
                  <Icon className={cn('w-3.5 h-3.5', card.iconColor)} />
                </div>
                <span className="font-semibold text-sm text-slate-100">{card.label}</span>
              </div>
              <span className={cn('text-xs font-bold px-2 py-0.5 rounded-full', card.countBg)}>
                {card.count}
              </span>
            </div>

            {/* Subtitle */}
            <p className="text-xs text-slate-500 mb-3 ml-9">{card.subtitle}</p>

            {/* Item list */}
            {card.items.length > 0 && (
              <ul className="space-y-1.5 ml-1">
                {card.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', card.dotColor)} />
                    <span className="text-xs text-slate-400 truncate">{item}</span>
                  </li>
                ))}
                {card.count > 3 && (
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-slate-600" />
                    <span className="text-xs text-slate-600">+{card.count - 3} more</span>
                  </li>
                )}
              </ul>
            )}

            {card.items.length === 0 && (
              <p className="text-xs text-slate-600 ml-1 italic">None detected</p>
            )}
          </button>
        );
      })}
    </div>
  );
}
