"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Vote } from "lucide-react";
import { useTracker } from "@/lib/useTracker";
import { ResetButton } from "@/components/ResetButton";

export default function OverviewPage() {
  const { badges, earnedCount, logCheckIn } = useTracker();

  const totalCount = badges.length || 21;
  const inProgressCount = badges.filter(
    (b) => b.status === "IN_PROGRESS",
  ).length;
  const notStartedCount = badges.filter(
    (b) => b.status === "NOT_STARTED",
  ).length;

  const progressPct = Math.min(
    100,
    Math.round((earnedCount / totalCount) * 100),
  );

  const signInStreak = badges.find((b) => b.badgeSlug === "7-day-visit-streak");
  const read20Articles = badges.find((b) => b.badgeSlug === "read-20-articles");
  const fourVotes = badges.find((b) => b.badgeSlug === "4-votes-in-4-weeks");

  const nextMilestone =
    earnedCount < 7
      ? "7 badges · $10 AWS credits"
      : earnedCount < 14
        ? "14 badges · Additional $20 credits"
        : "21 badges · Foundational exam voucher";

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-800 pb-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
            My Progress / Overview
          </p>
          <h1 className="mt-1 font-sans text-3xl font-semibold tracking-tight text-white">
            Good morning, Builder.
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            Your next small step keeps the goal moving.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="border border-[#72ef36]/60 bg-[#72ef36]/10 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#72ef36]">
            {earnedCount} / {totalCount} Recorded · Your Pace
          </span>
          <ResetButton />
        </div>
      </div>

      {/* Summary counters — exact match to My badges */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="border border-neutral-800 bg-neutral-950/60 p-4">
          <p className="font-mono text-2xl font-bold text-[#72ef36]">
            {earnedCount}
          </p>
          <p className="font-mono text-xs text-neutral-400">
            Earned · confirmed by you
          </p>
        </div>
        <div className="border border-neutral-800 bg-neutral-950/60 p-4">
          <p className="font-mono text-2xl font-bold text-cyan-400">
            {inProgressCount}
          </p>
          <p className="font-mono text-xs text-neutral-400">In progress</p>
        </div>
        <div className="border border-neutral-800 bg-neutral-950/60 p-4">
          <p className="font-mono text-2xl font-bold text-neutral-300">
            {notStartedCount}
          </p>
          <p className="font-mono text-xs text-neutral-400">Not started</p>
        </div>
      </div>

      {/* Progress Bar Frame */}
      <div className="border border-neutral-800 bg-neutral-950/90 p-5">
        <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-400">
            Overall progress ({progressPct}%)
          </span>
          <span className="font-mono text-xs font-bold text-[#72ef36]">
            Next milestone: {nextMilestone}
          </span>
        </div>
        <div className="h-2 w-full bg-neutral-900">
          <div
            className="h-full bg-gradient-to-r from-[#72ef36] to-cyan-400 transition-all duration-300"
            style={{ width: `${Math.max(progressPct, 4)}%` }}
          />
        </div>
        <p className="mt-2.5 text-xs text-neutral-500">
          Confirm badge awards against your AWS Builder Center profile.
        </p>
      </div>

      {/* Main 2-Column Section */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Today's Next Steps */}
        <section className="border border-neutral-800 bg-neutral-950/40 p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between border-b border-neutral-800 pb-2.5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-neutral-300">
              Today&apos;s next steps
            </h2>
            <span className="font-mono text-[11px] text-neutral-500">
              You log your activity
            </span>
          </div>

          <div className="space-y-3">
            {/* Visit Streak — featured green-glow surface */}
            <div className="flex flex-col gap-3 border border-[#72ef36] bg-[#0a0f08] p-4 shadow-[0_0_24px_rgba(114,239,54,0.18)] sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-neutral-800 bg-black text-[#72ef36]">
                  <ArrowRight className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-sans text-sm font-semibold text-white">
                    Sign in to Builder Center
                  </p>
                  <p className="text-xs text-neutral-400">
                    Continue your sign-in streak
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => logCheckIn("7-day-visit-streak")}
                className="min-h-[38px] cursor-pointer bg-[#72ef36] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#82f54a]"
              >
                Log today&apos;s visit
              </button>
            </div>

            {/* Read an article */}
            <div className="flex flex-col gap-3 border border-neutral-800 bg-[#0a0a0a] p-4 transition hover:border-neutral-600 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-neutral-800 bg-black text-cyan-400">
                  <BookOpen className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-sans text-sm font-semibold text-white">
                    Read an article
                  </p>
                  <p className="text-xs text-neutral-400">
                    Build toward your Read 20 Articles badge
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => logCheckIn("read-20-articles")}
                className="min-h-[38px] cursor-pointer border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-cyan-400 transition hover:bg-cyan-500/20"
              >
                +1 Article
              </button>
            </div>

            {/* Vote in a featured poll */}
            <div className="flex flex-col gap-3 border border-neutral-800 bg-[#0a0a0a] p-4 transition hover:border-neutral-600 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-neutral-800 bg-black text-pink-400">
                  <Vote className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-sans text-sm font-semibold text-white">
                    Vote in a featured poll
                  </p>
                  <p className="text-xs text-neutral-400">
                    Weekly goal · check Builder Center
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => logCheckIn("4-votes-in-4-weeks")}
                className="min-h-[38px] cursor-pointer border border-pink-500/40 bg-pink-500/10 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-pink-400 transition hover:bg-pink-500/20"
              >
                +1 Vote
              </button>
            </div>
          </div>
        </section>

        {/* Goals in Progress */}
        <section className="flex flex-col justify-between border border-neutral-800 bg-neutral-950/60 p-5">
          <div>
            <div className="mb-4 flex items-center justify-between border-b border-neutral-800 pb-2.5">
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-neutral-300">
                Goals in progress
              </h2>
              <Link
                href="/badges"
                className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#72ef36] hover:underline"
              >
                View all
              </Link>
            </div>

            <div className="space-y-4">
              <div className="flex items-start justify-between border-b border-neutral-800 pb-3">
                <div>
                  <p className="font-sans text-sm font-semibold text-white">
                    Sign-in streak
                  </p>
                  <p className="text-xs text-neutral-400">
                    Keep the daily habit going
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-[#72ef36]">
                  {signInStreak?.currentCount ?? 0} /{" "}
                  {signInStreak?.targetCount ?? 7} days
                </span>
              </div>

              <div className="flex items-start justify-between border-b border-neutral-800 pb-3">
                <div>
                  <p className="font-sans text-sm font-semibold text-white">
                    Articles read
                  </p>
                  <p className="text-xs text-neutral-400">
                    Read 20 Articles goal
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-cyan-400">
                  {read20Articles?.currentCount ?? 0} /{" "}
                  {read20Articles?.targetCount ?? 20}
                </span>
              </div>

              <div className="flex items-start justify-between">
                <div>
                  <p className="font-sans text-sm font-semibold text-white">
                    Featured poll votes
                  </p>
                  <p className="text-xs text-neutral-400">
                    Return once each week
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-pink-400">
                  {fourVotes?.currentCount ?? 0} /{" "}
                  {fourVotes?.targetCount ?? 4} weeks
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Reward Milestone Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="border border-neutral-800 border-t-2 border-t-pink-500 bg-neutral-950/60 p-4">
          <p className="font-mono text-sm font-bold text-white">7 badges</p>
          <p className="mt-1 text-xs text-neutral-400">$10 AWS credits</p>
        </div>

        <div className="border border-neutral-800 border-t-2 border-t-cyan-400 bg-neutral-950/60 p-4">
          <p className="font-mono text-sm font-bold text-white">14 badges</p>
          <p className="mt-1 text-xs text-neutral-400">
            Additional $20 credits
          </p>
        </div>

        <div className="border border-neutral-800 border-t-2 border-t-[#9333ea] bg-neutral-950/60 p-4">
          <p className="font-mono text-sm font-bold text-white">21 badges</p>
          <p className="mt-1 text-xs text-neutral-400">
            Foundational exam voucher
          </p>
        </div>
      </div>
    </div>
  );
}