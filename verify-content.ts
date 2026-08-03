/**
 * Content verification script (dev tool, not shipped).
 * Runs every exercise solution and every challenge solution
 * against its own test cases using the SAME runner the app uses.
 * Usage: npx tsx verify-content.ts
 */
import { topics } from './lib/data/topics';
import { challenges } from './lib/data/challenges';
import { runTestCases } from './lib/testRunner';

async function main() {
  // atob polyfill for Node (used by the JWT-decoding exercise)
  if (typeof globalThis.atob === 'undefined') {
    globalThis.atob = (s: string) => Buffer.from(s, 'base64').toString('binary');
  }

  let pass = 0;
  let fail = 0;

  async function check(kind: string, id: string, code: string, testCases: { input: unknown[]; expected: unknown; label?: string }[], entryFn?: string) {
    const results = await runTestCases(code, testCases, entryFn);
    for (const r of results) {
      if (r.passed) {
        pass++;
      } else {
        fail++;
        console.log(`FAIL ${kind} ${id} [${r.label}]: expected ${r.expected}, got ${r.got}`);
      }
    }
  }

  for (const t of topics) {
    for (const l of t.lessons) {
      for (const ex of l.exercises) {
        if (ex.type === 'coding' && ex.solution && ex.testCases?.length) {
          await check('exercise', ex.id, ex.solution, ex.testCases, ex.entryFn);
        }
      }
    }
  }
  for (const c of challenges) {
    await check('challenge', c.id, c.solution, c.testCases);
  }

  console.log(`\n${pass} checks passed, ${fail} failed`);
  process.exit(fail > 0 ? 1 : 0);
}

main();
