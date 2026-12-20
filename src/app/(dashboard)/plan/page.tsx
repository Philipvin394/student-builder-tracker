'use client';

import { useState } from 'react';
import { Bell, ShieldCheck } from 'lucide-react';
import { useTracker } from '@/lib/useTracker';

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export default function PlanPage() {
  const { badges, reminders, toggleReminder, addReminder } = useTracker();
  const [selectedSlug, setSelectedSlug] = useState('7-day-visit-streak');
  const [timeLocal, setTimeLocal] = useState('19:00');
  const [selectedDays, setSelectedDays] = useState<string[]>(['M', 'T', 'W', 'T', 'F']);

  const toggleDay = (idx: number, day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
    void idx;
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const badge = badges.find((b) => b.badgeSlug === selectedSlug);
    if (!badge) return;
    addReminder({
      badgeSlug: badge.badgeSlug,
      label: badge.title,
      subtitle: `${badge.category} goal · custom schedule`,
      timeLocal,
      daysOfWeek: selectedDays.length ? selectedDays : ['M'],
      enabled: true,
    });
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-800 pb-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
            My Plan / Reminders
          </p>
          <h1 className="mt-1 font-sans text-3xl font-semibold tracking-tight text-white">
            Keep your goals on your radar.
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            Choose a reminder time that works for your routine.
          </p>
        </div>

        <span className="border border-[#72ef36]/60 bg-[#72ef36]/10 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#72ef36]">
          Dashboard Reminders · MVP
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left: Reminders + Add Form */}
        <div className="space-y-6 lg:col-span-2">
          <section className="border border-neutral-800 bg-black p-6">
            <div className="mb-4 flex items-center justify-between border-b border-neutral-800 pb-3">
              <h2 className="font-mono text-sm font-bold uppercase tracking-wider text-white">
                Your reminders
              </h2>
              <span className="font-mono text-[11px] uppercase text-neutral-500">
                Local Time
              </span>
            </div>

            <div className="space-y-3">
              {reminders.map((rem) => (
                <div
                  key={rem.id}
                  className="flex items-center justify-between gap-4 border border-neutral-800 bg-neutral-950 p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-cyan-500/40 bg-cyan-500/10 text-cyan-400">
                      <Bell className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-sans text-sm font-semibold text-white">
                        {rem.label}
                      </p>
                      <p className="text-xs text-neutral-400">{rem.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-neutral-300">
                      {rem.timeLocal}
                    </span>
                    <button
                      onClick={() => toggleReminder(rem.id)}
                      className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition ${
                        rem.enabled
                          ? 'border-[#72ef36] bg-[#72ef36] text-black'
                          : 'border-neutral-700 bg-black text-neutral-500'
                      }`}
                    >
                      {rem.enabled ? 'On' : 'Off'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Add reminder form */}
          <form
            onSubmit={handleSave}
            className="border border-dashed border-neutral-700 bg-black p-6"
          >
            <h2 className="font-mono text-sm font-bold uppercase tracking-wider text-white">
              Set a reminder for a badge goal
            </h2>
            <p className="mt-1 text-xs text-neutral-400">
              Choose a goal, time, and days. Saved locally in Demo Mode.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase text-neutral-400">
                  Badge activity
                </label>
                <select
                  value={selectedSlug}
                  onChange={(e) => setSelectedSlug(e.target.value)}
                  className="w-full border border-neutral-700 bg-neutral-950 px-3 py-2 font-mono text-xs text-white focus:border-[#72ef36] focus:outline-none"
                >
                  {badges.map((b) => (
                    <option key={b.badgeSlug} value={b.badgeSlug}>
                      {b.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase text-neutral-400">
                  Reminder time
                </label>
                <input
                  type="time"
                  value={timeLocal}
                  onChange={(e) => setTimeLocal(e.target.value)}
                  className="w-full border border-neutral-700 bg-neutral-950 px-3 py-2 font-mono text-xs text-white focus:border-[#72ef36] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <p className="mb-1.5 font-mono text-[11px] uppercase text-neutral-400">
                Repeat on
              </p>
              <div className="flex gap-1.5">
                {DAYS.map((day, idx) => (
                  <button
                    key={`${day}-${idx}`}
                    type="button"
                    onClick={() => toggleDay(idx, day)}
                    className={`h-8 w-8 cursor-pointer font-mono text-xs font-bold transition ${
                      selectedDays.includes(day)
                        ? 'bg-blue-500 text-white'
                        : 'border border-neutral-700 bg-neutral-950 text-neutral-400'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 cursor-pointer bg-[#72ef36] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#82f54a]"
            >
              Save reminder
            </button>
          </form>
        </div>

        {/* Right: Phased approach */}
        <aside className="border border-neutral-800 bg-black p-6">
          <div className="mb-4 flex items-center justify-between border-b border-neutral-800 pb-3">
            <h2 className="font-mono text-sm font-bold uppercase tracking-wider text-white">
              How reminders appear
            </h2>
            <span className="font-mono text-[11px] uppercase text-neutral-500">
              Phased
            </span>
          </div>

          <div className="space-y-4 text-xs">
            <div className="flex items-start justify-between gap-2 border-b border-neutral-800 pb-3">
              <div>
                <p className="font-mono font-bold text-white">In-app dashboard</p>
                <p className="text-neutral-400">Shown when you open your tracker</p>
              </div>
              <span className="font-mono text-[10px] font-bold uppercase text-[#72ef36]">
                First Version
              </span>
            </div>
            <div className="flex items-start justify-between gap-2 border-b border-neutral-800 pb-3">
              <div>
                <p className="font-mono font-bold text-white">Email reminder</p>
                <p className="text-neutral-400">Needs a separate notification setup</p>
              </div>
              <span className="font-mono text-[10px] uppercase text-neutral-500">
                Later
              </span>
            </div>
            <div className="flex items-start justify-between gap-2 pb-2">
              <div>
                <p className="font-mono font-bold text-white">SMS reminder</p>
                <p className="text-neutral-400">Kept out to remain free-first</p>
              </div>
              <span className="font-mono text-[10px] uppercase text-neutral-500">
                Not included
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2.5 border border-neutral-800 bg-neutral-950 p-3 text-[11px] text-neutral-400">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#72ef36]" />
            <p>
              <strong className="font-mono text-neutral-200">
                Your schedule stays yours.
              </strong>{' '}
              The tracker does not monitor your browsing on Builder Center.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}