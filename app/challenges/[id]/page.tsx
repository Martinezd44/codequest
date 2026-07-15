'use client';

import { use, useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { getChallengeById } from '@/lib/data/challenges';
import { getProgress, markChallengeSolved } from '@/lib/progress';
import dynamic from 'next/dynamic';

const ChallengeEditor = dynamic(() => import('@/components/ChallengeEditor'), { ssr: false });

export default function ChallengePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const challenge = getChallengeById(id);
  const [isSolved, setIsSolved] = useState(false);

  useEffect(() => {
    if (!challenge) return;
    setIsSolved(getProgress().solvedChallenges.includes(id));
  }, [id, challenge]);

  const handleSolve = useCallback(() => {
    markChallengeSolved(id);
    setIsSolved(true);
  }, [id]);

  if (!challenge) {
    return (
      <div className="p-8 text-center">
        <p className="text-zinc-400">Challenge not found.</p>
        <Link href="/challenges" className="text-cyan-400 mt-4 inline-block">← Back to Challenges</Link>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      {/* Top bar */}
      <div className="flex items-center gap-4 px-6 py-3 border-b border-zinc-800 bg-zinc-900 flex-shrink-0">
        <Link href="/challenges" className="text-zinc-400 hover:text-zinc-200 text-sm transition-colors">
          ← Challenges
        </Link>
        <span className="text-zinc-600">|</span>
        <span className="text-white font-medium">{challenge.title}</span>
        {isSolved && (
          <span className="text-emerald-400 text-sm flex items-center gap-1">✓ Solved</span>
        )}
      </div>

      {/* Editor — fills remaining height */}
      <div className="flex-1 min-h-0">
        <ChallengeEditor
          challenge={challenge}
          onSolve={handleSolve}
          isSolved={isSolved}
        />
      </div>
    </div>
  );
}
