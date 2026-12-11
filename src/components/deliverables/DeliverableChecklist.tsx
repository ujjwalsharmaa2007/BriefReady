'use client';

import { useState } from 'react';
import { CheckSquare, Square, Plus, Trash2, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ChecklistItem } from '@/types/project';
import { generateId, cn } from '@/lib/utils';

interface Props {
  items: ChecklistItem[];
  onUpdate: (items: ChecklistItem[]) => void;
}

export default function DeliverableChecklist({ items, onUpdate }: Props) {
  const [copied, setCopied] = useState(false);
  const [newItem, setNewItem] = useState('');

  const toggle = (id: string) =>
    onUpdate(items.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item)));

  const del = (id: string) => onUpdate(items.filter((item) => item.id !== id));

  const add = () => {
    if (!newItem.trim()) return;
    onUpdate([...items, {
      id: generateId('chk'),
      title: newItem.trim(),
      description: '',
      status: 'to_be_confirmed',
      related_requirement_ids: [],
      checked: false,
    }]);
    setNewItem('');
  };

  const copyList = async () => {
    const text = items.map((i) => `[${i.checked ? 'x' : ' '}] ${i.title}`).join('\n');
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const done = items.filter((i) => i.checked).length;

  return (
    <div className="rounded-2xl bg-[#111827] border border-[#1f2a45] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#1f2a45]">
        <div>
          <h3 className="text-sm font-semibold text-slate-100">Deliverables Checklist</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {done}/{items.length} complete
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={copyList} className="gap-1.5 text-xs">
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied!' : 'Copy'}
        </Button>
      </div>

      {/* Progress bar */}
      {items.length > 0 && (
        <div className="px-5 pt-3">
          <div className="h-1 bg-[#1a2035] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full transition-all duration-500"
              style={{ width: `${items.length > 0 ? (done / items.length) * 100 : 0}%` }}
            />
          </div>
        </div>
      )}

      {/* Items */}
      <div className="p-4 space-y-1.5">
        {items.length === 0 && (
          <p className="text-sm text-slate-600 text-center py-4">No deliverables yet.</p>
        )}

        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => toggle(item.id)}
            className={cn(
              'flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all duration-150 group',
              item.checked
                ? 'bg-emerald-500/8 border-emerald-500/15'
                : 'bg-[#0d1526] border-[#1f2a45] hover:border-[#2a3a5c]'
            )}
          >
            <div className="flex-shrink-0 mt-0.5">
              {item.checked
                ? <CheckSquare className="w-4 h-4 text-emerald-400" />
                : <Square className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-colors" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className={cn('text-sm leading-snug', item.checked ? 'line-through text-slate-600' : 'text-slate-200')}>
                {item.title}
              </p>
              {item.description && (
                <p className="text-xs text-slate-600 mt-0.5">{item.description}</p>
              )}
            </div>
            <div className="flex items-center gap-2 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
              <span className={cn(
                'text-[10px] font-semibold px-2 py-0.5 rounded-full hidden sm:inline',
                item.status === 'confirmed'
                  ? 'bg-emerald-500/15 text-emerald-300'
                  : 'bg-amber-500/15 text-amber-300'
              )}>
                {item.status === 'confirmed' ? 'Confirmed' : 'TBC'}
              </span>
              <button
                onClick={() => del(item.id)}
                className="p-1 text-slate-700 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all rounded"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}

        {/* Add new */}
        <div className="flex items-center gap-2 pt-2">
          <input
            className="flex-1 bg-[#0d1526] border border-[#1f2a45] rounded-xl px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 outline-none focus:border-violet-500/40 transition-colors"
            placeholder="Add a deliverable..."
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && add()}
          />
          <Button variant="outline" size="sm" onClick={add} disabled={!newItem.trim()} className="h-9 px-3">
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
