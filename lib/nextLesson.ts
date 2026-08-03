import { topics } from './data/topics';

export interface NextUp {
  topicId: string;
  topicTitle: string;
  topicIcon: string;
  textColor: string;
  lessonId: string;
  lessonTitle: string;
  duration: string;
  /** 1-based position of this lesson within its topic, for "Lesson 3 of 12". */
  index: number;
  total: number;
  /** True when the user hasn't completed anything yet. */
  isStart: boolean;
}

/**
 * The lesson to resume on: the first incomplete lesson of the first topic the
 * user has already started, so they finish a path before being sent to a new
 * one. If nothing is in progress, falls back to the first unfinished topic.
 * Returns null only when every lesson in the app is complete.
 */
export function getNextLesson(completedLessons: string[]): NextUp | null {
  const done = new Set(completedLessons);

  const build = (t: (typeof topics)[number], lessonIdx: number): NextUp => ({
    topicId: t.id,
    topicTitle: t.title,
    topicIcon: t.icon,
    textColor: t.textColor,
    lessonId: t.lessons[lessonIdx].id,
    lessonTitle: t.lessons[lessonIdx].title,
    duration: t.lessons[lessonIdx].duration,
    index: lessonIdx + 1,
    total: t.lessons.length,
    isStart: done.size === 0,
  });

  // Prefer a topic that is started but not finished.
  for (const t of topics) {
    if (t.lessons.length === 0) continue;
    const doneCount = t.lessons.filter(l => done.has(l.id)).length;
    if (doneCount > 0 && doneCount < t.lessons.length) {
      const idx = t.lessons.findIndex(l => !done.has(l.id));
      if (idx !== -1) return build(t, idx);
    }
  }

  // Otherwise the first topic with anything left to do.
  for (const t of topics) {
    const idx = t.lessons.findIndex(l => !done.has(l.id));
    if (idx !== -1) return build(t, idx);
  }

  return null;
}
