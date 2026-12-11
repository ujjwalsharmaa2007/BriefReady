'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FileText, Plus, Trash2, Calendar, Loader2, LogIn } from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { formatDate } from '@/lib/utils';

interface ProjectSummary {
  id: string;
  project_title: string;
  original_request: string;
  created_at: string;
  updated_at: string;
}

export default function ProjectsPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) return;
    if (user) fetchProjects();
    else setLoading(false);
  }, [user, authLoading]);

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      if (res.ok) {
        const json = await res.json();
        setProjects(json.data ?? []);
      }
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  };

  const deleteProject = async (id: string) => {
    if (!confirm('Delete this project?')) return;
    setDeleting(id);
    try {
      await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } catch {
      // silent
    } finally {
      setDeleting(null);
    }
  };

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">My Briefs</h1>
            <p className="text-sm text-gray-400 mt-1">Your saved project analyses</p>
          </div>
          <Link href="/">
            <Button className="gap-2 text-sm">
              <Plus className="w-4 h-4" />
              New Brief
            </Button>
          </Link>
        </div>

        {authLoading || loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="w-6 h-6 text-violet-400 animate-spin" />
          </div>
        ) : !user ? (
          <div className="rounded-2xl bg-[#111527] border border-[#1e2340] p-10 text-center">
            <LogIn className="w-10 h-10 text-gray-500 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-white mb-2">Sign in to view your briefs</h3>
            <p className="text-sm text-gray-400 mb-5">Create a free account to save and manage your project briefs.</p>
            <div className="flex items-center justify-center gap-3">
              <Link href="/login">
                <Button variant="outline" className="text-sm">Sign In</Button>
              </Link>
              <Link href="/signup">
                <Button className="text-sm">Sign Up Free</Button>
              </Link>
            </div>
          </div>
        ) : projects.length === 0 ? (
          <div className="rounded-2xl bg-[#111527] border border-[#1e2340] p-10 text-center">
            <FileText className="w-10 h-10 text-gray-500 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-white mb-2">No saved briefs yet</h3>
            <p className="text-sm text-gray-400 mb-5">Analyze a client request and save it to see it here.</p>
            <Link href="/">
              <Button className="gap-2 text-sm">
                <Plus className="w-4 h-4" />
                Create Your First Brief
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {projects.map((project) => (
              <div
                key={project.id}
                className="rounded-2xl bg-[#111527] border border-[#1e2340] hover:border-[#2a2f4a] transition-colors p-4 flex items-start gap-4 group"
              >
                <div className="w-9 h-9 rounded-lg bg-violet-900/40 border border-violet-500/20 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-4 h-4 text-violet-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <Link href={`/projects/${project.id}`}>
                    <h3 className="text-sm font-semibold text-white hover:text-violet-300 transition-colors truncate">
                      {project.project_title}
                    </h3>
                  </Link>
                  <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                    {project.original_request}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <Calendar className="w-3 h-3 text-gray-600" />
                    <span className="text-xs text-gray-600">{formatDate(project.updated_at)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Link href={`/projects/${project.id}`}>
                    <Button variant="outline" size="sm" className="text-xs h-7">View</Button>
                  </Link>
                  <button
                    onClick={() => deleteProject(project.id)}
                    disabled={deleting === project.id}
                    className="p-1.5 text-gray-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
                  >
                    {deleting === project.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Trash2 className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
