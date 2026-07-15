'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { topics } from '@/lib/data/topics';
import { getProgress } from '@/lib/progress';
import ProgressBar from '@/components/ProgressBar';

export default function LearnPage() {
  const [completedLessons, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    setCompleted(getProgress().completedLessons);
  }, []);

  return (
    <div className="p-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Learning Paths</h1>
        <p className="text-zinc-400">
          Complete lessons in order, or jump to any topic you&apos;re curious about.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {topics.map(topic => {
          const done = topic.lessons.filter(l => completedLessons.includes(l.id)).length;
          const pct = topic.lessons.length > 0 ? Math.round((done / topic.lessons.length) * 100) : 0;
          return (
            <div key={topic.id} className={`${topic.color} border ${topic.borderColor} rounded-xl p-6`}>
              <div className="flex items-start gap-5">
                <div className="text-4xl">{topic.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap mb-1">
                    <h2 className="text-xl font-bold text-white">{topic.title}</h2>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      topic.difficulty === 'Beginner' ? 'bg-emerald-500/20 text-emerald-400' :
                      topic.difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {topic.difficulty}
                    </span>
                  </div>
                  <p className="text-zinc-400 text-sm mb-3">{topic.description}</p>
                  <div className="flex gap-1.5 flex-wrap mb-4">
                    {topic.tags.map(tag => (
                      <span key={tag} className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-sm text-zinc-400">{topic.lessons.length} lessons</span>
                    <span className={`text-sm font-medium ${topic.textColor}`}>
                      {done}/{topic.lessons.length} completed
                    </span>
                  </div>
                  <ProgressBar value={pct} />
                </div>
                <Link
                  href={`/learn/${topic.id}`}
                  className="shrink-0 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                >
                  {done > 0 ? 'Continue' : 'Start'} →
                </Link>
              </div>

              {/* Lesson list preview */}
              <div className="mt-4 pl-14 grid grid-cols-2 gap-2">
                {topic.lessons.map(lesson => {
                  const isComplete = completedLessons.includes(lesson.id);
                  return (
                    <Link
                      key={lesson.id}
                      href={`/learn/${topic.id}/${lesson.id}`}
                      className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 transition-colors group"
                    >
                      <span className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs flex-shrink-0 ${
                        isComplete
                          ? 'bg-emerald-500 border-emerald-500 text-white'
                          : 'border-zinc-600 group-hover:border-zinc-400'
                      }`}>
                        {isComplete ? '✓' : ''}
                      </span>
                      <span className="truncate">{lesson.title}</span>
                      <span className="text-zinc-600 text-xs ml-auto flex-shrink-0">{lesson.duration}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
