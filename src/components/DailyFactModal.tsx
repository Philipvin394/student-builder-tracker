'use client';

import { useSyncExternalStore } from 'react';
import { Sparkles, X } from 'lucide-react';

const FACTS = [
  'Reading 1 short AWS Builder Center article a day builds cloud fluency faster than cramming.',
  'Hitting 7 badges unlocks $10 in AWS credits — keep your streak moving today!',
  'Completing 14 badges unlocks another $20 in credits toward hands-on AWS experiments.',
  'All 21 badges put you on track for a Foundational AWS Certification exam voucher.',
  'Share one small win this week with your AWS Student Builder Group!',
];

const LAST_SEEN_KEY = 'builderpath-daily-fact-seen-date';
const CHANGE_EVENT = 'builderpath-daily-fact-dismissed';

function getTodayKey() {
  return new Date().toISOString().slice(0, 10); // e.g. "2026-12-22"
}

function getDailyFact() {
  // Deterministic pick per day so it stays consistent all day
  const dayNum = Math.floor(Date.now() / (24 * 60 * 60 * 1000));
  return FACTS[dayNum % FACTS.length];
}

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getSnapshot() {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(LAST_SEEN_KEY) !== getTodayKey();
  } catch {
    return false;
  }
}

function getServerSnapshot() {
  return false;
}

export function DailyFactModal() {
  const shouldShow = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  if (!shouldShow) return null;

  const handleDismiss = () => {
    try {
      window.localStorage.setItem(LAST_SEEN_KEY, getTodayKey());
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="daily-fact-title"
      onClick={handleDismiss}
    >
      <div
        className="w-full max-w-md border border-neutral-800 bg-[#0a0a0a] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2 text-[#72ef36]">
            <Sparkles className="h-5 w-5" />
            <h3
              id="daily-fact-title"
              className="font-mono text-sm font-bold uppercase tracking-wider text-white"
            >
              Daily Builder Boost
            </h3>
          </div>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Close modal"
            className="cursor-pointer text-neutral-500 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-neutral-300">
          {getDailyFact()}
        </p>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={handleDismiss}
            className="cursor-pointer bg-[#72ef36] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-black hover:bg-[#82f54a]"
          >
            Got it, let&apos;s build
          </button>
        </div>
      </div>
    </div>
  );
}