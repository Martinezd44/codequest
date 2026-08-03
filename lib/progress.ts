'use client';

import type { UserProgress } from './types';

const KEY = 'codequest_progress';

// ── Reactive store ───────────────────────────────────────────────────────────
// Components subscribe via useProgress() (lib/useProgress.ts). getSnapshot must
// return a STABLE reference between writes or useSyncExternalStore loops forever,
// so the parsed progress is cached and only invalidated when we save.
const listeners = new Set<() => void>();
let snapshot: UserProgress | null = null;

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Cached, referentially stable progress object for the current client state. */
export function getSnapshot(): UserProgress {
  if (snapshot === null) snapshot = readFromStorage();
  return snapshot;
}

function notify(): void {
  snapshot = null; // next read re-parses
  listeners.forEach(l => l());
}

function readFromStorage(): UserProgress {
  if (typeof window === 'undefined') return defaultProgress();
  try {
    const stored = localStorage.getItem(KEY);
    if (!stored) return defaultProgress();
    const p = JSON.parse(stored) as UserProgress;
    // Backfill fields added after a user's progress was first saved
    if (!p.completedLessons) p.completedLessons = [];
    if (!p.solvedChallenges) p.solvedChallenges = [];
    if (!p.solvedExercises) p.solvedExercises = [];
    if (!p.completedProjects) p.completedProjects = [];
    if (!p.quizScores) p.quizScores = {};
    if (typeof p.xp !== 'number') p.xp = 0;
    if (typeof p.streak !== 'number') p.streak = 0;
    if (!p.lastVisit) p.lastVisit = new Date().toISOString();
    return p;
  } catch {
    return defaultProgress();
  }
}

export function getProgress(): UserProgress {
  return getSnapshot();
}

function defaultProgress(): UserProgress {
  return {
    completedLessons: [],
    solvedChallenges: [],
    solvedExercises: [],
    completedProjects: [],
    quizScores: {},
    xp: 0,
    streak: 0,
    lastVisit: new Date().toISOString(),
  };
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify(progress));
  notify(); // every subscribed page re-renders with the new state
}

export function markLessonComplete(lessonId: string): UserProgress {
  const p = getProgress();
  if (!p.completedLessons.includes(lessonId)) {
    p.completedLessons.push(lessonId);
    p.xp += 50;
  }
  saveProgress(p);
  return p;
}

export function markChallengeSolved(challengeId: string): UserProgress {
  const p = getProgress();
  if (!p.solvedChallenges.includes(challengeId)) {
    p.solvedChallenges.push(challengeId);
    p.xp += 100;
  }
  saveProgress(p);
  return p;
}

export function markExerciseSolved(exerciseId: string): UserProgress {
  const p = getProgress();
  if (!p.solvedExercises.includes(exerciseId)) {
    p.solvedExercises.push(exerciseId);
    p.xp += 30;
  }
  saveProgress(p);
  return p;
}

export function saveQuizScore(quizId: string, score: number): UserProgress {
  const p = getProgress();
  const prev = p.quizScores[quizId] ?? 0;
  if (score > prev) {
    p.quizScores[quizId] = score;
    p.xp += Math.floor(score * 10);
  }
  saveProgress(p);
  return p;
}

export function markProjectComplete(projectId: string): UserProgress {
  const p = getProgress();
  if (!p.completedProjects) p.completedProjects = [];
  if (!p.completedProjects.includes(projectId)) {
    p.completedProjects.push(projectId);
    p.xp += 150;
  }
  saveProgress(p);
  return p;
}

/**
 * Update the daily streak based on the last visit date.
 * Call once when the app loads (e.g. on the dashboard).
 * - Same day: streak unchanged
 * - Consecutive day: streak + 1
 * - Missed a day (or first visit): streak resets to 1
 */
export function touchStreak(): UserProgress {
  const p = getProgress();
  const today = new Date();
  const last = new Date(p.lastVisit);
  const dayMs = 24 * 60 * 60 * 1000;
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  const lastStart = new Date(last.getFullYear(), last.getMonth(), last.getDate()).getTime();
  const diffDays = Math.round((todayStart - lastStart) / dayMs);

  if (p.streak === 0 || diffDays > 1 || diffDays < 0) {
    p.streak = 1; // first visit ever, or streak broken
  } else if (diffDays === 1) {
    p.streak += 1; // visited yesterday — extend the streak
  }
  // diffDays === 0 → already counted today, leave streak as-is

  p.lastVisit = today.toISOString();
  saveProgress(p);
  return p;
}

export function resetProgress(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(KEY);
  notify();
}

// ── Backup / restore ─────────────────────────────────────────────────────────
// All progress lives in one localStorage key, so clearing browser data wipes it
// permanently. These let the user keep a file backup and move between devices.

/** Download the current progress as a timestamped .json file. */
export function exportProgress(): void {
  if (typeof window === 'undefined') return;
  const data = JSON.stringify({ ...getProgress(), _exportedAt: new Date().toISOString() }, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `codequest-progress-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export interface ImportResult {
  ok: boolean;
  message: string;
}

/**
 * Restore progress from an exported file's text.
 * Merges with existing progress rather than replacing it, so importing an old
 * backup can never lose newer work: id lists are unioned, XP/streak/quiz scores
 * take the higher value.
 */
export function importProgress(json: string): ImportResult {
  let incoming: Partial<UserProgress>;
  try {
    incoming = JSON.parse(json) as Partial<UserProgress>;
  } catch {
    return { ok: false, message: 'That file is not valid JSON.' };
  }
  if (typeof incoming !== 'object' || incoming === null || !Array.isArray(incoming.completedLessons)) {
    return { ok: false, message: 'That does not look like a CodeQuest progress file.' };
  }

  const current = getProgress();
  const union = (a: string[] = [], b: string[] = []) => [...new Set([...a, ...b])];

  const merged: UserProgress = {
    completedLessons: union(current.completedLessons, incoming.completedLessons),
    solvedChallenges: union(current.solvedChallenges, incoming.solvedChallenges),
    solvedExercises: union(current.solvedExercises, incoming.solvedExercises),
    completedProjects: union(current.completedProjects, incoming.completedProjects),
    quizScores: { ...current.quizScores },
    xp: Math.max(current.xp ?? 0, incoming.xp ?? 0),
    streak: Math.max(current.streak ?? 0, incoming.streak ?? 0),
    lastVisit: new Date().toISOString(),
  };
  for (const [id, score] of Object.entries(incoming.quizScores ?? {})) {
    merged.quizScores[id] = Math.max(merged.quizScores[id] ?? 0, score);
  }

  saveProgress(merged);
  const added = merged.completedLessons.length - current.completedLessons.length;
  return { ok: true, message: `Progress restored. ${added > 0 ? `${added} new lesson${added === 1 ? '' : 's'} added.` : 'Everything in that file was already saved.'}` };
}
