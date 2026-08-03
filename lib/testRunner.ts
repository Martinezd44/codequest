import type { TestCase } from './types';

export interface RunResult {
  label: string;
  passed: boolean;
  expected: string;
  got: string;
}

/**
 * Find the name of the function the user defined.
 * Supports `function name(...)` as well as `const/let/var name = ...` (arrow functions).
 */
export function extractFuncName(code: string): string {
  const decl = code.match(/function\s+([A-Za-z_$][\w$]*)/);
  if (decl) return decl[1];
  const arrow = code.match(/(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=/);
  return arrow?.[1] ?? '';
}

/**
 * Deep-clone plain data so user code can't mutate a test case between runs,
 * while passing functions through untouched — including functions nested inside
 * arrays or objects, which JSON round-tripping would silently turn into null.
 */
function cloneArg(a: unknown): unknown {
  if (a === null || typeof a !== 'object') return a; // primitives, functions, undefined
  if (Array.isArray(a)) return a.map(cloneArg);
  if (a instanceof Date) return new Date(a.getTime());
  if (a instanceof Map) return new Map([...a].map(([k, v]) => [cloneArg(k), cloneArg(v)]));
  if (a instanceof Set) return new Set([...a].map(cloneArg));
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(a as Record<string, unknown>)) {
    out[k] = cloneArg(v);
  }
  return out;
}

/**
 * Structural equality that ignores object key order
 * (JSON.stringify comparison would mark `{a:1,b:2}` !== `{b:2,a:1}`).
 * Treats undefined and null as equal so `return;` matches an expected null.
 */
export function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if ((a === null || a === undefined) && (b === null || b === undefined)) return true;
  if (typeof a !== typeof b || a === null || b === null) return false;
  if (typeof a !== 'object') {
    // NaN === NaN for test purposes
    return typeof a === 'number' && Number.isNaN(a) && Number.isNaN(b as number);
  }
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((v, i) => deepEqual(v, b[i]));
  }
  const ka = Object.keys(a as object);
  const kb = Object.keys(b as object);
  if (ka.length !== kb.length) return false;
  return ka.every(k => deepEqual((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]));
}

function show(v: unknown): string {
  if (v === undefined) return 'undefined';
  if (typeof v === 'function') return '[function]';
  try {
    return JSON.stringify(v);
  } catch {
    return String(v);
  }
}

/**
 * Compile user code, extract its function, and run it against the test cases.
 * Awaits results so async solutions work. Never throws — errors become failing results.
 * `entryFn` names the function to test when the code defines several (e.g. class + driver).
 */
export async function runTestCases(userCode: string, testCases: TestCase[], entryFn?: string): Promise<RunResult[]> {
  const results: RunResult[] = [];
  try {
    const funcName = entryFn ?? extractFuncName(userCode);
    if (!funcName) throw new Error('Could not find a function. Define one with: function name(...) { ... }');
    const userFn = new Function(`${userCode}; return typeof ${funcName} === 'undefined' ? undefined : ${funcName};`)();
    if (typeof userFn !== 'function') throw new Error(`Could not find function "${funcName}"`);

    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      const label = tc.label ?? `Test ${i + 1}`;
      try {
        const args = tc.input.map(cloneArg);
        let got = await userFn(...args);
        // Closure exercises: the function returns a function — call it with thenCall args.
        if (tc.thenCall) {
          if (typeof got !== 'function') throw new Error('Expected your function to return a function');
          got = await got(...tc.thenCall.map(cloneArg));
        }
        results.push({ label, passed: deepEqual(got, tc.expected), expected: show(tc.expected), got: show(got) });
      } catch (e) {
        results.push({ label, passed: false, expected: show(tc.expected), got: `Error: ${(e as Error).message}` });
      }
    }
  } catch (e) {
    results.push({ label: 'Error', passed: false, expected: '', got: (e as Error).message });
  }
  return results;
}
