'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import type { LessonExercise, TestCase } from '@/lib/types';
import { markExerciseSolved, getProgress } from '@/lib/progress';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

interface ExerciseResult {
  label: string;
  passed: boolean;
  expected: string;
  got: string;
}

function extractFuncName(code: string): string {
  const m = code.match(/function\s+(\w+)/);
  return m?.[1] ?? '';
}

function runExercise(userCode: string, testCases: TestCase[]): ExerciseResult[] {
  const funcName = extractFuncName(userCode);
  const results: ExerciseResult[] = [];
  try {
    // eslint-disable-next-line no-new-func
    const userFn = new Function(`${userCode}; return ${funcName};`)();
    if (typeof userFn !== 'function') throw new Error(`Could not find function "${funcName}"`);
    testCases.forEach((tc, i) => {
      try {
        const args = JSON.parse(JSON.stringify(tc.input));
        const got = userFn(...args);
        const passed = JSON.stringify(got) === JSON.stringify(tc.expected);
        results.push({ label: tc.label ?? `Test ${i + 1}`, passed, expected: JSON.stringify(tc.expected), got: JSON.stringify(got) });
      } catch (e) {
        results.push({ label: tc.label ?? `Test ${i + 1}`, passed: false, expected: JSON.stringify(tc.expected), got: `Error: ${(e as Error).message}` });
      }
    });
  } catch (e) {
    results.push({ label: 'Error', passed: false, expected: '', got: (e as Error).message });
  }
  return results;
}

interface Props {
  exercise: LessonExercise;
  index: number;
}

export default function ExercisePanel({ exercise, index }: Props) {
  const [code, setCode] = useState(exercise.starterCode ?? '');
  const [results, setResults] = useState<ExerciseResult[] | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [solved, setSolved] = useState(() => getProgress().solvedExercises.includes(exercise.id));
  const [expanded, setExpanded] = useState(index === 0);

  const allPassed = (results?.length ?? 0) > 0 && results!.every(r => r.passed);

  const run = () => {
    if (!exercise.testCases?.length) return;
    const res = runExercise(code, exercise.testCases);
    setResults(res);
    if (res.every(r => r.passed) && !solved) {
      markExerciseSolved(exercise.id);
      setSolved(true);
    }
  };

  if (exercise.type === 'project') {
    return (
      <div className="border border-zinc-700 rounded-xl overflow-hidden">
        <button
          onClick={() => setExpanded(e => !e)}
          className="w-full flex items-center justify-between p-4 bg-zinc-800/50 hover:bg-zinc-800 transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <span className="text-orange-400 font-bold text-sm">Project {index + 1}</span>
            <span className="text-white font-medium">{exercise.title}</span>
          </div>
          <span className="text-zinc-400">{expanded ? '▲' : '▼'}</span>
        </button>
        {expanded && (
          <div className="p-5 bg-zinc-900/50">
            <p className="text-zinc-300 text-sm mb-4 leading-relaxed">{exercise.description}</p>
            {exercise.projectSteps && (
              <ol className="space-y-2">
                {exercise.projectSteps.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-zinc-300">
                    <span className="text-orange-400 font-bold flex-shrink-0">{i + 1}.</span>
                    {step}
                  </li>
                ))}
              </ol>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`border rounded-xl overflow-hidden transition-colors ${solved ? 'border-emerald-500/30' : 'border-zinc-700'}`}>
      {/* Header */}
      <button
        onClick={() => setExpanded(e => !e)}
        className="w-full flex items-center justify-between p-4 bg-zinc-800/50 hover:bg-zinc-800 transition-colors text-left"
      >
        <div className="flex items-center gap-3">
          <div className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold flex-shrink-0 ${
            solved ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-zinc-600 text-zinc-500'
          }`}>
            {solved ? '✓' : index + 1}
          </div>
          <span className="text-white font-medium">{exercise.title}</span>
          {solved && <span className="text-emerald-400 text-xs">Solved!</span>}
        </div>
        <span className="text-zinc-400">{expanded ? '▲' : '▼'}</span>
      </button>

      {expanded && (
        <div className="bg-zinc-900/30">
          {/* Description */}
          <div className="px-5 pt-4 pb-3">
            <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-line">{exercise.description}</p>
          </div>

          {/* Editor */}
          <div className="border-t border-zinc-800">
            <MonacoEditor
              height="200px"
              defaultLanguage="javascript"
              theme="vs-dark"
              value={code}
              onChange={v => setCode(v ?? '')}
              options={{
                fontSize: 13,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                lineNumbers: 'on',
                padding: { top: 8 },
                wordWrap: 'on',
              }}
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 px-4 py-3 border-t border-zinc-800 bg-zinc-900">
            <button
              onClick={run}
              className="bg-cyan-600 hover:bg-cyan-500 text-white text-sm px-4 py-1.5 rounded-lg font-medium transition-colors"
            >
              Run Tests
            </button>
            <button
              onClick={() => setShowHints(h => !h)}
              className="text-zinc-400 hover:text-zinc-200 text-sm transition-colors"
            >
              {showHints ? 'Hide' : 'Show'} Hints ({exercise.hints.length})
            </button>
            {exercise.solution && (
              <button
                onClick={() => setShowSolution(s => !s)}
                className="text-yellow-400 hover:text-yellow-300 text-sm transition-colors ml-auto"
              >
                {showSolution ? 'Hide' : 'See'} Solution
              </button>
            )}
          </div>

          {/* Hints */}
          {showHints && (
            <div className="px-4 pb-3 space-y-1.5">
              {exercise.hints.map((h, i) => (
                <div key={i} className="text-sm text-zinc-300 bg-zinc-800 rounded p-2.5">
                  <span className="text-cyan-400 font-medium">Hint {i + 1}: </span>{h}
                </div>
              ))}
            </div>
          )}

          {/* Solution */}
          {showSolution && exercise.solution && (
            <div className="px-4 pb-3">
              <pre className="bg-zinc-950 p-3 rounded-lg text-xs font-mono text-zinc-200 overflow-x-auto">
                {exercise.solution}
              </pre>
            </div>
          )}

          {/* Results */}
          {results && (
            <div className="px-4 pb-4 space-y-1.5">
              {allPassed && (
                <div className="text-emerald-400 font-medium text-sm mb-2 flex items-center gap-2">
                  <span>🎉</span> All tests passed! +30 XP
                </div>
              )}
              {results.map((r, i) => (
                <div key={i} className={`rounded-lg p-2.5 text-xs font-mono ${r.passed ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
                  <span className={r.passed ? 'text-emerald-400' : 'text-red-400'}>
                    {r.passed ? '✓' : '✗'} {r.label}
                  </span>
                  {!r.passed && (
                    <div className="mt-1 text-zinc-400 space-y-0.5">
                      <div>Expected: <span className="text-zinc-200">{r.expected}</span></div>
                      <div>Got: <span className="text-zinc-200">{r.got}</span></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
