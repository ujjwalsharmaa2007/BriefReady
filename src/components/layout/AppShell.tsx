'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';
import { Menu, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Sidebar
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div className="flex min-h-screen flex-col lg:pl-[272px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center gap-3 border-b border-white/60 bg-white/55 px-5 backdrop-blur-2xl lg:hidden">
          <button
            type="button"
            aria-label="Open navigation"
            onClick={() => setMobileOpen(true)}
            className="rounded-xl border border-white/80 bg-white/70 p-2 text-[#56516e] shadow-sm transition hover:bg-white"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#8468df] to-[#6289dd] text-white shadow-md shadow-violet-200">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="text-[15px] font-bold tracking-tight text-[#29263d]">
              Brief<span className="text-[#7658d5]">Ready</span>
            </span>
          </Link>
        </header>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
