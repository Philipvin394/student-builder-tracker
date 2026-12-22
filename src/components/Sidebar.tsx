'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutGrid,
  Award,
  CalendarDays,
  Sparkles,
  Menu,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/overview', label: 'Overview', icon: LayoutGrid },
  { href: '/badges', label: 'My badges', icon: Award },
  { href: '/plan', label: 'Weekly plan', icon: CalendarDays },
  { href: '/opportunities', label: 'Opportunities', icon: Sparkles },
];

export function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Top Bar — full width across the top */}
      <header className="sticky top-0 z-30 flex h-14 w-full items-center justify-between border-b border-neutral-800 bg-black px-4 md:hidden">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="grid grid-cols-3 gap-0.5">
            <span className="h-1.5 w-1.5 bg-pink-500" />
            <span className="h-1.5 w-1.5 bg-[#72ef36]" />
            <span className="h-1.5 w-1.5 bg-orange-500" />
            <span className="h-1.5 w-1.5 bg-blue-500" />
            <span className="h-1.5 w-1.5 bg-[#9333ea]" />
            <span className="h-1.5 w-1.5 bg-cyan-400" />
            <span className="h-1.5 w-1.5 bg-neutral-800" />
            <span className="h-1.5 w-1.5 bg-pink-500" />
            <span className="h-1.5 w-1.5 bg-[#72ef36]" />
          </div>
          <span className="font-mono text-base font-bold tracking-wider text-white">
            BUILDER<span className="text-[#72ef36]">PATH</span>
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded border border-neutral-800 p-2 text-neutral-300 hover:bg-neutral-900 hover:text-white"
          aria-label={mobileOpen ? 'Close sidebar' : 'Open sidebar'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile Backdrop (tap outside to close) */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 md:hidden"
          aria-hidden="true"
        />
      )}

      {/* Slide-over Sidebar on Mobile / Pinned Sidebar on Desktop */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col justify-between border-r border-neutral-800 bg-black p-4 text-neutral-300 transition-transform duration-200 ease-out md:static md:w-60 md:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Brand mark */}
          <div className="mb-6 flex items-center justify-between border-b border-neutral-800 px-3 pb-4">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5"
            >
              <div className="grid grid-cols-3 gap-0.5">
                <span className="h-1.5 w-1.5 bg-pink-500" />
                <span className="h-1.5 w-1.5 bg-[#72ef36]" />
                <span className="h-1.5 w-1.5 bg-orange-500" />
                <span className="h-1.5 w-1.5 bg-blue-500" />
                <span className="h-1.5 w-1.5 bg-[#9333ea]" />
                <span className="h-1.5 w-1.5 bg-cyan-400" />
                <span className="h-1.5 w-1.5 bg-neutral-800" />
                <span className="h-1.5 w-1.5 bg-pink-500" />
                <span className="h-1.5 w-1.5 bg-[#72ef36]" />
              </div>
              <span className="font-mono text-base font-bold tracking-wider text-white">
                BUILDER<span className="text-[#72ef36]">PATH</span>
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="rounded p-1 text-neutral-400 hover:bg-neutral-900 hover:text-white md:hidden"
              aria-label="Close sidebar"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mb-2 px-3 font-mono text-[11px] uppercase tracking-widest text-neutral-500">
            Your Space
          </p>

          <nav className="space-y-1">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 font-mono text-sm transition ${
                    active
                      ? 'bg-[#9333ea] font-semibold text-white'
                      : 'text-neutral-300 hover:bg-neutral-900 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-neutral-800 pt-4">
          <div className="flex items-center gap-3 border border-neutral-800 bg-neutral-950 p-3">
            <div className="flex h-8 w-8 items-center justify-center bg-[#9333ea] font-mono text-xs font-bold text-white">
              SB
            </div>
            <div className="leading-tight">
              <p className="font-mono text-xs font-semibold text-white">
                Student Builder
              </p>
              <p className="text-[11px] text-neutral-500">Demo Mode · Local</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}