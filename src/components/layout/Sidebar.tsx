'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, FolderOpen, Settings, LogIn, UserPlus, LogOut, Sparkles, X, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

const navItems = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'My Briefs', href: '/projects', icon: FolderOpen },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar({ mobileOpen = false, onMobileClose }: SidebarProps) {
  const pathname = usePathname();
  const { user, loading, signOut } = useAuth();

  const SidebarContent = () => (
    <div className="flex flex-col h-full overflow-hidden">

      {/* ── Logo ─────────────────────────────── */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-[#1f2a45]">
        <Link
          href="/"
          onClick={onMobileClose}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-violet-800 flex items-center justify-center shadow-lg shadow-violet-900/50 group-hover:shadow-violet-700/50 transition-shadow">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div className="flex items-baseline gap-0.5">
            <span className="font-bold text-white text-[15px] tracking-tight">Brief</span>
            <span className="font-bold text-violet-400 text-[15px] tracking-tight">Ready</span>
          </div>
        </Link>

        {onMobileClose && (
          <button
            onClick={onMobileClose}
            className="lg:hidden p-1 text-slate-500 hover:text-slate-200 rounded-lg hover:bg-[#1f2a45] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* ── Navigation ───────────────────────── */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map(({ label, href, icon: Icon }) => {
          const active =
            pathname === href ||
            (href === '/projects' && pathname.startsWith('/projects'));
          return (
            <Link
              key={href}
              href={href}
              onClick={onMobileClose}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group',
                active
                  ? 'bg-violet-600/15 text-violet-300 shadow-sm'
                  : 'text-slate-400 hover:bg-[#1a2035] hover:text-slate-200'
              )}
            >
              <Icon
                className={cn(
                  'w-4 h-4 flex-shrink-0 transition-colors',
                  active ? 'text-violet-400' : 'text-slate-500 group-hover:text-slate-300'
                )}
              />
              {label}
              {active && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-violet-400" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* ── Bottom section ────────────────────── */}
      <div className="px-3 pb-4 space-y-3">

        {/* Promo card */}
        <div className="rounded-xl bg-gradient-to-br from-violet-900/30 via-violet-800/20 to-indigo-900/20 border border-violet-500/15 p-3.5">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-5 h-5 rounded-md bg-violet-600/30 flex items-center justify-center">
              <Zap className="w-3 h-3 text-violet-400" />
            </div>
            <span className="text-xs font-semibold text-violet-300">Turn vague requests</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">into clear project briefs ✨</p>
        </div>

        {/* Auth */}
        {!loading && (
          <>
            {user ? (
              <div className="space-y-1">
                <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#1a2035] border border-[#1f2a45]">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                    {user.email?.[0]?.toUpperCase() ?? 'U'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-200 truncate">
                      {user.user_metadata?.full_name || user.email}
                    </p>
                    <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
                  </div>
                </div>
                <button
                  onClick={signOut}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-slate-400 hover:text-slate-200 hover:bg-[#1a2035] rounded-xl transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign out
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <Link
                  href="/login"
                  onClick={onMobileClose}
                  className="flex items-center justify-center gap-2 w-full px-3 py-2 text-xs font-medium text-slate-300 bg-[#1a2035] hover:bg-[#1f2a45] border border-[#1f2a45] hover:border-[#2a3a5c] rounded-xl transition-all"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  onClick={onMobileClose}
                  className="flex items-center justify-center gap-2 w-full px-3 py-2 text-xs font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-xl transition-colors shadow-sm shadow-violet-900/40"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  Sign Up Free
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-56 min-h-screen bg-[#0d1120] border-r border-[#1f2a45] fixed left-0 top-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Mobile drawer */}
      <aside
        className={cn(
          'fixed left-0 top-0 h-full w-60 bg-[#0d1120] border-r border-[#1f2a45] z-50 lg:hidden transition-transform duration-300 ease-out',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <SidebarContent />
      </aside>
    </>
  );
}
