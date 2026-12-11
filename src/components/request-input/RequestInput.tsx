'use client';

import { useState } from 'react';
import { Sparkles, X, Lightbulb, Loader2, AlertCircle, ExternalLink, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const EXAMPLE_REQUEST =
  'I need a modern e-commerce website for my clothing brand. It should include product listings, shopping cart, and payment integration. Make it simple and deliver it ASAP. The design should be attractive and user-friendly.';

const MAX_CHARS = 5000;

interface RequestInputProps {
  onAnalyze: (request: string) => void;
  isAnalyzing: boolean;
  error: string | null;
  setupRequired?: boolean;
}

export default function RequestInput({ onAnalyze, isAnalyzing, error, setupRequired }: RequestInputProps) {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (trimmed.length < 10 || isAnalyzing) return;
    onAnalyze(trimmed);
  };

  const isOverLimit = text.length > MAX_CHARS;
  const canSubmit = text.trim().length >= 10 && !isOverLimit && !isAnalyzing;

  return (
    <div className={cn(
      'rounded-2xl border transition-all duration-200',
      isAnalyzing
        ? 'bg-[#111827] border-violet-500/30 shadow-lg shadow-violet-900/10'
        : error
        ? 'bg-[#111827] border-red-500/30'
        : 'bg-[#111827] border-[#1f2a45] hover:border-[#2a3a5c]'
    )}>

      {/* ── Header ─────────────────────────────── */}
      <div className="flex items-center gap-3 px-5 pt-4 pb-3">
        <div className="w-7 h-7 rounded-lg bg-[#1a2035] border border-[#1f2a45] flex items-center justify-center flex-shrink-0">
          <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
        </div>
        <span className="text-sm font-semibold text-slate-200">Client Message</span>
      </div>

      {/* ── Textarea ───────────────────────────── */}
      <div className="px-5 pb-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder='e.g. "Hey, can you make a logo for my brand? Also add some social media posts and a website..."'
          disabled={isAnalyzing}
          rows={5}
          onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleSubmit(); }}
          className={cn(
            'w-full bg-transparent text-sm text-slate-200 placeholder:text-slate-600',
            'resize-none outline-none border-none ring-0',
            'leading-relaxed',
            isAnalyzing && 'opacity-60 cursor-not-allowed'
          )}
        />
      </div>

      {/* ── Toolbar ────────────────────────────── */}
      <div className="flex items-center justify-between px-5 py-3 border-t border-[#1f2a45]">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setText(EXAMPLE_REQUEST)}
            disabled={isAnalyzing}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-violet-400 hover:text-violet-300 hover:bg-violet-500/10 rounded-lg transition-colors disabled:opacity-40"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            Load example
          </button>

          {text && (
            <button
              onClick={() => setText('')}
              disabled={isAnalyzing}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-slate-500 hover:text-slate-300 hover:bg-[#1a2035] rounded-lg transition-colors disabled:opacity-40"
            >
              <X className="w-3.5 h-3.5" />
              Clear
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          {text.length > 0 && (
            <span className={cn(
              'text-xs tabular-nums',
              isOverLimit ? 'text-red-400 font-medium' : text.length > MAX_CHARS * 0.8 ? 'text-amber-400' : 'text-slate-600'
            )}>
              {text.length.toLocaleString()}/{MAX_CHARS.toLocaleString()}
            </span>
          )}

          <Button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="gap-2 h-9 px-4 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium rounded-xl shadow-md shadow-violet-900/30"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Analysing...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Analyse Brief</span>
                <span className="opacity-70">→</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {/* ── Progress bar (analyzing) ────────────── */}
      {isAnalyzing && (
        <div className="px-5 pb-4">
          <div className="flex items-center gap-3 mb-2.5">
            <Loader2 className="w-4 h-4 text-violet-400 animate-spin flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-violet-300">Understanding your project requirements...</p>
              <p className="text-xs text-slate-500 mt-0.5">AI is analyzing the client message • This may take a few seconds</p>
            </div>
          </div>
          <div className="h-0.5 bg-[#1f2a45] rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-violet-600 to-violet-400 rounded-full animate-progress" />
          </div>
        </div>
      )}

      {/* ── Error state ─────────────────────────── */}
      {error && !isAnalyzing && (
        <div className="mx-5 mb-4 flex items-start gap-3 bg-red-500/8 border border-red-500/20 rounded-xl px-4 py-3">
          <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
          <div className="min-w-0">
            <p className="text-sm font-medium text-red-300">Analysis failed</p>
            <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{error}</p>
            {setupRequired && (
              <a href="#setup" className="inline-flex items-center gap-1 text-xs text-violet-400 hover:text-violet-300 mt-1.5 transition-colors">
                <ExternalLink className="w-3 h-3" />
                View setup instructions
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
