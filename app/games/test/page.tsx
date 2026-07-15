'use client';

import { useState, useCallback } from 'react';
import { topics } from '@/lib/data/topics';
import type { QuizQuestion, MultipleChoiceQuestion, FillBlankQuestion, CodePredictQuestion, DebugQuestion } from '@/lib/types';
import { saveQuizScore } from '@/lib/progress';

type TestItem = QuizQuestion & { topicTitle: string; topicId: string };
type Answer = number | string | string[] | null;
type Phase = 'setup' | 'taking' | 'results';

function getAllQuestions(): TestItem[] {
  const items: TestItem[] = [];
  for (const topic of topics) {
    for (const lesson of topic.lessons) {
      for (const q of lesson.quiz) {
        items.push({ ...q, topicTitle: topic.title, topicId: topic.id });
      }
    }
  }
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

function initAnswer(q: QuizQuestion): Answer {
  if (q.type === 'fill_blank') return new Array(q.blanks.length).fill('');
  if (q.type === 'code_predict') return '';
  return null;
}

function isCorrect(q: QuizQuestion, a: Answer): boolean {
  if (q.type === 'fill_blank') {
    if (!Array.isArray(a)) return false;
    return (q as FillBlankQuestion).blanks.every((exp, i) =>
      ((a as string[])[i] ?? '').trim().toLowerCase() === exp.trim().toLowerCase()
    );
  }
  if (q.type === 'code_predict') {
    return typeof a === 'string' && a.trim() === (q as CodePredictQuestion).expected.trim();
  }
  return a === (q as MultipleChoiceQuestion | DebugQuestion).correct;
}

function isAnswered(q: QuizQuestion, a: Answer): boolean {
  if (q.type === 'fill_blank') return Array.isArray(a) && (a as string[]).every(s => s.trim() !== '');
  if (q.type === 'code_predict') return typeof a === 'string' && a.trim() !== '';
  return a !== null;
}

export default function TestPage() {
  const [phase, setPhase] = useState<Phase>('setup');
  const [count, setCount] = useState(30);
  const [questions, setQuestions] = useState<TestItem[]>([]);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [current, setCurrent] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [showResults, setShowResults] = useState(false);

  function startTest() {
    const pool = shuffle(getAllQuestions()).slice(0, count);
    setQuestions(pool);
    setAnswers(pool.map(initAnswer));
    setCurrent(0);
    setSubmitted(false);
    setShowResults(false);
    setPhase('taking');
  }

  const q = questions[current];

  function setAnswer(value: Answer) {
    if (submitted) return;
    const next = [...answers];
    next[current] = value;
    setAnswers(next);
  }

  function next() {
    setSubmitted(false);
    if (current + 1 >= questions.length) {
      const score = answers.filter((a, i) => isCorrect(questions[i], a)).length;
      const pct = Math.round((score / questions.length) * 100);
      saveQuizScore('comprehensive-test', pct);
      setPhase('results');
    } else {
      setCurrent(c => c + 1);
    }
  }

  // ── SETUP ────────────────────────────────────────────
  if (phase === 'setup') {
    const total = getAllQuestions().length;
    return (
      <div className="p-8 max-w-xl mx-auto">
        <div className="mb-8">
          <div className="text-4xl mb-3">📋</div>
          <h1 className="text-3xl font-bold text-white mb-2">Comprehensive Test</h1>
          <p className="text-zinc-400">A full exam drawing from every topic and all question types — multiple choice, fill-in-the-blank, predict the output, and debug the code. No timer. Take your time.</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Number of Questions: <span className="text-cyan-400 font-bold">{count}</span>
            </label>
            <input
              type="range" min={10} max={Math.min(total, 50)} step={5}
              value={count}
              onChange={e => setCount(Number(e.target.value))}
              className="w-full accent-cyan-500"
            />
            <div className="flex justify-between text-xs text-zinc-500 mt-1">
              <span>10</span><span>{Math.min(total, 50)}</span>
            </div>
          </div>

          <div className="bg-zinc-800 rounded-lg p-4 space-y-2 text-sm text-zinc-400">
            <div className="flex justify-between"><span>Total question pool</span><span className="text-white">{total}</span></div>
            <div className="flex justify-between"><span>Topics covered</span><span className="text-white">{topics.length}</span></div>
            <div className="flex justify-between"><span>Question types</span><span className="text-white">4 types</span></div>
            <div className="flex justify-between"><span>Timer</span><span className="text-emerald-400">None — exam mode</span></div>
          </div>

          <button
            onClick={startTest}
            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Start Exam
          </button>
        </div>
      </div>
    );
  }

  // ── RESULTS ──────────────────────────────────────────
  if (phase === 'results') {
    const score = answers.filter((a, i) => isCorrect(questions[i], a)).length;
    const pct = Math.round((score / questions.length) * 100);

    // Breakdown by topic
    const topicMap: Record<string, { title: string; total: number; correct: number }> = {};
    questions.forEach((q, i) => {
      if (!topicMap[q.topicId]) topicMap[q.topicId] = { title: q.topicTitle, total: 0, correct: 0 };
      topicMap[q.topicId].total++;
      if (isCorrect(q, answers[i])) topicMap[q.topicId].correct++;
    });

    // Breakdown by question type
    const typeMap: Record<string, { total: number; correct: number }> = {};
    questions.forEach((q, i) => {
      const t = q.type ?? 'multiple_choice';
      if (!typeMap[t]) typeMap[t] = { total: 0, correct: 0 };
      typeMap[t].total++;
      if (isCorrect(q, answers[i])) typeMap[t].correct++;
    });

    const typeLabels: Record<string, string> = {
      multiple_choice: 'Multiple Choice',
      fill_blank: 'Fill in the Blank',
      code_predict: 'Predict the Output',
      debug: 'Debug the Code',
    };

    return (
      <div className="p-8 max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">{pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '📚'}</div>
          <h1 className="text-3xl font-bold text-white mb-1">Test Complete</h1>
          <div className={`text-6xl font-bold mt-3 mb-1 ${pct >= 80 ? 'text-emerald-400' : pct >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
            {pct}%
          </div>
          <p className="text-zinc-400">{score} of {questions.length} correct</p>
          <p className="text-zinc-500 text-sm mt-1">
            {pct >= 90 ? 'Outstanding. You\'ve mastered this material.' :
             pct >= 80 ? 'Great work — you have solid understanding.' :
             pct >= 60 ? 'Good foundation — review the weaker areas below.' :
             'Keep studying — the breakdowns below show where to focus.'}
          </p>
        </div>

        {/* Score by question type */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-4">
          <h2 className="text-white font-semibold mb-4">By Question Type</h2>
          <div className="space-y-3">
            {Object.entries(typeMap).map(([type, data]) => {
              const p = Math.round((data.correct / data.total) * 100);
              return (
                <div key={type}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-zinc-300">{typeLabels[type] ?? type}</span>
                    <span className={p >= 70 ? 'text-emerald-400' : p >= 50 ? 'text-yellow-400' : 'text-red-400'}>
                      {data.correct}/{data.total} ({p}%)
                    </span>
                  </div>
                  <div className="w-full bg-zinc-800 rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full ${p >= 70 ? 'bg-emerald-500' : p >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                      style={{ width: `${p}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Score by topic */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-6">
          <h2 className="text-white font-semibold mb-4">By Topic</h2>
          <div className="space-y-3">
            {Object.entries(topicMap)
              .sort((a, b) => (b[1].correct / b[1].total) - (a[1].correct / a[1].total))
              .map(([id, data]) => {
                const p = Math.round((data.correct / data.total) * 100);
                return (
                  <div key={id}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-zinc-300">{data.title}</span>
                      <span className={p >= 70 ? 'text-emerald-400' : p >= 50 ? 'text-yellow-400' : 'text-red-400'}>
                        {data.correct}/{data.total}
                      </span>
                    </div>
                    <div className="w-full bg-zinc-800 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all ${p >= 70 ? 'bg-emerald-500' : p >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                        style={{ width: `${p}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setPhase('setup')}
            className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white py-2.5 rounded-lg font-medium transition-colors"
          >
            Back to Setup
          </button>
          <button
            onClick={startTest}
            className="flex-1 bg-cyan-600 hover:bg-cyan-500 text-white py-2.5 rounded-lg font-medium transition-colors"
          >
            Retake Test
          </button>
        </div>
      </div>
    );
  }

  // ── TAKING THE TEST ──────────────────────────────────
  if (!q) return null;
  const answered = isAnswered(q, answers[current]);
  const progress = ((current) / questions.length) * 100;

  return (
    <div className="p-8 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-zinc-400 text-sm">Question {current + 1} of {questions.length}</span>
        <span className="text-zinc-500 text-xs">{q.topicTitle}</span>
      </div>
      <div className="w-full bg-zinc-800 rounded-full h-1.5 mb-6">
        <div className="bg-cyan-500 h-1.5 rounded-full transition-all" style={{ width: `${progress}%` }} />
      </div>

      {/* Question card */}
      <QuestionCard
        q={q}
        answer={answers[current]}
        submitted={submitted}
        onAnswer={setAnswer}
      />

      {/* Actions */}
      <div className="mt-5 flex gap-3">
        {!submitted ? (
          <button
            onClick={() => setSubmitted(true)}
            disabled={!answered}
            className="flex-1 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 disabled:cursor-not-allowed text-white py-2.5 rounded-lg font-medium transition-colors"
          >
            Submit Answer
          </button>
        ) : (
          <button
            onClick={next}
            className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 rounded-lg font-medium transition-colors"
          >
            {current + 1 >= questions.length ? 'See Results →' : 'Next Question →'}
          </button>
        )}
      </div>
    </div>
  );
}

// ── QUESTION RENDERERS ───────────────────────────────
interface QCardProps {
  q: TestItem;
  answer: Answer;
  submitted: boolean;
  onAnswer: (v: Answer) => void;
}

function QuestionCard({ q, answer, submitted, onAnswer }: QCardProps) {
  const correct = submitted ? isCorrect(q, answer) : null;

  return (
    <div className={`bg-zinc-900 border rounded-xl p-6 ${
      submitted
        ? correct ? 'border-emerald-500/50' : 'border-red-500/50'
        : 'border-zinc-800'
    }`}>
      {/* Type badge */}
      <div className="flex items-center justify-between mb-4">
        <span className={`text-xs px-2 py-0.5 rounded font-medium ${
          !q.type || q.type === 'multiple_choice' ? 'bg-blue-500/20 text-blue-400' :
          q.type === 'fill_blank' ? 'bg-purple-500/20 text-purple-400' :
          q.type === 'code_predict' ? 'bg-yellow-500/20 text-yellow-400' :
          'bg-red-500/20 text-red-400'
        }`}>
          {!q.type || q.type === 'multiple_choice' ? 'Multiple Choice' :
           q.type === 'fill_blank' ? 'Fill in the Blank' :
           q.type === 'code_predict' ? 'Predict the Output' :
           'Debug the Code'}
        </span>
        {submitted && (
          <span className={`text-sm font-semibold ${correct ? 'text-emerald-400' : 'text-red-400'}`}>
            {correct ? '✓ Correct' : '✗ Incorrect'}
          </span>
        )}
      </div>

      {(!q.type || q.type === 'multiple_choice') && (
        <MCQuestion q={q as MultipleChoiceQuestion} answer={answer} submitted={submitted} onAnswer={onAnswer} />
      )}
      {q.type === 'fill_blank' && (
        <FillBlankQ q={q as FillBlankQuestion} answer={answer} submitted={submitted} onAnswer={onAnswer} />
      )}
      {q.type === 'code_predict' && (
        <CodePredictQ q={q as CodePredictQuestion} answer={answer} submitted={submitted} onAnswer={onAnswer} />
      )}
      {q.type === 'debug' && (
        <DebugQ q={q as DebugQuestion} answer={answer} submitted={submitted} onAnswer={onAnswer} />
      )}

      {/* Explanation */}
      {submitted && (
        <div className="mt-4 bg-zinc-800 rounded-lg p-3 text-sm text-zinc-300">
          <span className="text-white font-medium">Explanation: </span>
          {q.explanation}
        </div>
      )}
    </div>
  );
}

function MCQuestion({ q, answer, submitted, onAnswer }: { q: MultipleChoiceQuestion; answer: Answer; submitted: boolean; onAnswer: (v: Answer) => void }) {
  return (
    <>
      <p className="text-white font-medium mb-4 leading-relaxed">{q.question}</p>
      <div className="space-y-2">
        {q.options.map((opt, oi) => {
          let cls = 'border-zinc-700 text-zinc-300 hover:border-zinc-500';
          if (submitted) {
            if (oi === q.correct) cls = 'border-emerald-500 bg-emerald-500/10 text-emerald-300';
            else if (oi === answer) cls = 'border-red-500 bg-red-500/10 text-red-300';
            else cls = 'border-zinc-800 text-zinc-600';
          } else if (answer === oi) cls = 'border-cyan-500 bg-cyan-500/10 text-cyan-300';
          return (
            <button key={oi} onClick={() => onAnswer(oi)}
              className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-colors ${cls}`}>
              {opt}
            </button>
          );
        })}
      </div>
    </>
  );
}

function FillBlankQ({ q, answer, submitted, onAnswer }: { q: FillBlankQuestion; answer: Answer; submitted: boolean; onAnswer: (v: Answer) => void }) {
  const blanksAnswer = (Array.isArray(answer) ? answer : []) as string[];
  const parts = q.question.split('[BLANK]');
  return (
    <>
      <p className="text-zinc-400 text-sm mb-3">Fill in the blanks:</p>
      <div className="flex flex-wrap items-center gap-1 text-zinc-300 text-sm">
        {parts.map((part, pi) => (
          <span key={pi} className="flex items-center gap-1 flex-wrap">
            <span>{part}</span>
            {pi < parts.length - 1 && (
              <input
                type="text"
                value={blanksAnswer[pi] ?? ''}
                disabled={submitted}
                onChange={e => {
                  const next = [...blanksAnswer];
                  next[pi] = e.target.value;
                  onAnswer(next);
                }}
                className={`inline-block w-28 px-2 py-0.5 rounded border text-sm font-mono text-center
                  ${submitted
                    ? (blanksAnswer[pi] ?? '').trim().toLowerCase() === (q.blanks[pi] ?? '').trim().toLowerCase()
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300'
                      : 'border-red-500 bg-red-500/10 text-red-300'
                    : 'border-zinc-600 bg-zinc-800 text-white focus:border-cyan-500 outline-none'
                  }`}
              />
            )}
          </span>
        ))}
      </div>
      {submitted && (
        <p className="mt-3 text-sm text-zinc-400">
          <span className="text-white font-medium">Answers: </span>{q.blanks.join(', ')}
        </p>
      )}
    </>
  );
}

function CodePredictQ({ q, answer, submitted, onAnswer }: { q: CodePredictQuestion; answer: Answer; submitted: boolean; onAnswer: (v: Answer) => void }) {
  const isRight = submitted && typeof answer === 'string' && answer.trim() === q.expected.trim();
  return (
    <>
      <p className="text-white font-medium mb-3">{q.question}</p>
      <pre className="bg-zinc-950 border border-zinc-700 rounded p-3 text-sm font-mono text-zinc-300 mb-3 overflow-x-auto whitespace-pre">
        {q.code}
      </pre>
      <label className="block text-zinc-400 text-xs mb-1">What is the output?</label>
      <textarea rows={2} value={typeof answer === 'string' ? answer : ''} disabled={submitted}
        onChange={e => onAnswer(e.target.value)}
        placeholder="Type the exact output..."
        className={`w-full px-3 py-2 rounded border text-sm font-mono resize-none
          ${submitted
            ? isRight ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300' : 'border-red-500 bg-red-500/10 text-red-300'
            : 'border-zinc-600 bg-zinc-800 text-white focus:border-cyan-500 outline-none'
          }`}
      />
      {submitted && (
        <p className="mt-2 text-sm text-zinc-400">
          <span className="text-white font-medium">Expected: </span>
          <code className="text-emerald-300">{q.expected}</code>
        </p>
      )}
    </>
  );
}

function DebugQ({ q, answer, submitted, onAnswer }: { q: DebugQuestion; answer: Answer; submitted: boolean; onAnswer: (v: Answer) => void }) {
  return (
    <>
      <p className="text-white font-medium mb-3">{q.question}</p>
      <pre className="bg-zinc-950 border border-red-500/20 rounded p-3 text-sm font-mono text-zinc-300 mb-4 overflow-x-auto whitespace-pre">
        {q.code}
      </pre>
      <div className="space-y-2">
        {q.options.map((opt, oi) => {
          let cls = 'border-zinc-700 text-zinc-300 hover:border-zinc-500';
          if (submitted) {
            if (oi === q.correct) cls = 'border-emerald-500 bg-emerald-500/10 text-emerald-300';
            else if (oi === answer) cls = 'border-red-500 bg-red-500/10 text-red-300';
            else cls = 'border-zinc-800 text-zinc-600';
          } else if (answer === oi) cls = 'border-cyan-500 bg-cyan-500/10 text-cyan-300';
          return (
            <button key={oi} onClick={() => onAnswer(oi)}
              className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-colors ${cls}`}>
              {opt}
            </button>
          );
        })}
      </div>
    </>
  );
}
