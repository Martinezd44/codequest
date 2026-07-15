'use client';

import type { UserProgress } from './types';

const KEY = 'codequest_progress';

export function getProgress(): UserProgress {
  if (typeof window === 'undefined') return defaultProgress();
  try {
    const stored = localStorage.getItem(KEY);
    if (!stored) return defaultProgress();
    const p = JSON.parse(stored) as UserProgress;
    if (!p.solvedExercises) p.solvedExercises = [];
    return p;
  } catch {
    return defaultProgress();
  }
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

export function resetProgress(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(KEY);
}
