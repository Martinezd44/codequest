/**
 * Content verification script (dev tool, not shipped).
 * Runs every exercise solution and every challenge solution
 * against its own test cases using the SAME runner the app uses.
 * Usage: npx tsx verify-content.ts
 */
import { readdirSync } from 'fs';
import { join } from 'path';
import { runTestCases } from './lib/testRunner';
import { findStrayBackticks } from './lib/checkTemplateLiterals';

// NOTE: the topic/challenge data is imported DYNAMICALLY inside main(), after
// the backtick scan. A stray backtick makes those files unparseable, so a
// static import here would crash the process before the check that diagnoses
// it could ever run — which defeats the entire point of the check.

/**
 * Lesson prose lives in template literals, so a backtick used for inline code
 * silently terminates the string. That produces a parse error far from the
 * cause, so check it up front across every data file.
 */
function checkBackticks(): number {
  const dirs = ['lib/data', 'lib/data/topics'];
  let count = 0;
  for (const dir of dirs) {
    for (const name of readdirSync(dir)) {
      if (!name.endsWith('.ts')) continue;
      for (const issue of findStrayBackticks(join(dir, name))) {
        console.log(`BACKTICK ${issue.file}:${issue.line}  ${issue.text}`);
        count++;
      }
    }
  }
  return count;
}

async function main() {
  const backtickIssues = checkBackticks();
  if (backtickIssues > 0) {
    console.log(`\n${backtickIssues} stray backtick(s) inside template literals — these break the build.`);
    console.log('Fix these first; the data files cannot be parsed until they are resolved.\n');
    process.exit(1);
  }

  // Imported here, not at the top, so the scan above runs first (see note).
  const { topics } = await import('./lib/data/topics');
  const { challenges } = await import('./lib/data/challenges');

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

  console.log(`\n${pass} checks passed, ${fail} failed, ${backtickIssues} backtick issue(s)`);
  process.exit(fail > 0 || backtickIssues > 0 ? 1 : 0);
}

main();
