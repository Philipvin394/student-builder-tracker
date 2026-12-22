'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { Sparkles } from 'lucide-react';

const FACTS = [
  'Reading 1 short AWS Builder Center article a day builds cloud fluency faster than cramming.',
  'Hitting 7 badges unlocks $10 in AWS credits — keep your streak moving today!',
  'Completing 14 badges unlocks another $20 in credits toward hands-on AWS experiments.',
  'All 21 badges put you on track for a Foundational AWS Certification exam voucher.',
  'Share one small win this week with your AWS Student Builder Group!',
];

const FACT_KEY = 'builderpath-fact-notif-v1';
const CHANGE_EVENT = 'builderpath-fact-change';
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

interface FactStorage {
  enabled?: boolean;
  lastSent?: number;
}

function readFactStorage(): FactStorage {
  try {
    return JSON.parse(window.localStorage.getItem(FACT_KEY) ?? '{}') as FactStorage;
  } catch {
    return {};
  }
}

function fireFactNotification(customBody?: string) {
  if (typeof window === 'undefined' || !('Notification' in window)) return;
  if (Notification.permission !== 'granted') return;

  const body = customBody ?? FACTS[Math.floor(Math.random() * FACTS.length)];
  new Notification('BuilderPath · Daily Builder Fact', {
    body,
    icon: '/icon.png',
  });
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
  return Boolean(readFactStorage().enabled);
}

function getServerSnapshot() {
  return false;
}

export function BuilderFactToggle() {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [toast, setToast] = useState<string | null>(null);

  // Automatically send a fresh fun fact when the user comes back on a new day
  useEffect(() => {
    if (!enabled) return;
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    if (Notification.permission !== 'granted') return;

    const saved = readFactStorage();
    const lastSent = typeof saved.lastSent === 'number' ? saved.lastSent : 0;
    const now = Date.now();

    if (now - lastSent >= ONE_DAY_MS) {
      window.localStorage.setItem(
        FACT_KEY,
        JSON.stringify({ enabled: true, lastSent: now })
      );
      fireFactNotification();
    }
  }, [enabled]);

  const handleToggle = async () => {
    if (enabled) {
      window.localStorage.setItem(FACT_KEY, JSON.stringify({ enabled: false }));
      window.dispatchEvent(new Event(CHANGE_EVENT));
      setToast('Off');
      setTimeout(() => setToast(null), 2000);
      return;
    }

    if (typeof window === 'undefined' || !('Notification' in window)) {
      setToast('Not supported in this browser');
      return;
    }

    const permission =
      Notification.permission === 'default'
        ? await Notification.requestPermission()
        : Notification.permission;

    if (permission !== 'granted') {
      setToast('Blocked in browser settings');
      return;
    }

    window.localStorage.setItem(
      FACT_KEY,
      JSON.stringify({ enabled: true, lastSent: Date.now() })
    );
    window.dispatchEvent(new Event(CHANGE_EVENT));
    setToast('On · First fact sent!');
    setTimeout(() => setToast(null), 2500);
    fireFactNotification();
  };

  return (
    <div className="flex items-center justify-between gap-4 border border-neutral-800 bg-neutral-950/40 px-4 py-3">
      <div className="flex items-center gap-2.5">
        <Sparkles className="h-4 w-4 shrink-0 text-[#72ef36]" />
        <div>
          <p className="font-mono text-xs font-semibold text-white">
            Daily Builder Facts
          </p>
          <p className="text-[11px] text-neutral-400">
            {toast ?? '1 daily cloud tip when you visit BuilderPath'}
          </p>
        </div>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        aria-label="Toggle Daily Builder Facts"
        onClick={handleToggle}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border transition ${
          enabled
            ? 'border-[#72ef36] bg-[#72ef36]/20'
            : 'border-neutral-700 bg-neutral-900'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform transition ${
            enabled
              ? 'translate-x-5 bg-[#72ef36]'
              : 'translate-x-1 bg-neutral-500'
          }`}
        />
      </button>
    </div>
  );
}