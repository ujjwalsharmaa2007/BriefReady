'use client';

import { useState } from 'react';
import { FileText, Edit3, Copy, Download, Check, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ProjectBrief } from '@/types/project';
import { cn } from '@/lib/utils';

interface BriefEditorProps {
  brief: ProjectBrief;
  onUpdate: (brief: ProjectBrief) => void;
  onExportPDF?: () => void;
}

const TBC_VALUES = ['to be confirmed', 'to be clarified', 'not specified'];
const isTBC = (val: string) => TBC_VALUES.some((t) => val?.toLowerCase().includes(t));

export default function BriefEditor({ brief, onUpdate, onExportPDF }: BriefEditorProps) {
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [local, setLocal] = useState<ProjectBrief>(brief);

  const save = () => { onUpdate(local); setEditing(false); };
  const cancel = () => { setLocal(brief); setEditing(false); };

  const copyBrief = async () => {
    const lines: string[] = [
      `PROJECT BRIEF: ${brief.project_title}`,
      '',
      'OVERVIEW',
      brief.project_overview,
      '',
      'OBJECTIVES',
      ...brief.project_objectives.map((o) => `  - ${o}`),
      '',
      'DELIVERABLES',
      ...brief.deliverables.map((d) => `  - ${d}`),
      '',
      'TIMELINE',
      `  ${brief.timeline}`,
      '',
      'OPEN DECISIONS',
      ...brief.open_decisions.map((o) => `  - ${o}`),
    ];
    await navigator.clipboard.writeText(lines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const updateArr = (key: keyof ProjectBrief, i: number, val: string) => {
    const arr = [...(local[key] as string[])];
    arr[i] = val;
    setLocal({ ...local, [key]: arr });
  };
  const addArr = (key: keyof ProjectBrief) =>
    setLocal({ ...local, [key]: [...(local[key] as string[]), ''] });
  const removeArr = (key: keyof ProjectBrief, i: number) =>
    setLocal({ ...local, [key]: (local[key] as string[]).filter((_, idx) => idx !== i) });

  const mainSections: { key: keyof ProjectBrief; label: string; type: 'text' | 'list' }[] = [
    { key: 'project_overview',    label: 'Project Overview',    type: 'text' },
    { key: 'project_objectives',  label: 'Objectives',          type: 'list' },
    { key: 'confirmed_scope',     label: 'Confirmed Scope',     type: 'list' },
    { key: 'deliverables',        label: 'Deliverables',        type: 'list' },
    { key: 'features',            label: 'Features',            type: 'list' },
    { key: 'acceptance_criteria', label: 'Acceptance Criteria', type: 'list' },
    { key: 'open_decisions',      label: 'Open Decisions',      type: 'list' },
  ];

  const sideSections: { key: keyof ProjectBrief; label: string; type: 'text' | 'list' }[] = [
    { key: 'timeline',         label: 'Timeline',         type: 'text' },
    { key: 'constraints',      label: 'Constraints',      type: 'list' },
    { key: 'responsibilities', label: 'Responsibilities', type: 'list' },
  ];

  const display = editing ? local : brief;

  const renderText = (key: keyof ProjectBrief, val: string) =>
    editing ? (
      <textarea
        className="w-full bg-[#0d1526] border border-[#1f2a45] rounded-xl px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-violet-500/50 resize-none min-h-[70px] leading-relaxed"
        value={val}
        onChange={(e) => setLocal({ ...local, [key]: e.target.value })}
      />
    ) : (
      <p className={cn('text-sm leading-relaxed', isTBC(val) ? 'text-amber-400/60 italic' : 'text-slate-300')}>
        {val}
      </p>
    );

  const renderList = (key: keyof ProjectBrief, items: string[]) => (
    <ul className="space-y-1.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2">
          <span className="text-violet-400 text-xs mt-1 flex-shrink-0">+</span>
          {editing ? (
            <div className="flex-1 flex items-center gap-2">
              <input
                className="flex-1 bg-[#0d1526] border border-[#1f2a45] rounded-lg px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-violet-500/40"
                value={item}
                onChange={(e) => updateArr(key, i, e.target.value)}
              />
              <button onClick={() => removeArr(key, i)} className="text-slate-600 hover:text-red-400 transition-colors flex-shrink-0">
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <span className={cn('text-sm leading-relaxed', isTBC(item) ? 'text-amber-400/60 italic' : 'text-slate-300')}>
              {item}
            </span>
          )}
        </li>
      ))}
      {editing && (
        <li>
          <button onClick={() => addArr(key)} className="flex items-center gap-1 text-xs text-violet-400 hover:text-violet-300 ml-5 transition-colors mt-1">
            <Plus className="w-3 h-3" />
            Add item
          </button>
        </li>
      )}
    </ul>
  );

  return (
    <div className="rounded-2xl bg-[#111827] border border-[#1f2a45] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#1f2a45]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
            <FileText className="w-4 h-4 text-violet-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-100">Project Brief</h3>
            <p className="text-xs text-slate-500">{editing ? 'Editing...' : 'Generated from confirmed data only'}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {!editing ? (
            <>
              <Button variant="ghost" size="sm" onClick={copyBrief} className="gap-1.5 text-xs">
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'Copy'}
              </Button>
              {onExportPDF && (
                <Button variant="ghost" size="sm" onClick={onExportPDF} className="gap-1.5 text-xs">
                  <Download className="w-3.5 h-3.5" />
                  Export PDF
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={() => { setLocal(brief); setEditing(true); }} className="gap-1.5 text-xs">
                <Edit3 className="w-3.5 h-3.5" />
                Edit
              </Button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={cancel} className="text-xs">Cancel</Button>
              <Button size="sm" onClick={save} className="text-xs">Save changes</Button>
            </div>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        {/* Title */}
        <div className="mb-5">
          {editing ? (
            <input
              className="text-xl font-bold text-white bg-transparent border-b-2 border-violet-500/40 pb-1 w-full outline-none focus:border-violet-400 transition-colors"
              value={local.project_title}
              onChange={(e) => setLocal({ ...local, project_title: e.target.value })}
            />
          ) : (
            <h2 className="text-xl font-bold text-white">{brief.project_title}</h2>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Main content */}
          <div className="lg:col-span-3 space-y-5">
            {mainSections.map(({ key, label, type }) => {
              const val = display[key];
              return (
                <div key={key as string}>
                  <h4 className="text-[11px] font-bold text-violet-400 uppercase tracking-widest mb-2.5">{label}</h4>
                  {type === 'text' ? renderText(key, val as string) : renderList(key, val as string[])}
                </div>
              );
            })}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2">
            <div className="rounded-xl bg-[#0d1526] border border-[#1f2a45] p-4 space-y-4">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Key Details</h4>
              {sideSections.map(({ key, label, type }) => {
                const val = display[key];
                return (
                  <div key={key as string}>
                    <h5 className="text-[11px] font-bold text-violet-400 uppercase tracking-widest mb-1.5">{label}</h5>
                    {type === 'text' ? (
                      editing ? (
                        <textarea
                          className="w-full bg-[#111827] border border-[#1f2a45] rounded-lg px-2.5 py-2 text-xs text-slate-200 outline-none focus:border-violet-500/40 resize-none min-h-[50px]"
                          value={val as string}
                          onChange={(e) => setLocal({ ...local, [key]: e.target.value })}
                        />
                      ) : (
                        <p className={cn('text-xs leading-relaxed', isTBC(val as string) ? 'text-amber-400/60 italic' : 'text-slate-300')}>
                          {val as string}
                        </p>
                      )
                    ) : (
                      <ul className="space-y-1">
                        {(val as string[]).map((item, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-violet-400/50 text-[10px] mt-1 flex-shrink-0">+</span>
                            {editing ? (
                              <div className="flex-1 flex items-center gap-1">
                                <input
                                  className="flex-1 bg-[#111827] border border-[#1f2a45] rounded px-2 py-1 text-xs text-slate-200 outline-none"
                                  value={item}
                                  onChange={(e) => updateArr(key, i, e.target.value)}
                                />
                                <button onClick={() => removeArr(key, i)} className="text-slate-600 hover:text-red-400 flex-shrink-0">
                                  <Trash2 className="w-2.5 h-2.5" />
                                </button>
                              </div>
                            ) : (
                              <span className={cn('text-xs leading-relaxed', isTBC(item) ? 'text-amber-400/60 italic' : 'text-slate-400')}>
                                {item}
                              </span>
                            )}
                          </li>
                        ))}
                        {editing && (
                          <li>
                            <button onClick={() => addArr(key)} className="text-xs text-violet-400 hover:text-violet-300 ml-3 mt-0.5">
                              + Add
                            </button>
                          </li>
                        )}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
