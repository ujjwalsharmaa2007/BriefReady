'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  FolderOpen,
  Settings,
  LogIn,
  UserPlus,
  LogOut,
  Sparkles,
  X,
  Zap,
  ArrowUpRight,
} from 'lucide-react';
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

export default function Sidebar({
  mobileOpen = false,
  onMobileClose,
}: SidebarProps) {
  const pathname = usePathname();
  const { user, loading, signOut } = useAuth();

  const sidebarContent = (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#eae8f2] px-5 py-5">
        <Link
          href="/"
          onClick={onMobileClose}
          className="group flex items-center gap-3"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-gradient-to-br from-[#8468df] to-[#6389dc] text-white shadow-lg shadow-violet-200 transition-transform group-hover:scale-105">
            <Sparkles className="h-5 w-5" />
          </span>

          <span className="flex items-baseline text-[17px] font-bold tracking-tight">
            <span className="text-[#29263d]">Brief</span>
            <span className="text-[#795bd6]">Ready</span>
          </span>
        </Link>

        {onMobileClose && (
          <button
            type="button"
            aria-label="Close navigation"
            onClick={onMobileClose}
            className="rounded-lg p-2 text-[#89869b] transition hover:bg-[#f1eff8] hover:text-[#51477a] lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="px-5 pb-2 pt-7">
        <p className="text-[10px] font-semibold uppercase tracking-[1.7px] text-[#a09caf]">
          Workspace
        </p>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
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
                'group flex items-center gap-3 rounded-[14px] px-3.5 py-3 text-[13px] font-medium transition-all duration-200',
                active
                  ? 'border border-white bg-white text-[#684bc5] shadow-[0_5px_18px_rgba(85,68,150,0.09)]'
                  : 'border border-transparent text-[#77758a] hover:border-white/80 hover:bg-white/55 hover:text-[#39344f]'
              )}
            >
              <Icon
                className={cn(
                  'h-[17px] w-[17px] shrink-0 transition-colors',
                  active
                    ? 'text-[#795bd6]'
                    : 'text-[#a09caf] group-hover:text-[#795bd6]'
                )}
              />
              <span>{label}</span>
              {active && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#8062dc]" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-4 px-3 pb-5">
        <div className="overflow-hidden rounded-[18px] border border-white/90 bg-gradient-to-br from-[#f0edff] via-[#f5f3ff] to-[#edf5ff] p-4 shadow-[0_8px_24px_rgba(85,68,150,0.06)]">
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-[9px] bg-white text-[#795bd6] shadow-sm">
              <Zap className="h-3.5 w-3.5" />
            </span>
            <span className="text-[11px] font-semibold text-[#51447e]">
              Clarity starts here
            </span>
          </div>
          <p className="text-[11px] leading-[1.65] text-[#77718f]">
            Turn vague client requests into clear, actionable project briefs.
          </p>
        </div>

        {!loading && (
          <>
            {user ? (
              <div className="space-y-2">
                <div className="flex min-w-0 items-center gap-2.5 rounded-[14px] border border-white bg-white/75 px-3 py-3 shadow-sm">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#8468df] to-[#6389dc] text-xs font-bold text-white">
                    {user.email?.[0]?.toUpperCase() ?? 'U'}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-semibold text-[#38344d]">
                      {user.user_metadata?.full_name || user.email}
                    </p>
                    <p className="truncate text-[10px] text-[#9995a8]">
                      {user.email}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={signOut}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-[11px] font-medium text-[#888499] transition hover:bg-white hover:text-[#d05266]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign out
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <Link
                  href="/login"
                  onClick={onMobileClose}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#e7e3f1] bg-white/75 px-3 py-2.5 text-[11px] font-semibold text-[#5e5874] transition hover:bg-white"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  Sign in
                </Link>

                <Link
                  href="/signup"
                  onClick={onMobileClose}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#795bd6] to-[#6686dc] px-3 py-2.5 text-[11px] font-semibold text-white shadow-md shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  Create free account
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            )}
          </>
        )}

        <p className="px-2 text-center text-[9px] text-[#aaa6b7]">
          BriefReady · Built for clearer work
        </p>
      </div>
    </div>
  );

  return (
    <>
      <aside className="fixed bottom-4 left-4 top-4 z-30 hidden w-[240px] overflow-hidden rounded-[25px] border border-white/80 bg-white/65 shadow-[0_15px_50px_rgba(54,48,100,0.09)] backdrop-blur-2xl lg:flex lg:flex-col">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation overlay"
          className="fixed inset-0 z-40 bg-[#25213b]/20 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
        />
      )}

      <aside
        className={cn(
          'fixed bottom-0 left-0 top-0 z-50 w-[280px] border-r border-white/80 bg-[#f8f7fc]/95 shadow-2xl backdrop-blur-2xl transition-transform duration-300 ease-out lg:hidden',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
