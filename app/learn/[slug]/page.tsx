'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { use } from 'react';
import { getTopicById } from '@/lib/data/topics';
import { getProgress } from '@/lib/progress';
import ProgressBar from '@/components/ProgressBar';

export default function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const topic = getTopicById(slug);
  const [completedLessons, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    setCompleted(getProgress().completedLessons);
  }, []);

  if (!topic) {
    return (
      <div className="p-8 text-center">
        <p className="text-zinc-400">Topic not found.</p>
        <Link href="/learn" className="text-cyan-400 mt-4 inline-block">← Back to Learn</Link>
      </div>
    );
  }

  const done = topic.lessons.filter(l => completedLessons.includes(l.id)).length;
  const pct = Math.round((done / topic.lessons.length) * 100);

  return (
    <div className="p-8 max-w-4xl">
      <Link href="/learn" className="text-zinc-400 hover:text-zinc-200 text-sm mb-6 inline-flex items-center gap-1 transition-colors">
        ← Learning Paths
      </Link>

      {/* Header */}
      <div className={`${topic.color} border ${topic.borderColor} rounded-xl p-6 mb-8`}>
        <div className="flex items-start gap-4">
          <div className="text-5xl">{topic.icon}</div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white mb-1">{topic.title}</h1>
            <p className="text-zinc-400 mb-4">{topic.description}</p>
            <div className="flex items-center gap-4 text-sm mb-3">
              <span className="text-zinc-400">{topic.lessons.length} lessons</span>
              <span className={`font-medium ${topic.textColor}`}>{done}/{topic.lessons.length} completed</span>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                topic.difficulty === 'Beginner' ? 'bg-emerald-500/20 text-emerald-400' :
                topic.difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-red-500/20 text-red-400'
              }`}>
                {topic.difficulty}
              </span>
            </div>
            <ProgressBar value={pct} />
          </div>
        </div>
      </div>

      {/* Lessons list */}
      <div className="space-y-2">
        {topic.lessons.map((lesson, i) => {
          const isComplete = completedLessons.includes(lesson.id);
          const isNext = !isComplete && done === i;
          return (
            <Link
              key={lesson.id}
              href={`/learn/${topic.id}/${lesson.id}`}
              className={`flex items-center gap-4 p-4 rounded-xl border transition-all group ${
                isComplete
                  ? 'bg-emerald-500/5 border-emerald-500/20 hover:bg-emerald-500/10'
                  : isNext
                  ? `${topic.color} ${topic.borderColor} border`
                  : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700'
              }`}
            >
              <div className={`w-9 h-9 rounded-full border-2 flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                isComplete
                  ? 'bg-emerald-500 border-emerald-500 text-white'
                  : isNext
                  ? `${topic.borderColor} ${topic.textColor}`
                  : 'border-zinc-700 text-zinc-600'
              }`}>
                {isComplete ? '✓' : i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <div className={`font-medium ${isComplete ? 'text-zinc-300' : 'text-white'}`}>
                  {lesson.title}
                </div>
                <div className="text-zinc-500 text-sm">{lesson.duration}</div>
              </div>
              {isNext && (
                <span className={`text-sm font-medium ${topic.textColor} flex-shrink-0`}>
                  Start →
                </span>
              )}
              {isComplete && (
                <span className="text-emerald-400 text-sm flex-shrink-0">Done</span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
