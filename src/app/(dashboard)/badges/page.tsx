'use client';

import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCreative, Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

import 'swiper/css';
import 'swiper/css/effect-creative';
import 'swiper/css/pagination';

import { BadgeIcon } from '@/components/BadgeIcon';
import { ResetButton } from '@/components/ResetButton';
import { CredlySyncCard } from '@/components/CredlySyncCard';
import { useTracker } from '@/lib/useTracker';
import type { BadgeItem, BadgeStatus } from '@/data/seed';

const FILTERS: { label: string; value: 'ALL' | BadgeStatus }[] = [
  { label: 'All badges', value: 'ALL' },
  { label: 'In progress', value: 'IN_PROGRESS' },
  { label: 'Earned', value: 'EARNED' },
  { label: 'Not started', value: 'NOT_STARTED' },
];

const BATCH_SIZE = 5;

function chunkBadges(items: BadgeItem[], size: number): BadgeItem[][] {
  const groups: BadgeItem[][] = [];
  for (let i = 0; i < items.length; i += size) {
    groups.push(items.slice(i, i + size));
  }
  return groups;
}

export default function BadgesPage() {
  const { badges, earnedCount, logCheckIn } = useTracker();
  const [filter, setFilter] = useState<'ALL' | BadgeStatus>('ALL');
  const [selectedSlug, setSelectedSlug] = useState<string>(
    badges[0]?.badgeSlug ?? 'hello-world'
  );
  const [activeSet, setActiveSet] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  const inProgressCount = badges.filter((b) => b.status === 'IN_PROGRESS').length;
  const notStartedCount = badges.filter((b) => b.status === 'NOT_STARTED').length;

  const filtered =
    filter === 'ALL' ? badges : badges.filter((b) => b.status === filter);

  const sets = chunkBadges(filtered, BATCH_SIZE);
  const safeSetIndex = activeSet < sets.length ? activeSet : 0;

  const selectedBadge =
    filtered.find((b) => b.badgeSlug === selectedSlug) ?? filtered[0] ?? badges[0];

  const handleFilterChange = (next: 'ALL' | BadgeStatus) => {
    setFilter(next);
    setActiveSet(0);
    swiperRef.current?.slideTo(0, 0);
    const nextList =
      next === 'ALL' ? badges : badges.filter((b) => b.status === next);
    if (nextList[0]) {
      setSelectedSlug(nextList[0].badgeSlug);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-800 pb-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
            My Progress / Badge Catalog
          </p>
          <h1 className="mt-1 font-sans text-3xl font-semibold tracking-tight text-white">
            My badges
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            Read 5 badges at a time, then swipe or use the arrows to pop up the next set.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="border border-[#72ef36]/60 bg-[#72ef36]/10 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#72ef36]">
            {earnedCount} / {badges.length} Recorded · Demo
          </span>
          <ResetButton />
        </div>
      </div>

      {/* Summary counters */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="border border-neutral-800 bg-neutral-950/60 p-4">
          <p className="font-mono text-2xl font-bold text-[#72ef36]">{earnedCount}</p>
          <p className="font-mono text-xs text-neutral-400">Earned · confirmed by you</p>
        </div>
        <div className="border border-neutral-800 bg-neutral-950/60 p-4">
          <p className="font-mono text-2xl font-bold text-cyan-400">{inProgressCount}</p>
          <p className="font-mono text-xs text-neutral-400">In progress</p>
        </div>
        <div className="border border-neutral-800 bg-neutral-950/60 p-4">
          <p className="font-mono text-2xl font-bold text-neutral-300">{notStartedCount}</p>
          <p className="font-mono text-xs text-neutral-400">Not started</p>
        </div>
      </div>

      {/* Optional Credly Auto-Sync toggle + Learn more */}
      <CredlySyncCard />

      {/* Filter tabs + Set Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => handleFilterChange(tab.value)}
              className={`cursor-pointer px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition ${
                filter === tab.value
                  ? 'bg-[#72ef36] text-black'
                  : 'border border-neutral-700 bg-black text-neutral-300 hover:border-neutral-500'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            disabled={safeSetIndex === 0}
            aria-label="Previous set"
            className="flex h-9 w-9 cursor-pointer items-center justify-center border border-neutral-700 bg-black text-neutral-200 transition hover:border-[#72ef36] hover:text-[#72ef36] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="font-mono text-xs text-neutral-300">
            Set {sets.length > 0 ? safeSetIndex + 1 : 0} / {sets.length}
          </span>
          <button
            onClick={() => swiperRef.current?.slideNext()}
            disabled={safeSetIndex >= sets.length - 1}
            aria-label="Next set"
            className="flex h-9 w-9 cursor-pointer items-center justify-center border border-neutral-700 bg-black text-neutral-200 transition hover:border-[#72ef36] hover:text-[#72ef36] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 3D Perspective Deck of 5-Badge Sets */}
      {sets.length > 0 && (
        <div
          className="overflow-hidden border border-neutral-800 bg-neutral-950/40 p-5 pt-8"
          style={{ perspective: '1200px' }}
        >
          <Swiper
            key={filter}
            modules={[EffectCreative, Navigation, Pagination]}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={(swiper) => setActiveSet(swiper.activeIndex)}
            effect="creative"
            grabCursor
            speed={550}
            creativeEffect={{
              limitProgress: 2,
              perspective: true,
              prev: {
                shadow: true,
                translate: ['-18%', 20, -240],
                rotate: [0, 12, 0],
                scale: 0.85,
                opacity: 0,
              },
              next: {
                shadow: true,
                translate: ['18%', -14, -200],
                rotate: [0, -12, 0],
                scale: 0.9,
                opacity: 0.45,
              },
            }}
            pagination={{ type: 'progressbar' }}
            className="overflow-visible! pb-10! pt-4!"
          >
            {sets.map((group, groupIndex) => {
              const start = groupIndex * BATCH_SIZE + 1;
              const end = start + group.length - 1;

              return (
                <SwiperSlide key={`set-${start}`}>
                  <div className="space-y-4 border border-neutral-800 bg-[#050505] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.85)]">
                    <div className="flex items-center justify-between border-b border-neutral-800 pb-2.5">
                      <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-neutral-300">
                        Set {groupIndex + 1} · Badges {start}–{end}
                      </h2>
                      <span className="font-mono text-[11px] text-neutral-500">
                        {group.filter((b) => b.status === 'EARNED').length} / {group.length} earned
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                      {group.map((badge) => {
                        const isSelected = badge.badgeSlug === selectedBadge?.badgeSlug;
                        const statusColor =
                          badge.status === 'EARNED'
                            ? 'text-[#72ef36]'
                            : badge.status === 'IN_PROGRESS'
                              ? 'text-cyan-400'
                              : 'text-neutral-500';

                        return (
                          <button
                            key={badge.badgeSlug}
                            type="button"
                            onClick={() => setSelectedSlug(badge.badgeSlug)}
                            className={`flex min-h-62.5 cursor-pointer flex-col justify-between border p-4 text-left transition-all duration-300 ${
                              isSelected
                                ? '-translate-y-1 border-[#72ef36] bg-[#0a0f08] shadow-[0_0_24px_rgba(114,239,54,0.18)]'
                                : 'border-neutral-800 bg-[#0a0a0a] hover:-translate-y-0.5 hover:border-neutral-600'
                            }`}
                          >
                            {/* Top row: Icon + Category */}
                            <div className="flex items-center justify-between gap-2">
                              <div
                                className={`flex h-11 w-11 shrink-0 items-center justify-center border border-neutral-800 bg-black ${statusColor}`}
                              >
                                <BadgeIcon slug={badge.badgeSlug} className="h-7 w-7" />
                              </div>
                              <span className="truncate font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                                {badge.category.replace('_', ' ')}
                              </span>
                            </div>

                            {/* Middle: Title + what to do */}
                            <div className="my-4 flex-1">
                              <h3 className="font-sans text-sm font-semibold leading-snug text-white">
                                {badge.title}
                              </h3>
                              <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                                {badge.description}
                              </p>
                            </div>

                            {/* Bottom: Progress + Status pill */}
                            <div className="flex items-center justify-between gap-2 border-t border-neutral-800 pt-3">
                              <span className={`font-mono text-[11px] ${statusColor}`}>
                                {badge.currentCount} / {badge.targetCount}
                              </span>
                              <span
                                className={`shrink-0 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${
                                  badge.status === 'EARNED'
                                    ? 'bg-[#72ef36] text-black'
                                    : badge.status === 'IN_PROGRESS'
                                      ? 'border border-cyan-500/40 bg-cyan-500/10 text-cyan-400'
                                      : 'border border-neutral-700 text-neutral-500'
                                }`}
                              >
                                {badge.status.replace('_', ' ')}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      )}

      {/* Selected Badge Action Panel */}
      {selectedBadge && (
        <section className="flex flex-wrap items-center justify-between gap-6 border border-neutral-800 bg-neutral-950/90 p-6">
          <div className="flex max-w-xl items-start gap-4">
            <div
              className={`flex h-14 w-14 shrink-0 items-center justify-center border border-neutral-800 bg-black ${
                selectedBadge.status === 'EARNED'
                  ? 'text-[#72ef36]'
                  : selectedBadge.status === 'IN_PROGRESS'
                    ? 'text-cyan-400'
                    : 'text-neutral-500'
              }`}
            >
              <BadgeIcon slug={selectedBadge.badgeSlug} className="h-10 w-10" />
            </div>
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#72ef36]">
                Selected Badge · {selectedBadge.category.replace('_', ' ')}
              </p>
              <h2 className="mt-1 font-sans text-2xl font-semibold tracking-tight text-white">
                {selectedBadge.title}
              </h2>
              <p className="mt-1.5 font-sans text-xs leading-relaxed text-neutral-400">
                {selectedBadge.description}
              </p>
            </div>
          </div>

          <div className="w-full max-w-xs space-y-3">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-neutral-400">Your logged check-ins</span>
              <span className="font-bold text-[#72ef36]">
                {selectedBadge.currentCount} / {selectedBadge.targetCount}
              </span>
            </div>

            <div className="h-2 w-full bg-neutral-900">
              <div
                className="h-full bg-[#72ef36] transition-all duration-300"
                style={{
                  width: `${Math.min(
                    (selectedBadge.currentCount / selectedBadge.targetCount) * 100,
                    100
                  )}%`,
                }}
              />
            </div>

            <button
              onClick={() => logCheckIn(selectedBadge.badgeSlug)}
              disabled={selectedBadge.status === 'EARNED'}
              className={`w-full cursor-pointer py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition ${
                selectedBadge.status === 'EARNED'
                  ? 'cursor-not-allowed border border-neutral-700 bg-neutral-900 text-neutral-500'
                  : 'bg-[#72ef36] text-black hover:bg-[#82f54a]'
              }`}
            >
              {selectedBadge.status === 'EARNED'
                ? 'Badge Completed'
                : 'Log Progress Check-in'}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}