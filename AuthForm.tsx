'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Sparkles, Eye, EyeOff, Loader2, AlertCircle, CheckCircle2, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';

type Mode = 'login' | 'signup' | 'forgot';

interface AuthFormProps {
  mode: Mode;
}

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Show setup notice if Supabase is not configured
  if (!isSupabaseConfigured()) {
    return (
      <div className="min-h-screen bg-[#080c18] flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="flex justify-center mb-8">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center shadow-lg shadow-violet-900/40">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-white text-xl">
                Brief<span className="text-violet-400">Ready</span>
              </span>
            </Link>
          </div>
          <div className="rounded-2xl bg-[#111527] border border-amber-500/20 p-7">
            <div className="flex items-center gap-3 mb-4">
              <Settings className="w-5 h-5 text-amber-400" />
              <h1 className="text-base font-bold text-white">Supabase Setup Required</h1>
            </div>
            <p className="text-sm text-gray-300 mb-4">
              Authentication requires Supabase credentials. Add them to your{' '}
              <code className="bg-[#1a1f38] px-1.5 py-0.5 rounded text-xs text-green-400">.env.local</code> file:
            </p>
            <pre className="bg-[#0f1424] border border-[#1e2340] rounded-lg p-3 text-xs text-green-400 overflow-x-auto mb-4">
{`NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key`}
            </pre>
            <p className="text-xs text-gray-500 mb-5">
              Get these from your{' '}
              <a
                href="https://supabase.com/dashboard/project/_/settings/api"
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-400 hover:underline"
              >
                Supabase project settings
              </a>
              . Then run the SQL in <code className="text-xs text-green-400">supabase/schema.sql</code>.
            </p>
            <Link href="/">
              <Button variant="outline" className="w-full">
                ← Back to App (Guest Mode)
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      if (!supabase) throw new Error('Supabase not configured');

      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push('/');
        router.refresh();
      } else if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: name } },
        });
        if (error) throw error;
        setSuccess('Check your email to confirm your account, then sign in.');
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setSuccess('Password reset link sent! Check your email.');
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080c18] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center shadow-lg shadow-violet-900/40">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-white text-xl">
              Brief<span className="text-violet-400">Ready</span>
            </span>
          </Link>
        </div>

        {/* Card */}
        <div className="rounded-2xl bg-[#111527] border border-[#1e2340] p-7">
          <h1 className="text-lg font-bold text-white mb-1">
            {mode === 'login'
              ? 'Welcome back'
              : mode === 'signup'
              ? 'Create your account'
              : 'Reset password'}
          </h1>
          <p className="text-sm text-gray-400 mb-6">
            {mode === 'login'
              ? 'Sign in to access your saved briefs.'
              : mode === 'signup'
              ? 'Start clarifying client requests for free.'
              : 'Enter your email to receive a reset link.'}
          </p>

          {success ? (
            <div className="flex items-start gap-2.5 rounded-xl bg-green-900/10 border border-green-500/20 p-4">
              <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-green-300">{success}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1.5">Full Name</label>
                  <Input
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1.5">Email</label>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              {mode !== 'forgot' && (
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1.5">Password</label>
                  <div className="relative">
                    <Input
                      type={showPw ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      disabled={loading}
                      minLength={6}
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw(!showPw)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                    >
                      {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {error && (
                <div className="flex items-start gap-2 rounded-lg bg-red-900/10 border border-red-500/20 px-3 py-2.5">
                  <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-red-300">{error}</p>
                </div>
              )}

              {mode === 'login' && (
                <div className="flex justify-end">
                  <Link href="/forgot-password" className="text-xs text-violet-400 hover:text-violet-300">
                    Forgot password?
                  </Link>
                </div>
              )}

              <Button type="submit" disabled={loading} className="w-full gap-2">
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                {mode === 'login'
                  ? 'Sign In'
                  : mode === 'signup'
                  ? 'Create Account'
                  : 'Send Reset Link'}
              </Button>
            </form>
          )}

          {/* Switch links */}
          <div className="mt-5 text-center text-xs text-gray-500">
            {mode === 'login' ? (
              <>
                Don&apos;t have an account?{' '}
                <Link href="/signup" className="text-violet-400 hover:text-violet-300 font-medium">
                  Sign Up
                </Link>
              </>
            ) : mode === 'signup' ? (
              <>
                Already have an account?{' '}
                <Link href="/login" className="text-violet-400 hover:text-violet-300 font-medium">
                  Sign In
                </Link>
              </>
            ) : (
              <Link href="/login" className="text-violet-400 hover:text-violet-300 font-medium">
                Back to Sign In
              </Link>
            )}
          </div>
        </div>

        {/* Guest option */}
        <p className="text-center text-xs text-gray-600 mt-4">
          <Link href="/" className="hover:text-gray-400 transition-colors">
            Continue without an account →
          </Link>
        </p>
      </div>
    </div>
  );
}
