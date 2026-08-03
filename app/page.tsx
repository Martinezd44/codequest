'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { topics } from '@/lib/data/topics';
import { challenges } from '@/lib/data/challenges';
import { resetProgress, touchStreak, exportProgress, importProgress } from '@/lib/progress';
import { useProgress } from '@/lib/useProgress';
import { getNextLesson } from '@/lib/nextLesson';
import ProgressBar from '@/components/ProgressBar';

const totalLessons = topics.reduce((sum, t) => sum + t.lessons.length, 0);

export default function Dashboard() {
  const progress = useProgress();
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [importMsg, setImportMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  // Record today's visit for the streak counter (writes, then notifies subscribers).
  useEffect(() => {
    touchStreak();
  }, []);

  function handleReset() {
    resetProgress();
    setShowResetConfirm(false);
  }

  async function handleImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const result = importProgress(await file.text());
    setImportMsg({ ok: result.ok, text: result.message });
    e.target.value = ''; // allow re-picking the same file
  }

  if (!progress) return null;

  const lessonsCompleted = progress.completedLessons.length;
  const challengesSolved = progress.solvedChallenges.length;
  const overallPct = Math.round((lessonsCompleted / totalLessons) * 100);
  const nextUp = getNextLesson(progress.completedLessons);

  return (
    <div className="p-4 sm:p-8 max-w-6xl">
      {/* Reset confirm modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-6 max-w-sm w-full mx-4">
            <h3 className="text-white font-bold text-lg mb-2">Reset All Progress?</h3>
            <p className="text-zinc-400 text-sm mb-6">This will erase all your XP, completed lessons, solved challenges, and quiz scores. This cannot be undone.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white py-2 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleReset}
                className="flex-1 bg-red-600 hover:bg-red-500 text-white py-2 rounded-lg font-medium transition-colors"
              >
                Reset Everything
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-6 gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Welcome back!</h1>
          <p className="text-zinc-400">Your journey to becoming an engineer continues.</p>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <button
            onClick={exportProgress}
            title="Download your progress as a JSON file"
            className="text-xs text-zinc-400 hover:text-cyan-400 border border-zinc-700 hover:border-cyan-500/50 px-3 py-1.5 rounded-lg transition-colors"
          >
            Export
          </button>
          <button
            onClick={() => fileInput.current?.click()}
            title="Restore progress from a previously exported file"
            className="text-xs text-zinc-400 hover:text-cyan-400 border border-zinc-700 hover:border-cyan-500/50 px-3 py-1.5 rounded-lg transition-colors"
          >
            Import
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />
          <button
            onClick={() => setShowResetConfirm(true)}
            className="text-xs text-zinc-500 hover:text-red-400 border border-zinc-700 hover:border-red-500/50 px-3 py-1.5 rounded-lg transition-colors"
          >
            Reset
          </button>
        </div>
      </div>

      {importMsg && (
        <div
          className={`mb-6 rounded-lg border px-4 py-3 text-sm flex items-start justify-between gap-4 ${
            importMsg.ok
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-red-500/10 border-red-500/30 text-red-300'
          }`}
        >
          <span>{importMsg.text}</span>
          <button onClick={() => setImportMsg(null)} className="text-zinc-400 hover:text-white flex-shrink-0">
            ✕
          </button>
        </div>
      )}

      {/* Continue where you left off */}
      {nextUp && (
        <Link
          href={`/learn/${nextUp.topicId}/${nextUp.lessonId}`}
          className="block bg-gradient-to-r from-cyan-500/10 to-transparent border border-cyan-500/30 hover:border-cyan-400/60 rounded-xl p-5 mb-8 transition-colors group"
        >
          <div className="flex items-center gap-4">
            <span className="text-3xl flex-shrink-0">{nextUp.topicIcon}</span>
            <div className="flex-1 min-w-0">
              <div className="text-xs uppercase tracking-wide text-cyan-400 font-semibold mb-1">
                {nextUp.isStart ? 'Start here' : 'Pick up where you left off'}
              </div>
              <div className="text-white font-semibold text-lg truncate group-hover:text-cyan-300 transition-colors">
                {nextUp.lessonTitle}
              </div>
              <div className="text-zinc-400 text-sm mt-0.5">
                {nextUp.topicTitle} · Lesson {nextUp.index} of {nextUp.total} · {nextUp.duration}
              </div>
            </div>
            <span className="text-cyan-400 font-medium text-sm flex-shrink-0 group-hover:translate-x-0.5 transition-transform">
              {nextUp.isStart ? 'Begin' : 'Continue'} →
            </span>
          </div>
        </Link>
      )}

      {/* Stats bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {[
          { label: 'Day Streak', value: `${progress.streak} 🔥`, icon: '📅', color: 'text-orange-400' },
          { label: 'XP Earned', value: progress.xp.toLocaleString(), icon: '⚡', color: 'text-yellow-400' },
          { label: 'Lessons Done', value: `${lessonsCompleted}/${totalLessons}`, icon: '📚', color: 'text-blue-400' },
          { label: 'Challenges Solved', value: `${challengesSolved}/${challenges.length}`, icon: '🧩', color: 'text-purple-400' },
          { label: 'Overall Progress', value: `${overallPct}%`, icon: '📈', color: 'text-emerald-400' },
        ].map(stat => (
          <div key={stat.label} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-zinc-400 text-sm mt-1 flex items-center gap-1">
              <span>{stat.icon}</span> {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Overall progress */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-semibold">Overall Learning Progress</h2>
          <span className="text-cyan-400 font-bold">{overallPct}%</span>
        </div>
        <ProgressBar value={overallPct} color="bg-cyan-500" height="h-2" />
      </div>

      {/* Quick access */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Link href="/challenges" className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-5 hover:bg-purple-500/15 transition-colors group">
          <div className="text-2xl mb-2">🧩</div>
          <div className="text-white font-semibold group-hover:text-purple-300 transition-colors">Challenges</div>
          <div className="text-zinc-400 text-sm mt-1">{challenges.length} coding problems</div>
        </Link>
        <Link href="/games/test" className="bg-cyan-500/10 border border-cyan-500/20 rounded-xl p-5 hover:bg-cyan-500/15 transition-colors group">
          <div className="text-2xl mb-2">📋</div>
          <div className="text-white font-semibold group-hover:text-cyan-300 transition-colors">Full Exam</div>
          <div className="text-zinc-400 text-sm mt-1">Comprehensive test, all topics</div>
        </Link>
        <Link href="/games/quiz" className="bg-pink-500/10 border border-pink-500/20 rounded-xl p-5 hover:bg-pink-500/15 transition-colors group">
          <div className="text-2xl mb-2">🎯</div>
          <div className="text-white font-semibold group-hover:text-pink-300 transition-colors">Quiz Game</div>
          <div className="text-zinc-400 text-sm mt-1">Timed quizzes per topic</div>
        </Link>
        <Link href="/games/flashcards" className="bg-teal-500/10 border border-teal-500/20 rounded-xl p-5 hover:bg-teal-500/15 transition-colors group">
          <div className="text-2xl mb-2">🃏</div>
          <div className="text-white font-semibold group-hover:text-teal-300 transition-colors">Flashcards</div>
          <div className="text-zinc-400 text-sm mt-1">Memorize key concepts</div>
        </Link>
      </div>

      {/* Learning paths */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-bold text-lg">Learning Paths</h2>
          <Link href="/learn" className="text-cyan-400 text-sm hover:text-cyan-300 transition-colors">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {topics.map(topic => {
            const topicLessons = topic.lessons.length;
            const done = topic.lessons.filter(l => progress.completedLessons.includes(l.id)).length;
            const pct = topicLessons > 0 ? Math.round((done / topicLessons) * 100) : 0;
            return (
              <Link
                key={topic.id}
                href={`/learn/${topic.id}`}
                className={`${topic.color} border ${topic.borderColor} rounded-xl p-5 hover:opacity-90 transition-opacity group`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="text-2xl mb-1">{topic.icon}</div>
                    <div className="text-white font-semibold group-hover:text-zinc-100">{topic.title}</div>
                  </div>
                  <div className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    topic.difficulty === 'Beginner' ? 'bg-emerald-500/20 text-emerald-400' :
                    topic.difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {topic.difficulty}
                  </div>
                </div>
                <p className="text-zinc-400 text-sm mb-3 line-clamp-2">{topic.description}</p>
                <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
                  <span>{topicLessons} lessons</span>
                  <span className={topic.textColor}>{done}/{topicLessons} done</span>
                </div>
                <ProgressBar value={pct} color={`bg-current ${topic.textColor}`} />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
