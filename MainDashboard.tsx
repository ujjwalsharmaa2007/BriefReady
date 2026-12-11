'use client';

import { useState } from 'react';
import { Sparkles, Save, RotateCcw, Loader2, CheckCircle2, AlertCircle, FileText } from 'lucide-react';
import RequestInput from '@/components/request-input/RequestInput';
import SummaryCards from '@/components/analysis/SummaryCards';
import ConfirmedList from '@/components/analysis/ConfirmedList';
import UnclearList from '@/components/analysis/UnclearList';
import MissingList from '@/components/analysis/MissingList';
import VagueTermsList from '@/components/analysis/VagueTermsList';
import ContradictionsList from '@/components/analysis/ContradictionsList';
import BriefEditor from '@/components/brief-editor/BriefEditor';
import DeliverableChecklist from '@/components/deliverables/DeliverableChecklist';
import ClientQuestions from '@/components/client-questions/ClientQuestions';
import { Button } from '@/components/ui/button';
import { useAnalysis } from '@/hooks/useAnalysis';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';

type Tab = 'confirmed' | 'unclear' | 'missing' | 'vague' | 'contradictions';

export default function MainDashboard() {
  const { user } = useAuth();
  const {
    status, originalRequest, analysis, projectBrief, checklist, questions,
    error, setupRequired, analyze, generateBrief, regenerateQuestions,
    updateBrief, updateChecklist, updateQuestions, reset,
  } = useAnalysis();

  const [activeTab, setActiveTab] = useState<Tab>('confirmed');
  const [generatingBrief, setGeneratingBrief] = useState(false);
  const [briefError, setBriefError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [regenLoading, setRegenLoading] = useState(false);

  const handleGenerateBrief = async () => {
    setGeneratingBrief(true);
    setBriefError(null);
    try { await generateBrief(); }
    catch (err) { setBriefError(err instanceof Error ? err.message : 'Brief generation failed.'); }
    finally { setGeneratingBrief(false); }
  };

  const handleRegenQuestions = async () => {
    setRegenLoading(true);
    await regenerateQuestions();
    setRegenLoading(false);
  };

  const handleSave = async () => {
    if (!user || !analysis) return;
    setSaving(true);
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project_title: projectBrief?.project_title || 'Untitled Project',
          original_request: originalRequest,
          analysis_result: analysis,
          project_brief: projectBrief,
          deliverables: checklist,
          client_questions: questions,
        }),
      });
      if (res.ok) { setSaved(true); setTimeout(() => setSaved(false), 3000); }
    } catch { /* silent */ }
    finally { setSaving(false); }
  };

  const handleExportPDF = async () => {
    if (!projectBrief) return;
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF();
    let y = 20;
    const addLine = (text: string, size = 11, bold = false) => {
      doc.setFontSize(size);
      doc.setFont('helvetica', bold ? 'bold' : 'normal');
      const lines = doc.splitTextToSize(text, 170);
      doc.text(lines, 20, y);
      y += lines.length * (size * 0.5) + 4;
      if (y > 270) { doc.addPage(); y = 20; }
    };
    addLine(`PROJECT BRIEF: ${projectBrief.project_title}`, 16, true); y += 4;
    addLine('Project Overview', 13, true); addLine(projectBrief.project_overview); y += 2;
    addLine('Objectives', 13, true); projectBrief.project_objectives.forEach((o) => addLine(`• ${o}`)); y += 2;
    addLine('Deliverables', 13, true); projectBrief.deliverables.forEach((d) => addLine(`• ${d}`)); y += 2;
    addLine('Features', 13, true); projectBrief.features.forEach((f) => addLine(`• ${f}`)); y += 2;
    addLine('Timeline', 13, true); addLine(projectBrief.timeline); y += 2;
    addLine('Acceptance Criteria', 13, true); projectBrief.acceptance_criteria.forEach((a) => addLine(`• ${a}`)); y += 2;
    addLine('Open Decisions', 13, true); projectBrief.open_decisions.forEach((o) => addLine(`• ${o}`));
    doc.save(`brief-${projectBrief.project_title.toLowerCase().replace(/\s+/g, '-')}.pdf`);
  };

  const tabs: { key: Tab; label: string; count: number }[] = analysis ? [
    { key: 'confirmed',      label: 'Clear',         count: analysis.confirmed.length },
    { key: 'unclear',        label: 'Unclear',        count: analysis.unclear.length },
    { key: 'missing',        label: 'Missing',        count: analysis.missing.length },
    { key: 'vague',          label: 'Vague Terms',    count: analysis.vague_terms.length },
    { key: 'contradictions', label: 'Contradictions', count: analysis.contradictions.length },
  ] : [];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5">

      {/* ── Page header ─────────────────────────────────── */}
      <div className="relative">
        <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest flex items-center gap-1.5 mb-2">
          <Sparkles className="w-3 h-3" />
          AI-Powered Requirement Clarification
        </p>
        <h1 className="text-2xl sm:text-[28px] font-bold text-white leading-tight">
          Paste your client&apos;s message,{' '}
          <span className="gradient-text">and let AI do the clarity</span>{' '}
          for you ✨
        </h1>
        <p className="text-sm text-slate-500 mt-2">
          BriefReady identifies what&apos;s clear, what&apos;s missing, and what needs clarification.
        </p>

        {/* Action buttons when analysis is done */}
        {status === 'done' && (
          <div className="absolute right-0 top-0 flex items-center gap-2">
            {user && (
              <Button variant="outline" size="sm" onClick={handleSave} disabled={saving} className="gap-1.5 text-xs">
                {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  : saved ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  : <Save className="w-3.5 h-3.5" />}
                {saved ? 'Saved!' : 'Save'}
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={reset} className="gap-1.5 text-xs">
              <RotateCcw className="w-3.5 h-3.5" />
              New Brief
            </Button>
          </div>
        )}
      </div>

      {/* ── Request input ───────────────────────────────── */}
      <RequestInput
        onAnalyze={analyze}
        isAnalyzing={status === 'analyzing'}
        error={error}
        setupRequired={setupRequired}
      />

      {/* ── Setup instructions ──────────────────────────── */}
      {setupRequired && (
        <div id="setup" className="rounded-2xl bg-amber-500/5 border border-amber-500/20 p-5 animate-fade-up">
          <h3 className="text-sm font-semibold text-amber-300 mb-3 flex items-center gap-2">
            ⚙️ AI Provider Setup Required
          </h3>
          <p className="text-xs text-slate-300 mb-3 leading-relaxed">
            Add at least one AI key to <code className="bg-[#1a2035] px-1.5 py-0.5 rounded text-emerald-400">.env.local</code>{' '}
            (priority: Groq → Gemini → OpenAI):
          </p>
          <pre className="bg-[#0b0f1e] border border-[#1f2a45] rounded-xl p-4 text-xs text-emerald-400 overflow-x-auto leading-relaxed">
{`# Fastest & free (recommended)
GROQ_API_KEY=your_key_here

# Or Google Gemini (also free)
GEMINI_API_KEY=your_key_here`}
          </pre>
          <div className="flex flex-wrap gap-4 mt-3">
            <a href="https://console.groq.com/keys" target="_blank" rel="noopener noreferrer"
              className="text-xs font-medium text-violet-400 hover:text-violet-300 transition-colors">
              🔑 Get free Groq key →
            </a>
            <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer"
              className="text-xs font-medium text-violet-400 hover:text-violet-300 transition-colors">
              🔑 Get free Gemini key →
            </a>
          </div>
        </div>
      )}

      {/* ── Analysis results ────────────────────────────── */}
      {status === 'done' && analysis && (
        <div className="space-y-4 animate-fade-up">

          {/* AI summary banner */}
          <div className="rounded-2xl bg-[#111827] border border-[#1f2a45] px-5 py-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-lg bg-violet-500/15 flex items-center justify-center flex-shrink-0 mt-px">
                <Sparkles className="w-3.5 h-3.5 text-violet-400" />
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{analysis.summary}</p>
            </div>
          </div>

          {/* Summary cards */}
          <SummaryCards analysis={analysis} activeTab={activeTab} onTabChange={(t) => setActiveTab(t as Tab)} />

          {/* Detail tabs panel */}
          <div className="rounded-2xl bg-[#111827] border border-[#1f2a45] overflow-hidden">
            {/* Tab strip */}
            <div className="flex overflow-x-auto scrollbar-hide border-b border-[#1f2a45]">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-3 text-xs font-medium whitespace-nowrap transition-all duration-150 border-b-2 -mb-px flex-shrink-0',
                    activeTab === tab.key
                      ? 'border-violet-500 text-violet-300'
                      : 'border-transparent text-slate-500 hover:text-slate-300 hover:bg-[#161d30]'
                  )}
                >
                  {tab.label}
                  <span className={cn(
                    'px-1.5 py-0.5 rounded-full text-[10px] font-bold tabular-nums',
                    activeTab === tab.key ? 'bg-violet-500/20 text-violet-300' : 'bg-[#1a2035] text-slate-600'
                  )}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="p-4">
              {activeTab === 'confirmed'      && <ConfirmedList items={analysis.confirmed} />}
              {activeTab === 'unclear'        && <UnclearList items={analysis.unclear} />}
              {activeTab === 'missing'        && <MissingList items={analysis.missing} />}
              {activeTab === 'vague'          && <VagueTermsList items={analysis.vague_terms} />}
              {activeTab === 'contradictions' && <ContradictionsList items={analysis.contradictions} />}
            </div>
          </div>

          {/* Generate Brief CTA */}
          {!projectBrief && (
            <div className="rounded-2xl bg-gradient-to-br from-violet-900/20 to-indigo-900/10 border border-violet-500/20 p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <FileText className="w-4 h-4 text-violet-400" />
                    <h3 className="text-sm font-semibold text-white">Generate Project Brief</h3>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Create an editable brief, deliverables checklist, and client questions from this analysis.
                  </p>
                  {briefError && (
                    <div className="flex items-center gap-1.5 mt-2">
                      <AlertCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                      <span className="text-xs text-red-300">{briefError}</span>
                    </div>
                  )}
                </div>
                <Button onClick={handleGenerateBrief} disabled={generatingBrief} className="gap-2 flex-shrink-0 shadow-lg shadow-violet-900/30">
                  {generatingBrief
                    ? <><Loader2 className="w-4 h-4 animate-spin" /> Generating...</>
                    : <><Sparkles className="w-4 h-4" /> Generate Brief</>}
                </Button>
              </div>
            </div>
          )}

          {/* Brief + Checklist */}
          {projectBrief && (
            <>
              <BriefEditor brief={projectBrief} onUpdate={updateBrief} onExportPDF={handleExportPDF} />
              {checklist.length > 0 && (
                <DeliverableChecklist items={checklist} onUpdate={updateChecklist} />
              )}
            </>
          )}

          {/* Questions */}
          {questions.length > 0 && (
            <ClientQuestions
              questions={questions}
              onUpdate={updateQuestions}
              onRegenerate={handleRegenQuestions}
              isRegenerating={regenLoading}
            />
          )}

          {/* Guest save nudge */}
          {!user && (
            <div className="rounded-2xl bg-[#111827] border border-[#1f2a45] p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white">Want to save your brief?</p>
                <p className="text-xs text-slate-400 mt-0.5">Create a free account to save and revisit your project briefs.</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <a href="/login"><Button variant="outline" size="sm" className="text-xs">Sign In</Button></a>
                <a href="/signup"><Button size="sm" className="text-xs">Sign Up Free</Button></a>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
