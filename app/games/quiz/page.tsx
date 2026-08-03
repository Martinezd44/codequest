'use client';

import { useState, useEffect, useCallback } from 'react';
import { topics } from '@/lib/data/topics';
import type { MultipleChoiceQuestion } from '@/lib/types';
import { saveQuizScore } from '@/lib/progress';

type QuizItem = MultipleChoiceQuestion & { topicTitle: string };

function getAllQuestions(): QuizItem[] {
  const items: QuizItem[] = [];
  topics.forEach(topic => {
    topic.lessons.forEach(lesson => {
      lesson.quiz.forEach(q => {
        // Quiz game only handles multiple-choice questions
        if (!q.type || q.type === 'multiple_choice') {
          items.push({ ...q, topicTitle: topic.title });
        }
      });
    });
  });
  return items;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type Phase = 'select' | 'playing' | 'done';

export default function QuizPage() {
  const [phase, setPhase] = useState<Phase>('select');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [questionCount, setQuestionCount] = useState(10);
  const [questions, setQuestions] = useState<QuizItem[]>([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [answered, setAnswered] = useState(false);

  const startQuiz = () => {
    const all = getAllQuestions();
    const pool = selectedTopic === 'all'
      ? all
      : all.filter(q => q.topicTitle === selectedTopic);
    const chosen = shuffle(pool).slice(0, questionCount);
    setQuestions(chosen);
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setAnswered(false);
    setTimeLeft(20);
    setPhase('playing');
  };

  const advance = useCallback(() => {
    if (current + 1 >= questions.length) {
      const pct = Math.round((score / questions.length) * 100);
      saveQuizScore(`quiz-${selectedTopic}`, pct);
      setPhase('done');
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
      setAnswered(false);
      setTimeLeft(20);
    }
  }, [current, questions.length, score, selectedTopic]);

  const answer = (i: number) => {
    if (answered) return;
    setSelected(i);
    setAnswered(true);
    if (i === questions[current]?.correct) {
      setScore(s => s + 1);
    }
  };

  // Countdown: one interval per question, cleared when answered or the phase changes.
  useEffect(() => {
    if (phase !== 'playing' || answered) return;
    const iv = setInterval(() => {
      setTimeLeft(tl => {
        if (tl <= 1) {
          clearInterval(iv);
          setAnswered(true); // time's up — reveal the answer
          return 0;
        }
        return tl - 1;
      });
    }, 1000);
    return () => clearInterval(iv);
  }, [phase, answered, current]);

  if (phase === 'select') {
    return (
      <div className="p-4 sm:p-8 max-w-xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2">Quiz Mode</h1>
        <p className="text-zinc-400 mb-8">Test your knowledge with timed questions.</p>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Topic</label>
            <select
              value={selectedTopic}
              onChange={e => setSelectedTopic(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-zinc-200 text-sm focus:outline-none focus:border-zinc-500"
            >
              <option value="all">All Topics</option>
              {topics.map(t => (
                <option key={t.id} value={t.title}>{t.title}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Number of Questions: <span className="text-cyan-400">{questionCount}</span>
            </label>
            <input
              type="range"
              min={5}
              max={20}
              value={questionCount}
              onChange={e => setQuestionCount(Number(e.target.value))}
              className="w-full accent-cyan-500"
            />
            <div className="flex justify-between text-xs text-zinc-500 mt-1">
              <span>5</span><span>20</span>
            </div>
          </div>

          <div className="bg-zinc-800 rounded-lg p-3 text-sm text-zinc-400">
            <div>⏱️ 20 seconds per question</div>
            <div>✓ Explanations after each answer</div>
          </div>

          <button
            onClick={startQuiz}
            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-medium py-3 rounded-lg transition-colors"
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'done') {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="p-4 sm:p-8 max-w-md mx-auto text-center">
        <div className="text-6xl mb-4">{pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '📚'}</div>
        <h1 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h1>
        <div className={`text-5xl font-bold mb-2 ${pct >= 80 ? 'text-emerald-400' : pct >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
          {score}/{questions.length}
        </div>
        <p className="text-zinc-400 mb-8">{pct}% correct</p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => setPhase('select')}
            className="bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
          >
            Back to Setup
          </button>
          <button
            onClick={startQuiz}
            className="bg-cyan-600 hover:bg-cyan-500 text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const q = questions[current];

  return (
    <div className="p-4 sm:p-8 max-w-2xl mx-auto">
      {/* Progress */}
      <div className="flex items-center justify-between mb-6">
        <span className="text-zinc-400 text-sm">Question {current + 1} of {questions.length}</span>
        <div className="flex items-center gap-3">
          <span className="text-emerald-400 text-sm font-medium">{score} correct</span>
          <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold text-sm ${
            timeLeft <= 5 ? 'border-red-500 text-red-400' : 'border-cyan-500 text-cyan-400'
          }`}>
            {timeLeft}
          </div>
        </div>
      </div>

      <div className="w-full bg-zinc-800 rounded-full h-1.5 mb-8">
        <div
          className="bg-cyan-500 h-1.5 rounded-full transition-all"
          style={{ width: `${((current) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-4">
        <div className="text-xs text-zinc-500 mb-3">{q.topicTitle}</div>
        <p className="text-white font-medium text-lg leading-relaxed">{q.question}</p>
      </div>

      {/* Options */}
      <div className="space-y-2 mb-4">
        {q.options.map((opt, i) => {
          let cls = 'border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white';
          if (answered) {
            if (i === q.correct) cls = 'border-emerald-500 bg-emerald-500/10 text-emerald-300';
            else if (i === selected) cls = 'border-red-500 bg-red-500/10 text-red-300';
            else cls = 'border-zinc-800 text-zinc-600';
          } else if (selected === i) {
            cls = 'border-cyan-500 bg-cyan-500/10 text-cyan-300';
          }
          return (
            <button
              key={i}
              onClick={() => answer(i)}
              className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-all ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="bg-zinc-800 rounded-lg p-4 mb-4 text-sm text-zinc-300">
          <span className="text-white font-medium">Explanation: </span>
          {q.explanation}
        </div>
      )}

      {answered && (
        <button
          onClick={advance}
          className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-medium py-2.5 rounded-lg transition-colors"
        >
          {current + 1 >= questions.length ? 'See Results' : 'Next Question →'}
        </button>
      )}
    </div>
  );
}
