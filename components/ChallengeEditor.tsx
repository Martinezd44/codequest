'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import type { Challenge, TestCase } from '@/lib/types';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

interface ChallengeEditorProps {
  challenge: Challenge;
  onSolve?: () => void;
  isSolved?: boolean;
}

interface TestResult {
  label: string;
  passed: boolean;
  expected: string;
  got: string;
}

function runUserCode(code: string, testCases: TestCase[]): TestResult[] {
  const results: TestResult[] = [];
  try {
    // eslint-disable-next-line no-new-func
    const fn = new Function(`
      ${code}
      return { twoSum, isPalindrome, fizzBuzz, reverseString, maxSubArray, isValid, maxProfit, climbStairs, hasCycle, numIslands, mergeTwoLists, coinChange, search, longestCommonPrefix, productExceptSelf };
    `);
    const exports = fn();
    const funcName = extractFunctionName(code);
    const userFn = exports[funcName];

    if (!userFn) throw new Error(`Could not find function: ${funcName}`);

    testCases.forEach((tc, i) => {
      try {
        const args = tc.input.map(a => JSON.parse(JSON.stringify(a))); // deep clone
        const got = userFn(...args);
        const passed = JSON.stringify(got) === JSON.stringify(tc.expected);
        results.push({
          label: tc.label ?? `Test ${i + 1}`,
          passed,
          expected: JSON.stringify(tc.expected),
          got: JSON.stringify(got),
        });
      } catch (e) {
        results.push({
          label: tc.label ?? `Test ${i + 1}`,
          passed: false,
          expected: JSON.stringify(tc.expected),
          got: `Error: ${(e as Error).message}`,
        });
      }
    });
  } catch (e) {
    results.push({
      label: 'Compile Error',
      passed: false,
      expected: '',
      got: `${(e as Error).message}`,
    });
  }
  return results;
}

function extractFunctionName(code: string): string {
  const match = code.match(/function\s+(\w+)/);
  return match?.[1] ?? '';
}

export default function ChallengeEditor({ challenge, onSolve, isSolved }: ChallengeEditorProps) {
  const [code, setCode] = useState(challenge.starterCode);
  const [results, setResults] = useState<TestResult[] | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'approach'>('description');

  const allPassed = results?.every(r => r.passed) ?? false;

  const runTests = () => {
    if (challenge.testCases.length === 0) {
      setResults([{ label: 'No automated tests', passed: true, expected: '', got: 'Check your logic manually.' }]);
      return;
    }
    const res = runUserCode(code, challenge.testCases);
    setResults(res);
    if (res.every(r => r.passed) && onSolve && !isSolved) {
      onSolve();
    }
  };

  const difficultyColors: Record<string, string> = {
    Easy: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    Medium: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
    Hard: 'text-red-400 bg-red-400/10 border-red-400/20',
  };

  return (
    <div className="flex h-full gap-0">
      {/* Left panel — problem */}
      <div className="w-1/2 overflow-y-auto border-r border-zinc-800 p-6">
        <div className="flex items-center gap-3 mb-4">
          <h1 className="text-xl font-bold text-white">{challenge.title}</h1>
          {isSolved && <span className="text-emerald-400 text-sm">✓ Solved</span>}
        </div>
        <div className="flex items-center gap-2 mb-6">
          <span className={`text-xs px-2 py-0.5 rounded border font-medium ${difficultyColors[challenge.difficulty]}`}>
            {challenge.difficulty}
          </span>
          {challenge.categories.map(c => (
            <span key={c} className="text-xs px-2 py-0.5 rounded border border-zinc-700 text-zinc-400">
              {c}
            </span>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-4 border-b border-zinc-800">
          {(['description', 'approach'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-2 text-sm font-medium capitalize transition-colors ${
                activeTab === tab
                  ? 'text-cyan-400 border-b-2 border-cyan-400'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'description' && (
          <div>
            <p className="text-zinc-300 text-sm leading-relaxed mb-6 whitespace-pre-line">
              {challenge.description}
            </p>

            <div className="space-y-3 mb-6">
              <h3 className="text-white font-semibold text-sm">Examples</h3>
              {challenge.examples.map((ex, i) => (
                <div key={i} className="bg-zinc-800/50 rounded-lg p-3 text-sm font-mono">
                  <div className="text-zinc-400">Input: <span className="text-zinc-200">{ex.input}</span></div>
                  <div className="text-zinc-400">Output: <span className="text-zinc-200">{ex.output}</span></div>
                  {ex.explanation && (
                    <div className="text-zinc-500 mt-1 font-sans">→ {ex.explanation}</div>
                  )}
                </div>
              ))}
            </div>

            <div className="mb-6">
              <h3 className="text-white font-semibold text-sm mb-2">Constraints</h3>
              <ul className="space-y-1">
                {challenge.constraints.map((c, i) => (
                  <li key={i} className="text-zinc-400 text-sm font-mono">• {c}</li>
                ))}
              </ul>
            </div>

            {/* Hints */}
            <div>
              <button
                onClick={() => setShowHints(!showHints)}
                className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                {showHints ? 'Hide' : 'Show'} Hints ({challenge.hints.length})
              </button>
              {showHints && (
                <ul className="mt-3 space-y-2">
                  {challenge.hints.map((h, i) => (
                    <li key={i} className="text-sm text-zinc-300 bg-zinc-800/50 rounded p-2">
                      <span className="text-cyan-400">Hint {i + 1}:</span> {h}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {activeTab === 'approach' && (
          <div className="text-sm text-zinc-300 leading-relaxed">
            <p>{challenge.approach}</p>
            <div className="mt-6">
              <button
                onClick={() => setShowSolution(!showSolution)}
                className="text-yellow-400 hover:text-yellow-300 text-sm transition-colors"
              >
                {showSolution ? 'Hide' : 'Show'} Solution
              </button>
              {showSolution && (
                <pre className="mt-3 bg-zinc-900 p-4 rounded-lg text-zinc-200 font-mono text-xs overflow-x-auto">
                  {challenge.solution}
                </pre>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Right panel — editor */}
      <div className="w-1/2 flex flex-col">
        <div className="flex-1 min-h-0">
          <MonacoEditor
            height="100%"
            defaultLanguage="javascript"
            theme="vs-dark"
            value={code}
            onChange={v => setCode(v ?? '')}
            options={{
              fontSize: 13,
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              lineNumbers: 'on',
              padding: { top: 12 },
            }}
          />
        </div>

        {/* Test results */}
        <div className="border-t border-zinc-800 bg-zinc-900">
          <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800">
            <span className="text-sm text-zinc-400 font-medium">Test Results</span>
            <button
              onClick={runTests}
              className="bg-cyan-600 hover:bg-cyan-500 text-white text-sm px-4 py-1.5 rounded-lg font-medium transition-colors"
            >
              Run Tests
            </button>
          </div>
          <div className="p-3 max-h-48 overflow-y-auto">
            {results === null ? (
              <p className="text-zinc-500 text-sm">Click "Run Tests" to check your solution.</p>
            ) : (
              <div className="space-y-2">
                {allPassed && (
                  <div className="text-emerald-400 font-medium text-sm mb-2">
                    All tests passed! 🎉
                  </div>
                )}
                {results.map((r, i) => (
                  <div key={i} className={`rounded p-2 text-xs font-mono ${r.passed ? 'bg-emerald-500/10' : 'bg-red-500/10'}`}>
                    <span className={r.passed ? 'text-emerald-400' : 'text-red-400'}>
                      {r.passed ? '✓' : '✗'} {r.label}
                    </span>
                    {!r.passed && (
                      <div className="mt-1 text-zinc-400">
                        <div>Expected: {r.expected}</div>
                        <div>Got: {r.got}</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
