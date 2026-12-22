"use client";

import { useSyncExternalStore } from "react";
import {
  SEED_BADGES,
  SEED_REMINDERS,
  type BadgeItem,
  type ReminderItem,
} from "@/data/seed";

const STORAGE_KEY = "builderpath-tracker-v3";

interface TrackerState {
  badges: BadgeItem[];
  reminders: ReminderItem[];
  savedOpportunityIds: string[];
}

const ZERO_STATE: TrackerState = {
  badges: SEED_BADGES.map((badge) => ({
    ...badge,
    currentCount: 0,
    status: "NOT_STARTED",
  })),
  reminders: SEED_REMINDERS.map((r) => ({ ...r })),
  savedOpportunityIds: [],
};

let memoryState: TrackerState | null = null;
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function readState(): TrackerState {
  if (memoryState) return memoryState;
  if (typeof window === "undefined") return ZERO_STATE;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<TrackerState>;
      if (Array.isArray(parsed.badges) && parsed.badges.length > 0) {
        memoryState = {
          badges: parsed.badges,
          reminders: Array.isArray(parsed.reminders) ? parsed.reminders : [],
          savedOpportunityIds: Array.isArray(parsed.savedOpportunityIds)
            ? parsed.savedOpportunityIds
            : [],
        };
        return memoryState;
      }
    }
  } catch {
    // Ignore malformed storage and fall back to zeroed state
  }

  memoryState = ZERO_STATE;
  return memoryState;
}

function writeState(next: TrackerState) {
  memoryState = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  emitChange();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useTracker() {
  const state = useSyncExternalStore(subscribe, readState, () => ZERO_STATE);

  const logCheckIn = (badgeSlug: string) => {
    const current = readState();
    writeState({
      ...current,
      badges: current.badges.map((badge) => {
        if (badge.badgeSlug !== badgeSlug) return badge;
        const nextCount = Math.min(badge.currentCount + 1, badge.targetCount);
        const nextStatus =
          nextCount >= badge.targetCount
            ? "EARNED"
            : nextCount > 0
              ? "IN_PROGRESS"
              : "NOT_STARTED";
        return { ...badge, currentCount: nextCount, status: nextStatus };
      }),
    });
  };

  const syncBadgesByTitle = (credlyBadgeNames: string[]) => {
    const normalized = credlyBadgeNames.map((n) => n.toLowerCase().trim());
    const current = readState();
    let matchedCount = 0;

    const nextBadges = current.badges.map((badge) => {
      const targetTitle = badge.title.toLowerCase().trim();
      const isMatch = normalized.some(
        (name) => name.includes(targetTitle) || targetTitle.includes(name),
      );

      if (isMatch && badge.status !== "EARNED") {
        matchedCount += 1;
        return {
          ...badge,
          currentCount: badge.targetCount,
          status: "EARNED" as const,
        };
      }
      return badge;
    });

    if (matchedCount > 0) {
      writeState({ ...current, badges: nextBadges });
    }
    return matchedCount;
  };

  const addReminder = (reminder: Omit<ReminderItem, "id">) => {
    const current = readState();
    writeState({
      ...current,
      reminders: [
        ...current.reminders,
        {
          ...reminder,
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        },
      ],
    });
  };

  const removeReminder = (id: string) => {
    const current = readState();
    writeState({
      ...current,
      reminders: current.reminders.filter((rem) => rem.id !== id),
    });
  };

  const toggleReminder = (id: string) => {
    const current = readState();
    writeState({
      ...current,
      reminders: current.reminders.map((rem) =>
        rem.id === id ? { ...rem, enabled: !rem.enabled } : rem,
      ),
    });
  };

  const toggleSaveOpportunity = (id: string) => {
    const current = readState();
    const exists = current.savedOpportunityIds.includes(id);
    writeState({
      ...current,
      savedOpportunityIds: exists
        ? current.savedOpportunityIds.filter((item) => item !== id)
        : [...current.savedOpportunityIds, id],
    });
  };

  const resetDemo = () => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
    }
    memoryState = ZERO_STATE;
    emitChange();
  };

  const earnedCount = state.badges.filter((b) => b.status === "EARNED").length;

  return {
    badges: state.badges,
    reminders: state.reminders,
    savedOpportunityIds: state.savedOpportunityIds,
    earnedCount,
    hydrated: true,
    logCheckIn,
    syncBadgesByTitle,
    addReminder,
    toggleReminder,
    removeReminder,
    toggleSaveOpportunity,
    resetDemo,
  };
}
