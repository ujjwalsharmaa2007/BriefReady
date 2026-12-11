'use client';

import { useState, useEffect } from 'react';
import { Loader2, Save, CheckCircle2 } from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/hooks/useAuth';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';

export default function SettingsPage() {
  const { user, loading } = useAuth();
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user?.user_metadata?.full_name) {
      setName(user.user_metadata.full_name);
    }
  }, [user]);

  const handleSave = async () => {
    if (!user || !isSupabaseConfigured()) return;
    setSaving(true);
    try {
      const supabase = createClient();
      if (supabase) {
        await supabase.auth.updateUser({ data: { full_name: name } });
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch {
      // silent
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
        <p className="text-sm text-gray-400 mb-6">Manage your account preferences</p>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="w-5 h-5 text-violet-400 animate-spin" />
          </div>
        ) : !isSupabaseConfigured() ? (
          <div className="rounded-2xl bg-[#111527] border border-amber-500/20 p-8 text-center">
            <p className="text-sm text-amber-300 mb-2 font-medium">Supabase not configured</p>
            <p className="text-xs text-gray-400">
              Add your Supabase credentials to <code className="text-green-400">.env.local</code> to enable account settings.
            </p>
          </div>
        ) : !user ? (
          <div className="rounded-2xl bg-[#111527] border border-[#1e2340] p-8 text-center">
            <p className="text-sm text-gray-400">
              <a href="/login" className="text-violet-400 hover:underline">Sign in</a> to manage settings.
            </p>
          </div>
        ) : (
          <div className="rounded-2xl bg-[#111527] border border-[#1e2340] p-6 space-y-5">
            <h2 className="text-sm font-semibold text-white">Profile</h2>
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">Full Name</label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                disabled={saving}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">Email</label>
              <Input value={user.email ?? ''} disabled className="opacity-60" />
              <p className="text-xs text-gray-600 mt-1">Email cannot be changed here.</p>
            </div>
            <Button onClick={handleSave} disabled={saving} className="gap-2">
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : saved ? (
                <CheckCircle2 className="w-4 h-4 text-green-400" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              {saved ? 'Saved!' : 'Save Changes'}
            </Button>
          </div>
        )}
      </div>
    </AppShell>
  );
}
