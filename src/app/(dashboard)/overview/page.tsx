'use client';

import Link from 'next/link';
import { ArrowRight, BookOpen, CheckSquare, ShieldCheck } from 'lucide-react';
import { useTracker } from '@/lib/useTracker';

export default function OverviewPage() {
  const { badges, earnedCount, logCheckIn } = useTracker();

  const streakBadge = badges.find((b) => b.badgeSlug === '7-day-streak');
  const knowledgeBadge = badges.find((b) => b.badgeSlug === 'knowledge-seeker');
  const pollBadge = badges.find((b) => b.badgeSlug === '4-votes-in-4-weeks');

  const totalGoal = 21;
  const pct = Math.min(Math.round((earnedCount / totalGoal) * 100), 100);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-800 pb-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
            My Progress / Overview
          </p>
          <h1 className="mt-1 font-mono text-3xl font-bold tracking-tight text-white">
            Good morning, Builder.
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            Your next small step keeps the goal moving.
          </p>
        </div>

        <span className="border border-[#72ef36]/60 bg-[#72ef36]/10 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#72ef36]">
          21 Badges · Your Pace
        </span>
      </div>

      {/* Main progress card */}
      <section className="border border-neutral-800 bg-black p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-400">
              Badges you&apos;ve recorded as earned
            </p>
            <p className="mt-1 font-mono text-4xl font-bold text-white">
              {earnedCount}{' '}
              <span className="text-xl font-normal text-neutral-500">
                / {totalGoal}
              </span>
            </p>
          </div>

          <div className="border-l border-neutral-800 pl-6 text-right">
            <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-400">
              Next reward milestone
            </p>
            <p className="mt-1 font-mono text-base font-bold text-[#72ef36]">
              7 badges · $10 AWS credits
            </p>
          </div>
        </div>

        {/* Sharp progress bar */}
        <div className="mt-5 h-2.5 w-full bg-neutral-900">
          <div
            className="h-full bg-gradient-to-r from-[#72ef36] to-cyan-400 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-2.5 text-xs text-neutral-500">
          Confirm badge awards against your AWS Builder Center profile.
        </p>
      </section>

      {/* Two-column middle grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Today's next steps */}
        <section className="border border-neutral-800 bg-black p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between border-b border-neutral-800 pb-3">
            <h2 className="font-mono text-sm font-bold uppercase tracking-wider text-white">
              Today&apos;s next steps
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
              You log your activity
            </span>
          </div>

          <div className="space-y-3">
            {/* Step 1: Daily sign-in */}
            <div className="flex items-center justify-between gap-4 border border-neutral-800 bg-neutral-950 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-blue-500/40 bg-blue-500/10 text-blue-400">
                  <ArrowRight className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-sm font-semibold text-white">
                    Sign in to Builder Center
                  </p>
                  <p className="text-xs text-neutral-400">
                    Continue your sign-in streak
                  </p>
                </div>
              </div>
              <button
                onClick={() => logCheckIn('7-day-streak')}
                className="cursor-pointer bg-[#72ef36] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wide text-black transition hover:bg-[#82f54a]"
              >
                Log today&apos;s visit
              </button>
            </div>

            {/* Step 2: Read an article */}
            <div className="flex items-center justify-between gap-4 border border-neutral-800 bg-neutral-950 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-cyan-500/40 bg-cyan-500/10 text-cyan-400">
                  <BookOpen className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-sm font-semibold text-white">
                    Read an article
                  </p>
                  <p className="text-xs text-neutral-400">
                    Build toward your reading badge
                  </p>
                </div>
              </div>
              <button
                onClick={() => logCheckIn('knowledge-seeker')}
                className="cursor-pointer border border-cyan-500/50 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wide text-cyan-300 transition hover:bg-cyan-500/20"
              >
                +1 Article
              </button>
            </div>

            {/* Step 3: Vote in poll */}
            <div className="flex items-center justify-between gap-4 border border-neutral-800 bg-neutral-950 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-pink-500/40 bg-pink-500/10 text-pink-400">
                  <CheckSquare className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-sm font-semibold text-white">
                    Vote in a featured poll
                  </p>
                  <p className="text-xs text-neutral-400">
                    Weekly goal · check Builder Center
                  </p>
                </div>
              </div>
              <button
                onClick={() => logCheckIn('4-votes-in-4-weeks')}
                className="cursor-pointer border border-pink-500/50 bg-pink-500/10 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wide text-pink-300 transition hover:bg-pink-500/20"
              >
                +1 Vote
              </button>
            </div>
          </div>
        </section>

        {/* Goals in progress */}
        <section className="border border-neutral-800 bg-black p-6">
          <div className="mb-4 flex items-center justify-between border-b border-neutral-800 pb-3">
            <h2 className="font-mono text-sm font-bold uppercase tracking-wider text-white">
              Goals in progress
            </h2>
            <Link
              href="/badges"
              className="font-mono text-[11px] uppercase tracking-widest text-[#72ef36] hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="space-y-4">
            {[
              {
                label: 'Sign-in streak',
                sub: 'Keep the daily habit going',
                val: `${streakBadge?.currentCount ?? 0} / ${streakBadge?.targetCount ?? 7} days`,
              },
              {
                label: 'Articles read',
                sub: 'Knowledge Seeker goal',
                val: `${knowledgeBadge?.currentCount ?? 0} / ${knowledgeBadge?.targetCount ?? 10}`,
              },
              {
                label: 'Featured poll votes',
                sub: 'Return once each week',
                val: `${pollBadge?.currentCount ?? 0} / ${pollBadge?.targetCount ?? 4} weeks`,
              },
            ].map((goal) => (
              <div
                key={goal.label}
                className="flex items-center justify-between border-b border-neutral-800/80 pb-3 last:border-b-0 last:pb-0"
              >
                <div>
                  <p className="font-mono text-sm font-semibold text-white">
                    {goal.label}
                  </p>
                  <p className="text-xs text-neutral-500">{goal.sub}</p>
                </div>
                <span className="font-mono text-xs font-bold text-[#72ef36]">
                  {goal.val}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Reward milestones strip */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="border border-neutral-800 border-t-2 border-t-pink-500 bg-black p-4">
          <p className="font-mono text-sm font-bold text-white">7 badges</p>
          <p className="text-xs text-neutral-400">$10 AWS credits</p>
        </div>
        <div className="border border-neutral-800 border-t-2 border-t-blue-500 bg-black p-4">
          <p className="font-mono text-sm font-bold text-white">14 badges</p>
          <p className="text-xs text-neutral-400">Additional $20 credits</p>
        </div>
        <div className="border border-neutral-800 border-t-2 border-t-purple-500 bg-black p-4">
          <p className="font-mono text-sm font-bold text-white">21 badges</p>
          <p className="text-xs text-neutral-400">Foundational exam voucher</p>
        </div>
      </div>

      {/* Privacy banner */}
      <div className="flex items-center gap-3 border border-neutral-800 bg-neutral-950 px-4 py-3 text-xs text-neutral-400">
        <ShieldCheck className="h-4 w-4 shrink-0 text-[#72ef36]" />
        <p>
          <strong className="font-mono text-neutral-200">
            Private by design.
          </strong>{' '}
          This tracker uses student-confirmed check-ins. No AWS Builder Center
          password is requested, and AWS remains the source of truth for earned
          badges.
        </p>
      </div>
    </div>
  );
}