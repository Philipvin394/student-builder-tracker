'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, RefreshCw, ShieldCheck } from 'lucide-react';
import { useTracker } from '@/lib/useTracker';

const SYNC_KEY = 'builderpath-credly-sync-v1';

export function CredlySyncCard() {
  const { syncBadgesByTitle } = useTracker();

  const [enabled, setEnabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return Boolean(JSON.parse(window.localStorage.getItem(SYNC_KEY) ?? '{}').enabled);
    } catch {
      return false;
    }
  });
  const [username, setUsername] = useState(() => {
    if (typeof window === 'undefined') return '';
    try {
      return JSON.parse(window.localStorage.getItem(SYNC_KEY) ?? '{}').username ?? '';
    } catch {
      return '';
    }
  });
  const [showLearnMore, setShowLearnMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const persistPrefs = (nextEnabled: boolean, nextUsername: string) => {
    try {
      window.localStorage.setItem(
        SYNC_KEY,
        JSON.stringify({ enabled: nextEnabled, username: nextUsername })
      );
    } catch {
      // ignore storage errors
    }
  };

  const handleToggle = () => {
    const next = !enabled;
    setEnabled(next);
    setMessage(null);
    setError(null);
    persistPrefs(next, username);
  };

  const handleSync = async () => {
    if (!username.trim()) {
      setError('Enter your public Credly username or profile URL first.');
      return;
    }
    setLoading(true);
    setError(null);
    setMessage(null);
    persistPrefs(true, username.trim());

    try {
      const res = await fetch(
        `/api/credly?username=${encodeURIComponent(username.trim())}`
      );
      const data = await res.json();

      if (!res.ok) {
        setError(data?.error ?? 'Could not sync from Credly.');
        return;
      }

      const names: string[] = Array.isArray(data?.badges)
        ? data.badges.map((b: { name: string }) => b.name).filter(Boolean)
        : [];

      const updated = syncBadgesByTitle(names);
      setMessage(
        updated > 0
          ? `Synced! Marked ${updated} matching badge${updated === 1 ? '' : 's'} as earned.`
          : `Checked ${names.length} public Credly badge${names.length === 1 ? '' : 's'} — no new matches to update.`
      );
    } catch {
      setError('Network error while checking Credly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="border border-neutral-800 bg-neutral-950/60 p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-xl">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#72ef36]" />
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-white">
              Credly Auto-Sync · Optional
            </h2>
          </div>
          <p className="mt-1.5 text-sm text-neutral-400">
            Allow BuilderPath to check your <strong className="text-neutral-200">public</strong> Credly badges and automatically mark matching ones as earned.
          </p>

          <button
            type="button"
            onClick={() => setShowLearnMore((prev) => !prev)}
            className="mt-2 inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#72ef36] hover:underline"
          >
            {showLearnMore ? 'Hide details' : 'Learn more about this sync'}
            {showLearnMore ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {/* Toggle Switch */}
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          aria-label="Toggle Credly auto-sync"
          onClick={handleToggle}
          className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center border transition ${
            enabled
              ? 'border-[#72ef36] bg-[#72ef36]/20'
              : 'border-neutral-700 bg-neutral-900'
          }`}
        >
          <span
            className={`inline-block h-5 w-5 transform transition ${
              enabled
                ? 'translate-x-6 bg-[#72ef36]'
                : 'translate-x-1 bg-neutral-500'
            }`}
          />
        </button>
      </div>

      {/* Expandable Learn More section */}
      {showLearnMore && (
        <div className="mt-4 space-y-2 border-t border-neutral-800 pt-4 text-xs leading-relaxed text-neutral-400">
          <p>
            <strong className="text-neutral-200">What we read:</strong> Only the public badge titles listed on your Credly profile URL (the same list anyone can view when you share your link).
          </p>
          <p>
            <strong className="text-neutral-200">What we never ask for:</strong> Your AWS password, Credly login, email, or private account data. You can turn this switch off at any time and track manually instead.
          </p>
          <p>
            <strong className="text-neutral-200">Note:</strong> Badges earned strictly inside AWS Builder Center that are not published to Credly can still be checked off manually in one click.
          </p>
        </div>
      )}

      {/* Sync Controls (visible only when toggled ON) */}
      {enabled && (
        <div className="mt-4 flex flex-col gap-3 border-t border-neutral-800 pt-4 sm:flex-row sm:items-center">
          <input
            type="text"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              persistPrefs(true, e.target.value);
            }}
            placeholder="Paste Credly URL or username (e.g. credly.com/users/you)"
            className="flex-1 border border-neutral-700 bg-[#0a0a0a] px-3 py-2 font-mono text-xs text-white placeholder:text-neutral-500 focus:border-[#72ef36] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleSync}
            disabled={loading}
            className="inline-flex cursor-pointer items-center justify-center gap-2 bg-[#72ef36] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#82f54a] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            {loading ? 'Syncing...' : 'Sync now'}
          </button>
        </div>
      )}

      {message && (
        <p className="mt-3 font-mono text-xs text-[#72ef36]">{message}</p>
      )}
      {error && (
        <p className="mt-3 font-mono text-xs text-red-400">{error}</p>
      )}
    </section>
  );
}