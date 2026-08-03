'use client';

import { useSyncExternalStore } from 'react';
import { subscribe, getSnapshot } from './progress';
import type { UserProgress } from './types';

/**
 * Subscribe to the user's progress.
 *
 * Returns `null` during SSR and on the very first client render (so markup
 * matches and hydration doesn't mismatch), then the real progress object.
 * Any call to markLessonComplete / markChallengeSolved / resetProgress /
 * etc. re-renders every component using this hook — so counts stay in sync
 * across pages without a manual refresh.
 */
export function useProgress(): UserProgress | null {
  return useSyncExternalStore<UserProgress | null>(
    subscribe,
    getSnapshot,
    () => null, // server snapshot
  );
}
