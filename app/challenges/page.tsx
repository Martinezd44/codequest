'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { challenges } from '@/lib/data/challenges';
import { getProgress } from '@/lib/progress';

type Filter = 'All' | 'Easy' | 'Medium' | 'Hard';

const diffColors = {
  Easy: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  Medium: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  Hard: 'text-red-400 bg-red-400/10 border-red-400/20',
};

export default function ChallengesPage() {
  const [filter, setFilter] = useState<Filter>('All');
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setSolvedIds(getProgress().solvedChallenges);
  }, []);

  const filtered = challenges.filter(c => {
    const matchDiff = filter === 'All' || c.difficulty === filter;
    const matchSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.categories.some(cat => cat.toLowerCase().includes(search.toLowerCase()));
    return matchDiff && matchSearch;
  });

  const counts = {
    total: challenges.length,
    solved: solvedIds.length,
    easy: challenges.filter(c => c.difficulty === 'Easy').length,
    medium: challenges.filter(c => c.difficulty === 'Medium').length,
    hard: challenges.filter(c => c.difficulty === 'Hard').length,
  };

  return (
    <div className="p-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Coding Challenges</h1>
        <p className="text-zinc-400">LeetCode-style problems to sharpen your problem-solving skills.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total', value: counts.total, color: 'text-zinc-300' },
          { label: 'Easy', value: counts.easy, color: 'text-emerald-400' },
          { label: 'Medium', value: counts.medium, color: 'text-yellow-400' },
          { label: 'Hard', value: counts.hard, color: 'text-red-400' },
        ].map(s => (
          <div key={s.label} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-center">
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-zinc-400 text-sm">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-6">
        <input
          type="text"
          placeholder="Search problems..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-zinc-600 w-64"
        />
        <div className="flex gap-2">
          {(['All', 'Easy', 'Medium', 'Hard'] as Filter[]).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filter === f
                  ? 'bg-zinc-700 text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Challenge list */}
      <div className="space-y-2">
        {filtered.map((c, i) => {
          const solved = solvedIds.includes(c.id);
          return (
            <Link
              key={c.id}
              href={`/challenges/${c.id}`}
              className="flex items-center gap-4 p-4 bg-zinc-900 border border-zinc-800 rounded-xl hover:border-zinc-600 transition-colors group"
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${
                solved ? 'bg-emerald-500 text-white' : 'bg-zinc-800 text-zinc-500 group-hover:text-zinc-300'
              }`}>
                {solved ? '✓' : i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-white font-medium group-hover:text-cyan-300 transition-colors">
                  {c.title}
                </div>
                <div className="flex gap-1.5 mt-1">
                  {c.categories.map(cat => (
                    <span key={cat} className="text-xs text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded">
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded border font-medium flex-shrink-0 ${diffColors[c.difficulty]}`}>
                {c.difficulty}
              </span>
            </Link>
          );
        })}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-zinc-500">No problems match your search.</div>
        )}
      </div>
    </div>
  );
}
