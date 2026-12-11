'use client';

import { useState } from 'react';
import { MessageSquare, Copy, Check, Trash2, RefreshCw, Edit3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ClientQuestionItem } from '@/types/project';

interface Props {
  questions: ClientQuestionItem[];
  onUpdate: (q: ClientQuestionItem[]) => void;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

const priorityStyle = {
  high:   { dot: 'bg-red-400',   badge: 'bg-red-500/15 text-red-300 ring-1 ring-red-500/20',   num: 'bg-red-500/15 text-red-300' },
  medium: { dot: 'bg-amber-400', badge: 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/20', num: 'bg-amber-500/15 text-amber-300' },
  low:    { dot: 'bg-blue-400',  badge: 'bg-blue-500/15 text-blue-300 ring-1 ring-blue-500/20',  num: 'bg-blue-500/15 text-blue-300' },
};

export default function ClientQuestions({ questions, onUpdate, onRegenerate, isRegenerating }: Props) {
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  const sorted = [...questions].sort((a, b) => {
    const order = { high: 0, medium: 1, low: 2 };
    return order[a.priority] - order[b.priority];
  });

  const copyAll = async () => {
    const text = sorted.map((q, i) => `${i + 1}. ${q.question}`).join('\n');
    await navigator.clipboard.writeText(text);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const copyAsMessage = async () => {
    const lines = [
      'Hi! Before we start, I have a few quick questions:',
      '',
      ...sorted.map((q, i) => `${i + 1}. ${q.question}`),
      '',
      'Thanks in advance!',
    ];
    await navigator.clipboard.writeText(lines.join('\n'));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const copyOne = async (q: ClientQuestionItem) => {
    await navigator.clipboard.writeText(q.question);
    setCopiedId(q.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const startEdit = (q: ClientQuestionItem) => {
    setEditingId(q.id);
    setEditText(q.question);
  };

  const saveEdit = (id: string) => {
    onUpdate(questions.map((q) => (q.id === id ? { ...q, question: editText } : q)));
    setEditingId(null);
  };

  const del = (id: string) => onUpdate(questions.filter((q) => q.id !== id));

  return (
    <div className="rounded-2xl bg-[#111827] border border-[#1f2a45] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#1f2a45]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#1a2035] border border-[#1f2a45] flex items-center justify-center">
            <MessageSquare className="w-4 h-4 text-slate-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-100">Questions to Ask</h3>
            <p className="text-xs text-slate-500">{questions.length} prioritised questions for your client</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {onRegenerate && (
            <Button variant="ghost" size="sm" onClick={onRegenerate} disabled={isRegenerating} className="gap-1.5 text-xs">
              <RefreshCw className={`w-3.5 h-3.5 ${isRegenerating ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Regenerate</span>
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={copyAsMessage} className="gap-1.5 text-xs hidden sm:flex">
            <MessageSquare className="w-3.5 h-3.5" />
            As message
          </Button>
          <Button variant="outline" size="sm" onClick={copyAll} className="gap-1.5 text-xs">
            {copiedAll ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            Copy All
          </Button>
        </div>
      </div>

      {/* Questions list */}
      <div className="p-4 space-y-2">
        {sorted.length === 0 ? (
          <p className="text-sm text-slate-500 text-center py-6">No questions generated.</p>
        ) : (
          sorted.map((q, i) => {
            const style = priorityStyle[q.priority];
            return (
              <div
                key={q.id}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-[#0d1526] border border-[#1f2a45] hover:border-[#2a3a5c] transition-all duration-150 group"
              >
                {/* Number badge */}
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5 ${style.num}`}>
                  {i + 1}
                </div>

                {/* Question text */}
                <div className="flex-1 min-w-0">
                  {editingId === q.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        className="flex-1 bg-[#111827] border border-violet-500/40 rounded-lg px-3 py-1.5 text-sm text-slate-200 outline-none"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') saveEdit(q.id);
                          if (e.key === 'Escape') setEditingId(null);
                        }}
                        autoFocus
                      />
                      <Button size="sm" onClick={() => saveEdit(q.id)} className="h-7 text-xs px-2.5">Save</Button>
                      <Button variant="ghost" size="sm" onClick={() => setEditingId(null)} className="h-7 text-xs px-2">Cancel</Button>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-200 leading-relaxed">{q.question}</p>
                  )}
                </div>

                {/* Priority + actions */}
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize hidden sm:inline-flex ${style.badge}`}>
                    {q.priority}
                  </span>
                  <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => startEdit(q)} className="p-1.5 text-slate-600 hover:text-slate-200 rounded-lg hover:bg-[#1a2035] transition-colors">
                      <Edit3 className="w-3 h-3" />
                    </button>
                    <button onClick={() => copyOne(q)} className="p-1.5 text-slate-600 hover:text-slate-200 rounded-lg hover:bg-[#1a2035] transition-colors">
                      {copiedId === q.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    </button>
                    <button onClick={() => del(q.id)} className="p-1.5 text-slate-600 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-colors">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
