"use client";

import { useEffect, useState } from "react";
import {
  BadgeItem,
  INITIAL_BADGES,
  INITIAL_REMINDERS,
  ReminderItem,
} from "@/data/seed";

const STORAGE_KEY = "builderpath_demo_state_v1";

interface StoredState {
  badges: BadgeItem[];
  reminders: ReminderItem[];
  savedOpportunityIds: string[];
}

function getInitialState(): StoredState {
  const fallback: StoredState = {
    badges: INITIAL_BADGES,
    reminders: INITIAL_REMINDERS,
    savedOpportunityIds: ["opp-amplify-hackathon"],
  };

  if (typeof window === "undefined") return fallback;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      badges: parsed.badges ?? fallback.badges,
      reminders: parsed.reminders ?? fallback.reminders,
      savedOpportunityIds:
        parsed.savedOpportunityIds ?? fallback.savedOpportunityIds,
    };
  } catch {
    return fallback;
  }
}

export function useTracker() {
  const [state, setState] = useState<StoredState>(getInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, [state]);

  const logCheckIn = (badgeSlug: string) => {
    const today = new Date().toISOString().split("T")[0];
    setState((prev) => ({
      ...prev,
      badges: prev.badges.map((badge) => {
        if (badge.badgeSlug !== badgeSlug) return badge;
        const nextCount = Math.min(badge.currentCount + 1, badge.targetCount);
        const nextStatus =
          nextCount >= badge.targetCount ? "EARNED" : "IN_PROGRESS";
        return {
          ...badge,
          currentCount: nextCount,
          status: nextStatus,
          lastCheckInDate: today,
        };
      }),
    }));
  };

  const toggleReminder = (id: string) => {
    setState((prev) => ({
      ...prev,
      reminders: prev.reminders.map((rem) =>
        rem.id === id ? { ...rem, enabled: !rem.enabled } : rem,
      ),
    }));
  };

  const addReminder = (reminder: Omit<ReminderItem, "id">) => {
    setState((prev) => ({
      ...prev,
      reminders: [{ ...reminder, id: `rem-${Date.now()}` }, ...prev.reminders],
    }));
  };

  const toggleSaveOpportunity = (id: string) => {
    setState((prev) => ({
      ...prev,
      savedOpportunityIds: prev.savedOpportunityIds.includes(id)
        ? prev.savedOpportunityIds.filter((item) => item !== id)
        : [...prev.savedOpportunityIds, id],
    }));
  };

  const resetDemo = () => {
    const fresh: StoredState = {
      badges: INITIAL_BADGES,
      reminders: INITIAL_REMINDERS,
      savedOpportunityIds: ["opp-amplify-hackathon"],
    };
    setState(fresh);
    window.localStorage.removeItem(STORAGE_KEY);
  };

  const earnedCount = state.badges.filter((b) => b.status === "EARNED").length;

  return {
    badges: state.badges,
    reminders: state.reminders,
    savedOpportunityIds: state.savedOpportunityIds,
    earnedCount,
    logCheckIn,
    toggleReminder,
    addReminder,
    toggleSaveOpportunity,
    resetDemo,
  };
}
