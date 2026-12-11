'use client';

import { useState } from 'react';
import {
  Sparkles,
  Save,
  RotateCcw,
  Loader2,
  CheckCircle2,
  AlertCircle,
  FileText,
  ArrowUpRight,
} from 'lucide-react';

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
    status,
    originalRequest,
    analysis,
    projectBrief,
    checklist,
    questions,
    error,
    setupRequired,
    analyze,
    generateBrief,
    regenerateQuestions,
    updateBrief,
    updateChecklist,
    updateQuestions,
    reset,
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

    try {
      await generateBrief();
    } catch (err) {
      setBriefError(
        err instanceof Error ? err.message : 'Brief generation failed.'
      );
    } finally {
      setGeneratingBrief(false);
    }
  };

  const handleRegenQuestions = async () => {
    setRegenLoading(true);

    try {
      await regenerateQuestions();
    } finally {
      setRegenLoading(false);
    }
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

      if (res.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } catch {
      // Save failure is handled silently to preserve existing behavior.
    } finally {
      setSaving(false);
    }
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

      if (y > 270) {
        doc.addPage();
        y = 20;
      }
    };

    addLine(`PROJECT BRIEF: ${projectBrief.project_title}`, 16, true);
    y += 4;

    addLine('Project Overview', 13, true);
    addLine(projectBrief.project_overview);
    y += 2;

    addLine('Objectives', 13, true);
    projectBrief.project_objectives.forEach((o) => addLine(`• ${o}`));
    y += 2;

    addLine('Deliverables', 13, true);
    projectBrief.deliverables.forEach((d) => addLine(`• ${d}`));
    y += 2;

    addLine('Features', 13, true);
    projectBrief.features.forEach((f) => addLine(`• ${f}`));
    y += 2;

    addLine('Timeline', 13, true);
    addLine(projectBrief.timeline);
    y += 2;

    addLine('Acceptance Criteria', 13, true);
    projectBrief.acceptance_criteria.forEach((a) => addLine(`• ${a}`));
    y += 2;

    addLine('Open Decisions', 13, true);
    projectBrief.open_decisions.forEach((o) => addLine(`• ${o}`));

    doc.save(
      `brief-${projectBrief.project_title.toLowerCase().replace(/\s+/g, '-')}.pdf`
    );
  };

  const tabs: { key: Tab; label: string; count: number }[] = analysis
    ? [
        { key: 'confirmed', label: 'Clear', count: analysis.confirmed.length },
        { key: 'unclear', label: 'Unclear', count: analysis.unclear.length },
        { key: 'missing', label: 'Missing', count: analysis.missing.length },
        { key: 'vague', label: 'Vague Terms', count: analysis.vague_terms.length },
        {
          key: 'contradictions',
          label: 'Contradictions',
          count: analysis.contradictions.length,
        },
      ]
    : [];

  const glassCard =
    'rounded-3xl border border-white/80 bg-white/75 shadow-[0_12px_40px_rgba(64,54,110,0.07)] backdrop-blur-xl';

  return (
    <main className="mx-auto w-full max-w-5xl space-y-7 px-4 py-7 sm:px-6 sm:py-10 lg:px-8">

      {/* Page heading */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-violet-700">
          <span className="flex h-7 w-7 items-center justify-center rounded-xl border border-violet-100 bg-violet-50">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          AI-powered requirement clarification
        </div>

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-[42px]">
              Turn vague ideas into
              <span className="block bg-gradient-to-r from-violet-700 via-indigo-600 to-blue-600 bg-clip-text text-transparent">
                clear project briefs.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              Paste your client&apos;s message. BriefReady identifies what&apos;s
              clear, what&apos;s missing, and what needs clarification.
            </p>
          </div>

          {status === 'done' && (
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {user && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSave}
                  disabled={saving}
                  className="gap-2 rounded-xl border-violet-200 bg-white/80 text-slate-700 shadow-sm hover:bg-violet-50"
                >
                  {saving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : saved ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  {saved ? 'Saved!' : 'Save project'}
                </Button>
              )}

              <Button
                variant="ghost"
                size="sm"
                onClick={reset}
                className="gap-2 rounded-xl text-slate-500 hover:bg-white hover:text-slate-900"
              >
                <RotateCcw className="h-4 w-4" />
                New brief
              </Button>
            </div>
          )}
        </div>
      </header>

      {/* Request input */}
      <RequestInput
        onAnalyze={analyze}
        isAnalyzing={status === 'analyzing'}
        error={error}
        setupRequired={setupRequired}
      />

      {/* AI setup */}
      {setupRequired && (
        <section
          id="setup"
          className="animate-fade-up rounded-3xl border border-amber-200 bg-amber-50/80 p-5 shadow-sm sm:p-6"
        >
          <div className="mb-3 flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-amber-700" />
            <h3 className="text-sm font-semibold text-amber-950">
              AI provider setup required
            </h3>
          </div>

          <p className="mb-4 text-sm leading-6 text-amber-900/80">
            Add at least one AI key to{' '}
            <code className="rounded-md bg-amber-100 px-1.5 py-0.5 font-mono text-xs">
              .env.local
            </code>{' '}
            (priority: Groq → Gemini → OpenAI).
          </p>

          <pre className="overflow-x-auto rounded-2xl border border-amber-200 bg-white/80 p-4 text-xs leading-6 text-slate-700">
{`# Fastest & free (recommended)
GROQ_API_KEY=your_key_here

# Or Google Gemini
GEMINI_API_KEY=your_key_here`}
          </pre>

          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            <a
              href="https://console.groq.com/keys"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 hover:text-violet-900"
            >
              Get free Groq key <ArrowUpRight className="h-3 w-3" />
            </a>

            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 hover:text-violet-900"
            >
              Get free Gemini key <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </section>
      )}

      {/* Analysis results */}
      {status === 'done' && analysis && (
        <section className="animate-fade-up space-y-5">

          {/* AI summary */}
          <div className={cn(glassCard, 'p-5 sm:p-6')}>
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-indigo-100 text-violet-700">
                <Sparkles className="h-4 w-4" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-violet-700">
                  AI analysis
                </p>
                <p className="text-sm leading-7 text-slate-700">
                  {analysis.summary}
                </p>
              </div>
            </div>
          </div>

          {/* Summary cards */}
          <SummaryCards
            analysis={analysis}
            activeTab={activeTab}
            onTabChange={(t) => setActiveTab(t as Tab)}
          />

          {/* Detailed analysis */}
          <div className={cn(glassCard, 'overflow-hidden')}>
            <div className="border-b border-violet-100/80 px-4 pt-3 sm:px-5">
              <div className="scrollbar-hide flex gap-1 overflow-x-auto">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={cn(
                      'mb-[-1px] flex shrink-0 items-center gap-2 border-b-2 px-3 py-3.5 text-xs font-semibold transition-all sm:px-4',
                      activeTab === tab.key
                        ? 'border-violet-600 text-violet-800'
                        : 'border-transparent text-slate-500 hover:border-violet-200 hover:text-slate-800'
                    )}
                  >
                    {tab.label}

                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums',
                        activeTab === tab.key
                          ? 'bg-violet-100 text-violet-800'
                          : 'bg-slate-100 text-slate-500'
                      )}
                    >
                      {tab.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 sm:p-6">
              {activeTab === 'confirmed' && (
                <ConfirmedList items={analysis.confirmed} />
              )}

              {activeTab === 'unclear' && (
                <UnclearList items={analysis.unclear} />
              )}

              {activeTab === 'missing' && (
                <MissingList items={analysis.missing} />
              )}

              {activeTab === 'vague' && (
                <VagueTermsList items={analysis.vague_terms} />
              )}

              {activeTab === 'contradictions' && (
                <ContradictionsList items={analysis.contradictions} />
              )}
            </div>
          </div>

          {/* Generate brief */}
          {!projectBrief && (
            <div className="relative overflow-hidden rounded-3xl border border-violet-200/80 bg-gradient-to-br from-violet-50 via-white to-blue-50 p-5 shadow-[0_12px_40px_rgba(91,72,170,0.08)] sm:p-6">
              <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-violet-200/30 blur-3xl" />

              <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div className="max-w-lg">
                  <div className="mb-2 flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                      <FileText className="h-4 w-4" />
                    </div>

                    <h3 className="text-base font-bold text-slate-900">
                      Generate project brief
                    </h3>
                  </div>

                  <p className="text-sm leading-6 text-slate-500">
                    Turn this analysis into an editable project brief,
                    deliverables checklist, and client questions.
                  </p>

                  {briefError && (
                    <div className="mt-3 flex items-center gap-2 text-xs text-red-600">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      {briefError}
                    </div>
                  )}
                </div>

                <Button
                  onClick={handleGenerateBrief}
                  disabled={generatingBrief}
                  className="shrink-0 gap-2 rounded-xl bg-gradient-to-r from-violet-700 to-indigo-600 px-5 text-white shadow-lg shadow-violet-200 transition hover:from-violet-800 hover:to-indigo-700"
                >
                  {generatingBrief ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Generate brief
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}

          {/* Generated brief */}
          {projectBrief && (
            <>
              <BriefEditor
                brief={projectBrief}
                onUpdate={updateBrief}
                onExportPDF={handleExportPDF}
              />

              {checklist.length > 0 && (
                <DeliverableChecklist
                  items={checklist}
                  onUpdate={updateChecklist}
                />
              )}
            </>
          )}

          {/* Client questions */}
          {questions.length > 0 && (
            <ClientQuestions
              questions={questions}
              onUpdate={updateQuestions}
              onRegenerate={handleRegenQuestions}
              isRegenerating={regenLoading}
            />
          )}

          {/* Guest account prompt */}
          {!user && (
            <div className={cn(glassCard, 'p-5 sm:p-6')}>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Want to save your brief?
                  </p>

                  <p className="mt-1 text-xs leading-6 text-slate-500">
                    Create a free account to save and revisit your project briefs.
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a href="/login">
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-xl border-violet-200 bg-white text-slate-700"
                    >
                      Sign in
                    </Button>
                  </a>

                  <a href="/signup">
                    <Button
                      size="sm"
                      className="rounded-xl bg-violet-700 text-white hover:bg-violet-800"
                    >
                      Sign up free
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
