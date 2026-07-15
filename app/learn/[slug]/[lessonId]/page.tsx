'use client';

import { use, useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { getTopicById, getLessonById } from '@/lib/data/topics';
import { getProgress, markLessonComplete } from '@/lib/progress';
import LessonViewer from '@/components/LessonViewer';

export default function LessonPage({
  params,
}: {
  params: Promise<{ slug: string; lessonId: string }>;
}) {
  const { slug, lessonId } = use(params);
  const topic = getTopicById(slug);
  const lesson = getLessonById(slug, lessonId);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const p = getProgress();
    setIsCompleted(p.completedLessons.includes(lessonId));
  }, [lessonId]);

  const handleComplete = useCallback(() => {
    markLessonComplete(lessonId);
    setIsCompleted(true);
  }, [lessonId]);

  if (!topic || !lesson) {
    return (
      <div className="p-8 text-center">
        <p className="text-zinc-400">Lesson not found.</p>
        <Link href="/learn" className="text-cyan-400 mt-4 inline-block">← Back to Learn</Link>
      </div>
    );
  }

  const lessonIndex = topic.lessons.findIndex(l => l.id === lessonId);
  const prevLesson = lessonIndex > 0 ? topic.lessons[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < topic.lessons.length - 1 ? topic.lessons[lessonIndex + 1] : null;

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar — lesson list */}
      <div className="w-64 border-r border-zinc-800 bg-zinc-900 flex flex-col flex-shrink-0">
        <div className="p-4 border-b border-zinc-800">
          <Link
            href={`/learn/${slug}`}
            className="text-zinc-400 hover:text-zinc-200 text-sm flex items-center gap-1 transition-colors mb-2"
          >
            ← {topic.title}
          </Link>
        </div>
        <div className="flex-1 overflow-y-auto py-2">
          {topic.lessons.map((l, i) => {
            const done = getProgress().completedLessons.includes(l.id);
            const active = l.id === lessonId;
            return (
              <Link
                key={l.id}
                href={`/learn/${slug}/${l.id}`}
                className={`flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                  active
                    ? `${topic.color} ${topic.textColor} border-r-2 ${topic.borderColor}`
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800'
                }`}
              >
                <div className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs flex-shrink-0 ${
                  done
                    ? 'bg-emerald-500 border-emerald-500 text-white'
                    : active
                    ? `${topic.borderColor} ${topic.textColor} border-2`
                    : 'border-zinc-700 text-zinc-600'
                }`}>
                  {done ? '✓' : i + 1}
                </div>
                <span className="truncate">{l.title}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main lesson content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-8">
          <LessonViewer
            lesson={lesson}
            topicId={slug}
            onComplete={handleComplete}
            isCompleted={isCompleted}
          />

          {/* Navigation */}
          <div className="flex items-center justify-between mt-10 pt-6 border-t border-zinc-800 max-w-3xl mx-auto">
            {prevLesson ? (
              <Link
                href={`/learn/${slug}/${prevLesson.id}`}
                className="flex items-center gap-2 text-zinc-400 hover:text-zinc-200 transition-colors text-sm"
              >
                ← {prevLesson.title}
              </Link>
            ) : <div />}
            {nextLesson && (
              <Link
                href={`/learn/${slug}/${nextLesson.id}`}
                className={`flex items-center gap-2 text-sm font-medium ${topic.textColor} hover:opacity-80 transition-opacity`}
              >
                {nextLesson.title} →
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
