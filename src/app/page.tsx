import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-black text-neutral-100">
      {/* Top bar */}
      <header className="flex h-14 items-center justify-between border-b border-neutral-800 px-6">
        <div className="flex items-center gap-2.5">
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
          <span className="font-mono text-sm font-bold tracking-wider text-white">
            BUILDER<span className="text-[#72ef36]">PATH</span>
          </span>
        </div>

        <span className="border border-neutral-700 px-2.5 py-1 font-mono text-[11px] uppercase text-neutral-300">
          Student Builder Tracker
        </span>
      </header>

      {/* Hero */}
      <main className="mx-auto flex w-full max-w-5xl flex-1 items-center px-6 py-16">
        <div className="grid w-full items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#72ef36]">
              Your Learning Journey, Organized
            </p>
            <h1 className="mt-3 text-5xl font-semibold uppercase leading-[1.05] tracking-tight text-white sm:text-6xl">
              ONE SMALL STEP.
              <br />
              <span className="text-[#72ef36]">ONE BADGE</span>
              <br />
              CLOSER.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-400">
              Keep your AWS Builder Center goals in view. Track daily streaks,
              plan weekly check-ins, and stay on pace for the 7, 14, and 21
              badge student rewards.
            </p>

            <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px] uppercase text-neutral-300">
              <span className="border border-neutral-700 px-2.5 py-1">
                21 Badge Goals
              </span>
              <span className="border border-neutral-700 px-2.5 py-1">
                Personal Progress
              </span>
              <span className="border border-neutral-700 px-2.5 py-1">
                AWS Opportunities
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/overview"
                className="inline-flex items-center gap-2 bg-[#72ef36] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#82f54a]"
              >
                Open Demo Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="font-mono text-[11px] text-neutral-500">
                No sign-up required · Local Demo Mode
              </span>
            </div>

            <div className="mt-6 flex items-center gap-2.5 text-xs text-neutral-400">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#72ef36]" />
              <p>
                Private by design. Never enter your AWS Builder Center password
                here.
              </p>
            </div>
          </div>

        {/* Right visual tile motif with faint grid background */}
          <div className="hidden items-center justify-center lg:flex">
            <div className="relative flex h-80 w-[440px] items-center justify-center bg-[linear-gradient(to_right,rgba(255,255,255,0.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.09)_1px,transparent_1px)] bg-size-[56px_56px]">
              {/* Subtle edge fade so the grid blends into black */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,#000000_100%)]" />

              {/* Tilted tile cluster */}
              <div className="relative z-10 grid -rotate-3 grid-cols-3 gap-2.5 transition-transform duration-300 hover:rotate-0">
                <div className="flex h-16 w-16 items-center justify-center bg-[#ff3b8d] font-mono text-sm font-bold text-black transition-transform duration-200 hover:-translate-y-1 hover:scale-105">
                  01
                </div>
                <div className="flex h-16 w-16 items-center justify-center bg-[#0d8aff] font-mono text-sm font-bold text-black transition-transform duration-200 hover:-translate-y-1 hover:scale-105">
                  02
                </div>
                <div className="flex h-16 w-16 items-center justify-center bg-[#5bf538] font-mono text-sm font-bold text-black transition-transform duration-200 hover:-translate-y-1 hover:scale-105">
                  03
                </div>
                <div className="flex h-16 w-16 items-center justify-center bg-[#a855f7] font-mono text-sm font-bold text-black transition-transform duration-200 hover:-translate-y-1 hover:scale-105">
                  04
                </div>
                <div className="flex h-16 w-16 items-center justify-center border border-neutral-500 bg-[#11151d] font-mono text-sm font-bold text-white transition-transform duration-200 hover:-translate-y-1 hover:scale-105">
                  05
                </div>
                <div className="flex h-16 w-16 items-center justify-center bg-[#ff6624] font-mono text-sm font-bold text-black transition-transform duration-200 hover:-translate-y-1 hover:scale-105">
                  21
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-800 px-6 py-4 font-mono text-[11px] text-neutral-500">
        <span>
          <strong className="text-[#72ef36]">BuilderPath</strong> · Independent
          student project built on AWS Amplify
        </span>
        <span>LEARN · BUILD · CONNECT</span>
      </footer>
    </div>
  );
}