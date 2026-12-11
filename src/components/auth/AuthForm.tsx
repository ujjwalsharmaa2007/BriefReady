'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
  Settings,
  AlertCircle,
  Loader2,
  Layers3,
  Zap,
} from 'lucide-react';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';

type Mode = 'login' | 'signup' | 'forgot';

interface AuthFormProps {
  mode: Mode;
}

const benefits = [
  'Turn unclear requests into actionable plans',
  'Identify missing details before development',
  'Create structured briefs in seconds',
];

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const configured = isSupabaseConfigured();

  const isLogin = mode === 'login';
  const isSignup = mode === 'signup';
  const isForgot = mode === 'forgot';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      const supabase = createClient();
      if (!supabase) throw new Error('Supabase is not configured.');

      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        router.push('/');
        router.refresh();
      } else if (isSignup) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: name },
          },
        });

        if (error) throw error;

        setSuccess(
          'Your account has been created. Check your email to confirm your account, then sign in.'
        );
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });

        if (error) throw error;

        setSuccess('Password reset link sent! Check your email.');
      }
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const heading = isLogin
    ? 'Welcome back.'
    : isSignup
      ? 'Create your account.'
      : 'Reset your password.';

  const description = isLogin
    ? 'Pick up where you left off. Your next great project starts here.'
    : isSignup
      ? 'A clearer way to understand clients, organise requirements and build better projects.'
      : 'No worries. Enter your email and we’ll send you a link to reset your password.';

  return (
    <main className="auth-page min-h-screen bg-[#f7f7f5] text-[#171717]">
      <div className="grid min-h-screen lg:grid-cols-[1.03fr_0.97fr]">

        {/* LEFT: BRAND EXPERIENCE */}
        <section className="auth-brand relative hidden overflow-hidden bg-[#171923] p-10 text-white lg:flex lg:flex-col xl:p-14">
          <div className="auth-orb auth-orb-one" />
          <div className="auth-orb auth-orb-two" />

          {/* Logo */}
          <Link href="/" className="relative z-10 flex w-fit items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#a78bfa] text-[#171923]">
              <Sparkles size={21} strokeWidth={2.2} />
            </div>
            <span className="text-[21px] font-bold tracking-[-1px]">
              Brief<span className="text-[#b9a1ff]">Ready</span>
            </span>
          </Link>

          {/* Main headline */}
          <div className="relative z-10 mt-20 max-w-[560px] xl:mt-28">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-2 text-[11px] font-medium tracking-wide text-[#c9baff]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#a78bfa]" />
              CLARITY STARTS HERE
            </div>

            <h1 className="max-w-[540px] text-[43px] font-semibold leading-[1.1] tracking-[-2.5px] xl:text-[58px]">
              Good projects
              <br />
              start with
              <br />
              <span className="text-[#b9a1ff]">clear thinking.</span>
            </h1>

            <p className="mt-6 max-w-[390px] text-[14px] leading-7 text-[#a1a1aa] xl:text-[15px]">
              Stop guessing what your clients mean. Turn scattered ideas,
              vague requests and missing details into briefs you can actually build from.
            </p>
          </div>

          {/* Product preview */}
          <div className="auth-preview relative z-10 mt-14 max-w-[490px] rounded-2xl border border-white/[0.11] bg-[#20222e] p-5 shadow-2xl shadow-black/30 xl:mt-16">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#a78bfa]/15 text-[#c5b3ff]">
                  <FileText size={16} />
                </div>
                <div>
                  <p className="text-[12px] font-semibold text-white">Project analysis</p>
                  <p className="mt-0.5 text-[10px] text-[#858795]">Website redesign request</p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium text-emerald-300">
                Analysed
              </span>
            </div>

            <div className="mt-5">
              <p className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[#858795]">
                Brief clarity
              </p>
              <div className="mt-3 flex items-end justify-between">
                <span className="text-[34px] font-semibold tracking-[-1.5px] text-white">86%</span>
                <span className="mb-1 text-[10px] text-emerald-300">Ready for review</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                <div className="h-full w-[86%] rounded-full bg-[#a78bfa]" />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {[
                { number: '08', label: 'Confirmed', color: 'text-emerald-300' },
                { number: '03', label: 'Missing', color: 'text-amber-300' },
                { number: '02', label: 'Questions', color: 'text-[#c5b3ff]' },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                  <p className={`text-[20px] font-semibold ${item.color}`}>{item.number}</p>
                  <p className="mt-1 text-[10px] text-[#858795]">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 border-t border-white/[0.08] pt-4">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#a78bfa]/15 text-[#c5b3ff]">
                <Check size={13} />
              </div>
              <p className="text-[10px] text-[#b5b5c0]">
                Your requirements, finally organised.
              </p>
            </div>
          </div>

          {/* Benefits */}
          <div className="relative z-10 mt-auto pt-12">
            <div className="space-y-3">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3 text-[12px] text-[#c1c1ca]">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#a78bfa]/15 text-[#c5b3ff]">
                    <Check size={12} />
                  </span>
                  {benefit}
                </div>
              ))}
            </div>
            <div className="mt-9 flex items-center justify-between border-t border-white/[0.09] pt-5 text-[10px] text-[#777987]">
              <span>© 2026 BriefReady</span>
              <span className="flex items-center gap-1.5">
                Built for clearer work <Sparkles size={11} />
              </span>
            </div>
          </div>
        </section>

        {/* RIGHT: AUTHENTICATION */}
        <section className="relative flex min-h-screen items-center justify-center px-5 py-10 sm:px-10 lg:px-12 xl:px-20">
          {/* Mobile logo */}
          <Link href="/" className="absolute left-6 top-7 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#29213e] text-white">
              <Sparkles size={19} />
            </div>
            <span className="text-[19px] font-bold tracking-[-0.8px]">
              Brief<span className="text-[#7656c7]">Ready</span>
            </span>
          </Link>

          <div className="w-full max-w-[410px] pt-14 lg:pt-0">
            <div className="mb-10">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-[#e8e5ef] bg-white text-[#7656c7] shadow-sm">
                {isLogin ? (
                  <LockKeyhole size={19} />
                ) : isSignup ? (
                  <Layers3 size={19} />
                ) : (
                  <Mail size={19} />
                )}
              </div>

              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[2px] text-[#8b73c2]">
                {isLogin ? 'YOUR WORKSPACE AWAITS' : isSignup ? 'GET STARTED FOR FREE' : 'ACCOUNT RECOVERY'}
              </p>

              <h2 className="text-[34px] font-semibold leading-tight tracking-[-1.7px] text-[#191922] sm:text-[39px]">
                {heading}
              </h2>
              <p className="mt-3 max-w-[370px] text-[13px] leading-6 text-[#777782]">
                {description}
              </p>
            </div>

            {!configured ? (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <div className="flex items-center gap-2 text-amber-800">
                  <Settings size={18} />
                  <h3 className="text-sm font-semibold">Authentication setup required</h3>
                </div>
                <p className="mt-3 text-xs leading-6 text-amber-900/80">
                  Supabase credentials are missing. Configure these environment variables:
                </p>
                <pre className="mt-4 overflow-x-auto rounded-xl bg-[#20212a] p-4 text-[11px] leading-6 text-emerald-300">
{`NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...`}
                </pre>
                <a
                  href="https://supabase.com/dashboard/project/_/settings/api"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#7656c7] hover:underline"
                >
                  Open Supabase settings <ArrowUpRight size={14} />
                </a>
                <Link href="/" className="mt-5 block text-xs font-medium text-[#7656c7]">
                  ← Back to BriefReady
                </Link>
              </div>
            ) : (
              <>
                <form onSubmit={handleSubmit} className="space-y-[19px]">
                  {isSignup && (
                    <div>
                      <label htmlFor="auth-name" className="mb-2 block text-[12px] font-semibold text-[#383842]">
                        Full name
                      </label>
                      <input
                        id="auth-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        disabled={loading}
                        className="auth-input"
                      />
                    </div>
                  )}

                  <div>
                    <label htmlFor="auth-email" className="mb-2 block text-[12px] font-semibold text-[#383842]">
                      Email address
                    </label>
                    <div className="relative">
                      <Mail size={16} className="auth-input-icon" />
                      <input
                        id="auth-email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={loading}
                        className="auth-input auth-input-with-icon"
                      />
                    </div>
                  </div>

                  {!isForgot && (
                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <label htmlFor="auth-password" className="text-[12px] font-semibold text-[#383842]">
                          Password
                        </label>
                        {isLogin && (
                          <Link href="/forgot-password" className="text-[11px] font-semibold text-[#7656c7] hover:text-[#5f43a7]">
                            Forgot password?
                          </Link>
                        )}
                      </div>
                      <div className="relative">
                        <LockKeyhole size={16} className="auth-input-icon" />
                        <input
                          id="auth-password"
                          type={showPw ? 'text' : 'password'}
                          autoComplete={isLogin ? 'current-password' : 'new-password'}
                          placeholder="At least 6 characters"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          minLength={6}
                          disabled={loading}
                          className="auth-input auth-input-with-icon auth-input-with-action"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPw(!showPw)}
                          aria-label={showPw ? 'Hide password' : 'Show password'}
                          className="auth-password-toggle"
                        >
                          {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                      {isSignup && (
                        <p className="mt-2 text-[10px] text-[#92929b]">
                          Use at least 6 characters.
                        </p>
                      )}
                    </div>
                  )}

                  {error && (
                    <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                      <AlertCircle size={16} className="mt-0.5 shrink-0 text-red-500" />
                      <p className="text-[12px] leading-5 text-red-700">{error}</p>
                    </div>
                  )}

                  {success && (
                    <div role="status" className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-600" />
                      <p className="text-[12px] leading-5 text-emerald-800">{success}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="auth-submit group flex w-full items-center justify-center gap-2.5"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        Please wait...
                      </>
                    ) : (
                      <>
                        {isLogin ? 'Sign in to your account' : isSignup ? 'Create your account' : 'Send reset link'}
                        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </form>

                <div className="my-7 flex items-center gap-3">
                  <div className="h-px flex-1 bg-[#e9e7e4]" />
                  <span className="text-[10px] font-medium uppercase tracking-[1.2px] text-[#a0a0a8]">
                    {isForgot ? 'SECURE RECOVERY' : 'YOUR WORK STARTS HERE'}
                  </span>
                  <div className="h-px flex-1 bg-[#e9e7e4]" />
                </div>

                <div className="text-center text-[12px] text-[#777782]">
                  {isLogin ? (
                    <>
                      New to BriefReady?{' '}
                      <Link href="/signup" className="font-semibold text-[#7656c7] hover:underline">
                        Create a free account
                      </Link>
                    </>
                  ) : isSignup ? (
                    <>
                      Already have an account?{' '}
                      <Link href="/login" className="font-semibold text-[#7656c7] hover:underline">
                        Sign in
                      </Link>
                    </>
                  ) : (
                    <Link href="/login" className="font-semibold text-[#7656c7] hover:underline">
                      ← Back to sign in
                    </Link>
                  )}
                </div>
              </>
            )}

            <div className="mt-10 flex items-center justify-center gap-2 text-[10px] text-[#9999a2]">
              <ShieldCheck size={14} />
              <span>Your account and data are protected.</span>
            </div>

            <div className="mt-5 text-center">
              <Link href="/" className="text-[11px] font-medium text-[#9999a2] transition-colors hover:text-[#7656c7]">
                Continue without an account →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
