'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import BriefEditor from '@/components/brief-editor/BriefEditor';
import DeliverableChecklist from '@/components/deliverables/DeliverableChecklist';
import ClientQuestions from '@/components/client-questions/ClientQuestions';
import SummaryCards from '@/components/analysis/SummaryCards';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import type { Project } from '@/types/project';
import type { ProjectBrief, ChecklistItem, ClientQuestionItem } from '@/types/project';

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'confirmed' | 'unclear' | 'missing' | 'vague' | 'contradictions'>('confirmed');

  const id = params?.id as string;

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
      return;
    }
    if (user && id) fetchProject();
  }, [user, authLoading, id]);

  const fetchProject = async () => {
    try {
      const res = await fetch(`/api/projects/${id}`);
      if (!res.ok) throw new Error('Project not found');
      const json = await res.json();
      setProject(json.data);
    } catch {
      setError('Could not load this project.');
    } finally {
      setLoading(false);
    }
  };

  const saveChanges = async (updates: Partial<Project>) => {
    if (!project) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (res.ok) {
        const json = await res.json();
        setProject(json.data);
      }
    } catch {
      // silent
    } finally {
      setSaving(false);
    }
  };

  const updateBrief = (brief: ProjectBrief) => {
    setProject((p) => p ? { ...p, project_brief: brief } : p);
    saveChanges({ project_brief: brief });
  };

  const updateChecklist = (deliverables: ChecklistItem[]) => {
    setProject((p) => p ? { ...p, deliverables } : p);
    saveChanges({ deliverables });
  };

  const updateQuestions = (client_questions: ClientQuestionItem[]) => {
    setProject((p) => p ? { ...p, client_questions } : p);
    saveChanges({ client_questions });
  };

  if (loading || authLoading) {
    return (
      <AppShell>
        <div className="flex justify-center py-24">
          <Loader2 className="w-6 h-6 text-violet-400 animate-spin" />
        </div>
      </AppShell>
    );
  }

  if (error || !project) {
    return (
      <AppShell>
        <div className="max-w-2xl mx-auto px-4 py-16 text-center">
          <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-3" />
          <h2 className="text-lg font-semibold text-white mb-2">Project not found</h2>
          <p className="text-sm text-gray-400 mb-5">{error ?? 'This project does not exist or you do not have access.'}</p>
          <Link href="/projects">
            <Button variant="outline">Back to Projects</Button>
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-5">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Link href="/projects">
            <button className="text-gray-400 hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
          </Link>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-bold text-white truncate">{project.project_title}</h1>
            <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{project.original_request}</p>
          </div>
          {saving && (
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              Saving...
            </div>
          )}
        </div>

        {/* Original request */}
        <div className="rounded-2xl bg-[#111527] border border-[#1e2340] p-4">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Original Request</h3>
          <p className="text-sm text-gray-300 leading-relaxed">{project.original_request}</p>
        </div>

        {/* Summary + Analysis */}
        {project.analysis_result && (
          <>
            <div className="rounded-2xl bg-[#111527] border border-[#1e2340] p-4">
              <p className="text-sm text-gray-300 leading-relaxed">{project.analysis_result.summary}</p>
            </div>
            <SummaryCards
              analysis={project.analysis_result}
              activeTab={activeTab}
              onTabChange={(tab) => setActiveTab(tab as typeof activeTab)}
            />
          </>
        )}

        {/* Brief */}
        {project.project_brief && (
          <BriefEditor
            brief={project.project_brief}
            onUpdate={updateBrief}
          />
        )}

        {/* Checklist */}
        {project.deliverables?.length > 0 && (
          <DeliverableChecklist
            items={project.deliverables}
            onUpdate={updateChecklist}
          />
        )}

        {/* Questions */}
        {project.client_questions?.length > 0 && (
          <ClientQuestions
            questions={project.client_questions}
            onUpdate={updateQuestions}
          />
        )}
      </div>
    </AppShell>
  );
}
