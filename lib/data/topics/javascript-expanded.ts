import type { Lesson } from '../../types';

/**
 * Additional JavaScript Deep Dive lessons, spread into javascriptTopic in
 * webdev-expanded.ts. Existing lessons cover closures/scope, the event loop,
 * prototypes/this/classes, and modern ES6+ syntax.
 */
export const javascriptExtraLessons: Lesson[] = [
  // ── 1. ADVANCED ASYNC ──────────────────────────────────────────────────────
  {
    id: 'js-async-patterns',
    title: 'Advanced Async — Cancellation, Concurrency & Retries',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Knowing what a Promise is gets you started. Controlling how many run at once, cancelling work nobody is waiting for any more, and retrying safely without hammering a struggling server is what separates code that works on your laptop from code that survives production traffic.',
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'The four combinators, and when each is right',
        content: `// Promise.all — everything must succeed
const [user, orders] = await Promise.all([fetchUser(id), fetchOrders(id)]);
// Rejects immediately if ANY rejects. The others keep running (nothing
// cancels them), you just never see their results.

// Promise.allSettled — you want every outcome, failures included
const results = await Promise.allSettled(userIds.map(fetchUser));
const ok = results.filter(r => r.status === 'fulfilled').map(r => r.value);
const failed = results.filter(r => r.status === 'rejected');
// Use when a partial result is still useful — a dashboard where one
// broken widget should not blank the page.

// Promise.race — first to SETTLE wins, success or failure
await Promise.race([fetchData(), timeout(5000)]);
// The classic timeout wrapper. Note a fast REJECTION also wins.

// Promise.any — first to SUCCEED wins; rejects only if all fail
await Promise.any([fetchFromMirrorA(), fetchFromMirrorB()]);
// Racing redundant sources where one failing is acceptable.

// ⚠ SEQUENTIAL WHEN YOU MEANT PARALLEL — a very common performance bug
for (const id of ids) {
  results.push(await fetchUser(id));   // ✗ 100 ids x 200ms = 20 seconds
}
const results2 = await Promise.all(ids.map(fetchUser));  // ✓ ~200ms

// ...but only when the calls are INDEPENDENT. If each depends on the
// previous result, sequential is correct and Promise.all is wrong.`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Cancellation and concurrency limits',
        content: `// ── CANCELLATION with AbortController ───────────────────────────
const controller = new AbortController();
const promise = fetch(url, { signal: controller.signal });
controller.abort();          // the fetch rejects with an AbortError

// Timeout built from it, so the request is actually torn down rather
// than left running in the background as Promise.race would leave it:
function fetchWithTimeout(url, ms) {
  const c = new AbortController();
  const timer = setTimeout(() => c.abort(), ms);
  return fetch(url, { signal: c.signal })
    .finally(() => clearTimeout(timer));   // always clear, or you leak timers
}

// Distinguish a cancellation from a real failure:
try {
  await fetchWithTimeout(url, 3000);
} catch (err) {
  if (err.name === 'AbortError') return;   // expected, not an error to report
  throw err;
}

// ── CONCURRENCY LIMIT ───────────────────────────────────────────
// Promise.all over 10,000 URLs opens 10,000 sockets at once and will
// either exhaust file descriptors or get you rate limited.
async function mapWithLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;

  async function worker() {
    while (next < items.length) {
      const i = next++;               // claim an index atomically enough
      results[i] = await fn(items[i], i);
    }
  }
  // Start "limit" workers that share the queue.
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, worker)
  );
  return results;
}
await mapWithLimit(urls, 5, fetchJson);   // never more than 5 in flight`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Retries, and the mistakes that make outages worse',
        content: `async function retry(fn, { attempts = 3, baseMs = 200 } = {}) {
  let lastError;
  for (let n = 1; n <= attempts; n++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (!isRetryable(err) || n === attempts) throw err;

      // Exponential backoff WITH JITTER. Without the random component
      // every client retries in lockstep and re-floods the recovering
      // server in synchronised waves.
      const nominal = baseMs * 2 ** (n - 1);
      const delay = nominal * (0.5 + Math.random());
      await new Promise(r => setTimeout(r, delay));
    }
  }
  throw lastError;
}

function isRetryable(err) {
  // Retry transient failures only. A 400 or 403 will fail identically
  // every time — retrying it just wastes time and adds load.
  if (err.name === 'AbortError') return false;
  const status = err.status;
  return status === undefined || status === 429 || status >= 500;
}

// ⚠ ONLY RETRY IDEMPOTENT OPERATIONS. A timed-out POST may have
//   succeeded on the server; retrying charges the customer twice.
//   Send an Idempotency-Key so the server can deduplicate.

// ── PROMISE PITFALLS ────────────────────────────────────────────
// forEach does NOT await — this logs "done" before anything finishes
items.forEach(async item => { await save(item); });   // ✗
for (const item of items) await save(item);            // ✓ sequential
await Promise.all(items.map(save));                    // ✓ parallel

// An async function ALWAYS returns a promise; returning inside .then
// without a return produces undefined downstream.

// Unhandled rejections crash modern Node. Attach a handler, or await.`,
      },
      {
        type: 'warning',
        title: 'Promise.race does not cancel the losers',
        content: 'Racing a fetch against a timeout gives you a fast rejection, but the original request keeps running, holding a socket and eventually resolving into nothing. Use AbortController so the work is genuinely torn down — otherwise a slow dependency silently accumulates in-flight requests until you exhaust connections.',
      },
      {
        type: 'tip',
        title: 'The await-in-a-loop check',
        content: 'Whenever you see `await` inside a loop, ask whether iteration N actually depends on iteration N-1. If it does not, that loop is serialising independent work and is often the single largest latency win available — swap it for Promise.all, or mapWithLimit if the count is large.',
      },
      {
        type: 'keypoints',
        items: [
          'all fails fast, allSettled reports every outcome, race takes the first settled, any takes the first success.',
          'await in a loop serialises independent work — a common and costly performance bug.',
          'AbortController genuinely cancels; Promise.race only stops you waiting.',
          'Always clear the timer in a finally block or you leak timeouts.',
          'Limit concurrency for large batches instead of opening thousands of connections.',
          'Retry only transient failures, with exponential backoff and jitter.',
          'Only retry idempotent operations, or use an idempotency key.',
        ],
      },
    ],
    exercises: [
      {
        id: 'js-async-ex1',
        title: 'Limit Concurrency',
        description: 'Implement a concurrency-limited map. mapWithLimit(items, limit, fn) applies the async fn to every item, keeping at most `limit` calls in flight, and resolves to the results IN INPUT ORDER. fn receives (item, index). Return [] for an empty input, and treat a limit below 1 as 1.',
        type: 'coding',
        starterCode: `async function mapWithLimit(items, limit, fn) {
  // Start up to "limit" workers that pull from a shared index,
  // writing each result into its original position.
}`,
        solution: `async function mapWithLimit(items, limit, fn) {
  if (items.length === 0) return [];
  const max = Math.max(1, Math.min(limit, items.length));
  const results = new Array(items.length);
  let next = 0;

  async function worker() {
    while (next < items.length) {
      const i = next++;
      results[i] = await fn(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: max }, () => worker()));
  return results;
}`,
        testCases: [
          {
            input: [[1, 2, 3], 2, (n: number) => n * 2],
            expected: [2, 4, 6],
            label: 'Results stay in input order',
          },
          {
            input: [['a', 'b'], 1, (s: string, i: number) => s + i],
            expected: ['a0', 'b1'],
            label: 'Index is passed through',
          },
          { input: [[], 5, (n: number) => n], expected: [], label: 'Empty input' },
          {
            input: [[5], 0, (n: number) => n + 1],
            expected: [6],
            label: 'Limit below 1 is treated as 1',
          },
        ],
        hints: [
          'Write into results[i], never push — pushing loses the ordering.',
          'Each worker loops until the shared index runs out.',
          'Promise.all over the workers waits for the whole batch.',
        ],
      },
      {
        id: 'js-async-ex2',
        title: 'Decide What Is Worth Retrying',
        description: 'Retrying the wrong thing wastes time and adds load. shouldRetry(error, attempt, maxAttempts) returns true only when a retry makes sense: never once attempt >= maxAttempts; never for an error whose name is "AbortError"; retry when error.status is 429 or >= 500; retry when error.status is undefined (a network-level failure); otherwise false.',
        type: 'coding',
        starterCode: `function shouldRetry(error, attempt, maxAttempts) {
  // out of attempts -> false; AbortError -> false;
  // 429 or 5xx -> true; no status -> true; else false
}`,
        solution: `function shouldRetry(error, attempt, maxAttempts) {
  if (attempt >= maxAttempts) return false;
  if (error.name === 'AbortError') return false;
  if (error.status === undefined) return true;
  return error.status === 429 || error.status >= 500;
}`,
        testCases: [
          { input: [{ status: 503 }, 1, 3], expected: true, label: 'Server error is transient' },
          { input: [{ status: 429 }, 1, 3], expected: true, label: 'Rate limited — back off and retry' },
          { input: [{ status: 400 }, 1, 3], expected: false, label: 'Bad request fails identically every time' },
          { input: [{ status: 503 }, 3, 3], expected: false, label: 'Attempts exhausted' },
          { input: [{ name: 'AbortError' }, 1, 3], expected: false, label: 'Cancellation is not a failure' },
          { input: [{}, 1, 3], expected: true, label: 'Network failure has no status' },
        ],
        hints: [
          'Check the terminating conditions before the status logic.',
          'AbortError must be checked before the undefined-status rule.',
          'A 4xx other than 429 is a client mistake — retrying cannot help.',
        ],
      },
    ],
    quiz: [
      {
        question: 'You wrap a fetch in Promise.race with a 5-second timeout. The timeout fires. What happens to the request?',
        options: [
          'It is cancelled automatically',
          'It keeps running — race only decides which promise you wait on. Use AbortController to actually tear it down',
          'It is queued for retry',
          'It throws an unhandled rejection',
        ],
        correct: 1,
        explanation: 'Promises have no built-in cancellation. race resolves as soon as one settles, but the losing promise continues to completion, holding its socket and any memory it referenced. Under load those accumulate. AbortController signals the underlying operation to stop.',
      },
      {
        question: 'Which combinator should you use to fetch 50 user profiles where some may fail but you still want the rest?',
        options: ['Promise.all', 'Promise.allSettled', 'Promise.race', 'Promise.any'],
        correct: 1,
        explanation: 'Promise.all rejects on the first failure, discarding results you already have. allSettled always resolves with an array of {status, value|reason}, so you can render the 47 that worked and report the 3 that did not.',
      },
      {
        type: 'code_predict',
        question: 'What order do these log?',
        code: `const items = [1, 2];
items.forEach(async (n) => {
  await Promise.resolve();
  console.log('item', n);
});
console.log('done');`,
        expected: 'done item 1 item 2',
        explanation: 'forEach ignores the returned promises, so it starts both async callbacks and returns immediately — "done" logs synchronously. The awaited continuations then run as microtasks, in order. This is why forEach with an async callback almost never does what people intend.',
      },
      {
        type: 'fill_blank',
        question: 'Retry delays need [BLANK] added to the backoff so clients do not all retry in lockstep. Only retry [BLANK] operations, or a timed-out request that actually succeeded gets applied twice.',
        blanks: ['jitter', 'idempotent'],
        explanation: 'Pure exponential backoff keeps every failed client synchronised, so the recovering server is hit by coordinated waves. Randomising the delay spreads them out. A POST that timed out may have committed server-side, so retrying without an idempotency key can duplicate a charge or an order.',
      },
    ],
  },

  // ── 2. ERROR HANDLING ──────────────────────────────────────────────────────
  {
    id: 'js-error-handling',
    title: 'Error Handling & Defensive JavaScript',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'JavaScript lets you throw anything, swallow anything, and carry on with corrupted state. Deciding deliberately what to catch, what to let propagate, and what information to preserve is the difference between an error you can diagnose from a log line and one that costs an afternoon.',
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Custom errors and preserving the cause',
        content: `// ✗ throwing a string loses the stack trace entirely
throw 'Something went wrong';

// ✓ subclass Error so instanceof works and the stack is preserved
class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = 'ValidationError';   // shows up in logs and stack traces
    this.field = field;              // structured data for the caller
  }
}

class NotFoundError extends Error {
  constructor(resource, id) {
    super(\`\${resource} \${id} not found\`);
    this.name = 'NotFoundError';
    this.status = 404;               // maps cleanly to an HTTP response
  }
}

// Callers branch on TYPE, not on message text (messages get reworded):
try {
  await createUser(input);
} catch (err) {
  if (err instanceof ValidationError) return res.status(422).json({ field: err.field });
  if (err instanceof NotFoundError) return res.status(404).end();
  throw err;                          // anything unrecognised keeps propagating
}

// ── PRESERVE THE ORIGINAL with the cause option ─────────────────
try {
  await db.query(sql);
} catch (err) {
  // ✗ throw new Error('Could not load user');   the real cause is gone
  throw new Error('Could not load user', { cause: err });   // ✓
}
// err.cause holds the original, so the stack chain survives. Without it
// you get "Could not load user" and no idea which query, host, or
// timeout actually failed.`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'What to catch, and what not to',
        content: `// ✗ THE EMPTY CATCH — the most damaging pattern in the language
try {
  updateInventory(order);
} catch (e) {}          // the failure is now invisible forever

// ✗ CATCHING TOO BROADLY hides bugs you did not anticipate
try {
  const data = JSON.parse(input);
  processOrder(data);            // a TypeError in here is silently
} catch {                        // treated as "bad JSON"
  return { error: 'Invalid JSON' };
}
// ✓ narrow the try to the operation that can actually fail
let data;
try {
  data = JSON.parse(input);
} catch {
  return { error: 'Invalid JSON' };
}
processOrder(data);              // genuine bugs here propagate as bugs

// ── CATCH ONLY WHERE YOU CAN ACT ────────────────────────────────
// Catch when you can: retry, fall back, add context, or convert to a
// user-facing response. Otherwise let it propagate to a boundary that
// can — a request handler, a job runner, a React error boundary.
// A catch that just re-logs and rethrows produces duplicate noise.

// ── ASYNC ERRORS ────────────────────────────────────────────────
// try/catch does NOT catch this — the callback runs later, on its own stack
try {
  setTimeout(() => { throw new Error('boom'); }, 0);   // ✗ uncaught
} catch { }

// A rejected promise you never await is an unhandled rejection, which
// terminates modern Node:
someAsyncCall();                    // ✗ fire and forget
someAsyncCall().catch(logError);    // ✓ explicit about ignoring it

// ── FAIL FAST ON PROGRAMMER ERROR ───────────────────────────────
// Distinguish OPERATIONAL errors (a network blip, invalid user input —
// expected, handle them) from PROGRAMMER errors (undefined is not a
// function — a bug). Do not "handle" bugs; let them crash loudly where
// a supervisor restarts cleanly and the stack trace survives.

function assert(condition, message) {
  if (!condition) throw new Error(\`Assertion failed: \${message}\`);
}`,
      },
      {
        type: 'warning',
        title: 'An empty catch block is worse than no error handling',
        content: 'Without the try, the failure surfaces with a stack trace. With an empty catch, execution continues on corrupted state and the eventual symptom appears somewhere unrelated, minutes or hours later. If you genuinely want to ignore an error, log it at debug level and write a comment explaining why — silence should always be a deliberate, documented choice.',
      },
      {
        type: 'tip',
        title: 'Error messages should say what to do next',
        content: '"Invalid input" tells nobody anything. "expiryDate must be in the future; received 2019-04-02" identifies the field, the rule, and the offending value. The person reading it is usually you at 2am, and the cost of writing the good version is one extra line.',
      },
      {
        type: 'keypoints',
        items: [
          'Throw Error subclasses, never strings — you lose the stack otherwise.',
          'Branch on error type or a stable code, never on message text.',
          'Use the cause option to preserve the original error when wrapping.',
          'Keep the try block narrow so unrelated bugs are not swallowed.',
          'Catch only where you can retry, fall back, add context, or respond.',
          'try/catch does not catch errors thrown from later callbacks, and unhandled rejections crash Node.',
          'Handle operational errors; let programmer errors crash loudly.',
        ],
      },
    ],
    exercises: [
      {
        id: 'js-error-ex1',
        title: 'Map Errors to HTTP Responses',
        description: 'Convert internal errors into safe API responses. toResponse(error) returns { status, body }. Rules in order: error.name "ValidationError" gives 422 with body { error: "validation_failed", field: error.field }; "NotFoundError" gives 404 with { error: "not_found" }; "AbortError" gives 499 with { error: "client_closed" }; a numeric error.status between 400 and 499 gives that status with { error: "client_error" }; anything else gives 500 with { error: "internal_error" } — never the original message.',
        type: 'coding',
        starterCode: `function toResponse(error) {
  // ValidationError -> NotFoundError -> AbortError -> 4xx status -> 500
}`,
        solution: `function toResponse(error) {
  if (error.name === 'ValidationError') {
    return { status: 422, body: { error: 'validation_failed', field: error.field } };
  }
  if (error.name === 'NotFoundError') {
    return { status: 404, body: { error: 'not_found' } };
  }
  if (error.name === 'AbortError') {
    return { status: 499, body: { error: 'client_closed' } };
  }
  if (typeof error.status === 'number' && error.status >= 400 && error.status <= 499) {
    return { status: error.status, body: { error: 'client_error' } };
  }
  return { status: 500, body: { error: 'internal_error' } };
}`,
        testCases: [
          {
            input: [{ name: 'ValidationError', field: 'email' }],
            expected: { status: 422, body: { error: 'validation_failed', field: 'email' } },
            label: 'Validation failure names the field',
          },
          {
            input: [{ name: 'NotFoundError' }],
            expected: { status: 404, body: { error: 'not_found' } },
            label: 'Missing resource',
          },
          {
            input: [{ name: 'Error', status: 403 }],
            expected: { status: 403, body: { error: 'client_error' } },
            label: 'Explicit 4xx passed through',
          },
          {
            input: [{ name: 'TypeError', message: 'x is not a function' }],
            expected: { status: 500, body: { error: 'internal_error' } },
            label: 'Internal message never leaks to the client',
          },
        ],
        hints: [
          'Check the named types before the generic status rule.',
          'Guard that status is actually a number before comparing.',
          'The 500 case deliberately discards the message — that is a security decision.',
        ],
      },
      {
        id: 'js-error-ex2',
        title: 'Walk the Error Cause Chain',
        description: 'The cause option preserves what actually failed. describeChain(error) walks error.cause repeatedly and returns an array of "<name>: <message>" strings from the outermost error inward. Stop after 10 links so a circular cause cannot loop forever. Return [] if error is null or undefined.',
        type: 'coding',
        starterCode: `function describeChain(error) {
  // follow .cause up to 10 links, collecting "name: message"
}`,
        solution: `function describeChain(error) {
  const out = [];
  let current = error;
  let depth = 0;
  while (current && depth < 10) {
    out.push(\`\${current.name}: \${current.message}\`);
    current = current.cause;
    depth++;
  }
  return out;
}`,
        testCases: [
          {
            input: [{
              name: 'Error',
              message: 'Could not load user',
              cause: { name: 'TimeoutError', message: 'db query timed out' },
            }],
            expected: ['Error: Could not load user', 'TimeoutError: db query timed out'],
            label: 'Wrapper plus the real cause',
          },
          {
            input: [{ name: 'Error', message: 'top' }],
            expected: ['Error: top'],
            label: 'No cause',
          },
          {
            input: [{
              name: 'A', message: '1',
              cause: { name: 'B', message: '2', cause: { name: 'C', message: '3' } },
            }],
            expected: ['A: 1', 'B: 2', 'C: 3'],
            label: 'Three levels deep',
          },
          { input: [null], expected: [], label: 'Nothing to describe' },
        ],
        hints: [
          'A while loop following .cause is enough.',
          'The depth cap protects against a cause that points back at itself.',
          'This chain is exactly what you want in a log line.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why should you throw an Error subclass rather than a string?',
        options: [
          'Strings are slower to allocate',
          'Error objects capture a stack trace and support instanceof; a thrown string has neither, so you lose the origin and cannot branch on type',
          'Strings cannot be caught',
          'It is only a style preference',
        ],
        correct: 1,
        explanation: 'The stack trace is generated when the Error is constructed. Throwing a string gives your catch block a bare value with no origin information, and forces callers to match on text — which breaks the moment someone rewords the message.',
      },
      {
        question: 'What is wrong with wrapping a large block in one try/catch?',
        options: [
          'It is slower at runtime',
          'It swallows unrelated bugs — a TypeError from your own code gets reported as the failure you were anticipating, hiding the real problem',
          'catch can only handle one error type',
          'Nothing, it is good defensive practice',
        ],
        correct: 1,
        explanation: 'A broad try turns every failure inside it into the single case you wrote the catch for. Keep the try around the operation that can genuinely fail — the JSON.parse, the fetch — so unanticipated bugs propagate as bugs with their real stack traces.',
      },
      {
        type: 'fill_blank',
        question: 'Pass { [BLANK]: originalError } when wrapping so the underlying failure is preserved. Errors from user input or the network are [BLANK] errors and should be handled; a TypeError in your own code is a bug and should crash.',
        blanks: ['cause', 'operational'],
        explanation: 'Without cause, wrapping replaces "connection refused to db-3:5432" with "Could not load user" and the diagnostic information is gone. The operational/programmer distinction tells you what deserves a handler and what deserves a loud failure plus a fix.',
      },
      {
        type: 'debug',
        question: 'This handler never catches the error and the process crashes. Why?',
        code: `try {
  setTimeout(() => {
    throw new Error('scheduled task failed');
  }, 1000);
} catch (err) {
  console.error('caught:', err.message);
}`,
        options: [
          'setTimeout needs to be awaited',
          'The callback runs a second later on a fresh stack, long after the try block has exited — try/catch only covers synchronous execution within it',
          'The delay is too long for try/catch',
          'Errors cannot be thrown inside setTimeout',
        ],
        correct: 1,
        explanation: 'try/catch is lexically scoped to synchronous execution. By the time the timer fires, the try block has completed and its catch is no longer on the stack. Put the try INSIDE the callback, or use a promise-based timer you can await.',
      },
    ],
  },

  // ── 3. TYPESCRIPT ──────────────────────────────────────────────────────────
  {
    id: 'js-typescript',
    title: 'TypeScript Essentials',
    duration: '55 min',
    sections: [
      {
        type: 'text',
        content: 'TypeScript is the default for serious JavaScript work, and most job listings now assume it. It catches a large class of bugs before you run anything, and — more valuably day to day — it documents intent in a way comments never manage, because the compiler enforces it.',
      },
      {
        type: 'code',
        language: 'typescript',
        title: 'The type system you use every day',
        content: `// Annotate what a function promises, not every local variable —
// inference handles most of it.
function greet(name: string, times: number = 1): string {
  return Array(times).fill(\`Hi \${name}\`).join(' ');
}

// OBJECT SHAPES
interface User {
  id: string;
  name: string;
  email?: string;            // optional
  readonly createdAt: Date;  // cannot be reassigned after construction
}

// UNIONS express "one of these", which is where TypeScript earns its keep
type Status = 'pending' | 'active' | 'cancelled';
let s: Status = 'active';
// s = 'activ';   ✗ caught at compile time — a whole class of typo bugs

// NARROWING: the compiler tracks what you have proven
function format(value: string | number): string {
  if (typeof value === 'string') return value.toUpperCase();  // string here
  return value.toFixed(2);                                    // number here
}

// DISCRIMINATED UNIONS — the single most useful pattern in TypeScript
type Result =
  | { ok: true; data: User }
  | { ok: false; error: string };

function handle(r: Result) {
  if (r.ok) return r.data.name;   // .data exists only on this branch
  return r.error;                 // .error only on the other
}
// Accessing r.data on the error branch is a compile error. This makes
// "I forgot to check whether it succeeded" impossible.

// GENERICS — preserve the caller's type instead of erasing it
function first<T>(items: T[]): T | undefined {
  return items[0];
}
const n = first([1, 2, 3]);       // number | undefined
const u = first<User>([]);        // User | undefined`,
      },
      {
        type: 'code',
        language: 'typescript',
        title: 'Utility types, and the escape hatches to avoid',
        content: `interface User { id: string; name: string; email: string; age: number }

Partial<User>            // every field optional — ideal for PATCH payloads
Required<User>           // every field mandatory
Pick<User, 'id' | 'name'>      // { id, name }
Omit<User, 'email'>            // everything except email
Record<string, number>         // { [key: string]: number }
Readonly<User>                 // nothing reassignable
ReturnType<typeof getUser>     // whatever getUser returns
Awaited<ReturnType<typeof f>>  // unwrap the Promise

// Derive types instead of duplicating them — one source of truth:
const ROLES = ['admin', 'editor', 'viewer'] as const;
type Role = typeof ROLES[number];        // 'admin' | 'editor' | 'viewer'
// Adding to the array updates the type automatically.

// ── THE ESCAPE HATCHES ──────────────────────────────────────────
// any      disables checking entirely and SPREADS — every expression
//          derived from an any is also any. One any can silently
//          disable type checking across a whole module.
// unknown  the safe alternative: you must narrow before using it.
function parse(json: string): unknown {
  return JSON.parse(json);          // genuinely unknown at compile time
}
const data = parse(input);
// data.name;                        ✗ must narrow first
if (typeof data === 'object' && data !== null && 'name' in data) { }

// as      a type ASSERTION, not a conversion. It tells the compiler to
//         stop checking; it does not verify anything at runtime.
const el = document.getElementById('x') as HTMLInputElement;   // hope
// If it is actually a div, this compiles and fails at runtime.

// ⚠ TYPES ARE ERASED AT RUNTIME. They do not validate API responses,
//   form input, or parsed JSON. Anything crossing a boundary needs a
//   runtime validator (zod, valibot) that also produces the type:
//     const UserSchema = z.object({ id: z.string(), age: z.number() });
//     type User = z.infer<typeof UserSchema>;   // one definition, both uses

// tsconfig: turn on "strict". Without strictNullChecks in particular,
// TypeScript misses the single most common JavaScript bug class.`,
      },
      {
        type: 'warning',
        title: 'TypeScript validates nothing at runtime',
        content: 'Declaring `const user: User = await res.json()` asserts a shape the compiler cannot check — the API may return anything, and the mismatch surfaces later as an unrelated crash. Every trust boundary (HTTP responses, form input, environment variables, JSON files) needs an actual runtime validator.',
      },
      {
        type: 'tip',
        title: 'Let inference do the work',
        content: 'Annotate function parameters, return types on exported functions, and object shapes. Do not annotate local variables the compiler can already infer — `const count: number = 0` is noise. Good TypeScript often looks almost like JavaScript, with types concentrated at the boundaries.',
      },
      {
        type: 'keypoints',
        items: [
          'Union types plus narrowing catch a large class of bugs, especially string typos.',
          'Discriminated unions make "I forgot to check the error case" a compile error.',
          'Generics preserve the caller\'s type instead of widening it away.',
          'Utility types (Partial, Pick, Omit, Record) derive types rather than duplicating them.',
          'any spreads and disables checking; unknown forces you to narrow first.',
          '`as` is an assertion, not a conversion — it verifies nothing.',
          'Types are erased at runtime; validate at every trust boundary and enable strict.',
        ],
      },
    ],
    exercises: [
      {
        id: 'js-ts-ex1',
        title: 'Handle a Discriminated Union',
        description: 'Discriminated unions force you to handle every case. describeResult(result) takes { ok: true, data } or { ok: false, error } and returns "success: <data>" or "failure: <error>". If the object has neither a true nor false ok field, return "invalid result". Write it in JavaScript — the exercise is the shape, which is what the TypeScript type would enforce.',
        type: 'coding',
        starterCode: `function describeResult(result) {
  // ok === true -> "success: <data>"
  // ok === false -> "failure: <error>"
  // anything else -> "invalid result"
}`,
        solution: `function describeResult(result) {
  if (!result || typeof result !== 'object') return 'invalid result';
  if (result.ok === true) return \`success: \${result.data}\`;
  if (result.ok === false) return \`failure: \${result.error}\`;
  return 'invalid result';
}`,
        testCases: [
          { input: [{ ok: true, data: 'user_42' }], expected: 'success: user_42', label: 'Success branch' },
          { input: [{ ok: false, error: 'not found' }], expected: 'failure: not found', label: 'Error branch' },
          { input: [{ status: 'weird' }], expected: 'invalid result', label: 'Neither shape' },
          { input: [null], expected: 'invalid result', label: 'Null guard' },
        ],
        hints: [
          'Guard for a non-object first.',
          'Compare ok strictly to true and false — a truthy check would accept anything.',
          'In TypeScript the compiler would reject accessing .data on the error branch.',
        ],
      },
      {
        id: 'js-ts-ex2',
        title: 'Runtime Validation at the Boundary',
        description: 'Types disappear at runtime, so API data needs real checking. validateUser(input) returns { valid: true, value } when input is an object with a non-empty string id, a non-empty string name, and a number age between 0 and 150 inclusive. Otherwise return { valid: false, errors } listing, in this order: "id must be a non-empty string", "name must be a non-empty string", "age must be a number between 0 and 150".',
        type: 'coding',
        starterCode: `function validateUser(input) {
  // check id, then name, then age; collect messages in that order
}`,
        solution: `function validateUser(input) {
  const errors = [];
  const obj = input && typeof input === 'object' ? input : {};

  if (typeof obj.id !== 'string' || obj.id.length === 0) {
    errors.push('id must be a non-empty string');
  }
  if (typeof obj.name !== 'string' || obj.name.length === 0) {
    errors.push('name must be a non-empty string');
  }
  if (typeof obj.age !== 'number' || Number.isNaN(obj.age) || obj.age < 0 || obj.age > 150) {
    errors.push('age must be a number between 0 and 150');
  }

  if (errors.length > 0) return { valid: false, errors };
  return { valid: true, value: { id: obj.id, name: obj.name, age: obj.age } };
}`,
        testCases: [
          {
            input: [{ id: 'u1', name: 'Fanny', age: 30 }],
            expected: { valid: true, value: { id: 'u1', name: 'Fanny', age: 30 } },
            label: 'Valid payload',
          },
          {
            input: [{ id: '', name: 'X', age: 200 }],
            expected: {
              valid: false,
              errors: ['id must be a non-empty string', 'age must be a number between 0 and 150'],
            },
            label: 'Two problems, in field order',
          },
          {
            input: [{ id: 'u1', name: 'X', age: '30' }],
            expected: { valid: false, errors: ['age must be a number between 0 and 150'] },
            label: 'A numeric string is not a number',
          },
          {
            input: [null],
            expected: {
              valid: false,
              errors: [
                'id must be a non-empty string',
                'name must be a non-empty string',
                'age must be a number between 0 and 150',
              ],
            },
            label: 'Null input fails everything',
          },
        ],
        hints: [
          'Normalise a non-object input to {} so every check runs.',
          'typeof "30" is "string" — that is exactly the bug types cannot catch at runtime.',
          'Return the value only when there are no errors.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why is `unknown` safer than `any`?',
        options: [
          'unknown is faster to compile',
          'any disables checking and spreads to everything derived from it; unknown forces you to narrow before use, so the check cannot be skipped accidentally',
          'unknown allows more operations',
          'They are identical in behaviour',
        ],
        correct: 1,
        explanation: 'Every expression derived from an `any` is also `any`, so one escape hatch can silently disable checking across a module. `unknown` accepts any value but permits no operations until you prove its type, which keeps the safety while acknowledging the uncertainty.',
      },
      {
        question: 'You write `const user: User = await response.json()`. What does TypeScript actually guarantee?',
        options: [
          'The response matches the User shape',
          'Nothing at runtime — types are erased, so this is an unchecked assertion. If the API returns something else you get a crash later, far from the cause',
          'Missing fields are filled with defaults',
          'The request will fail if the shape is wrong',
        ],
        correct: 1,
        explanation: 'The compiler trusts your annotation because it has no way to inspect a runtime HTTP response. This is the most common gap in TypeScript codebases: validate at trust boundaries with a schema library, and derive the type from the schema so there is one definition.',
      },
      {
        type: 'fill_blank',
        question: 'A [BLANK] union uses a shared literal field (like ok: true / ok: false) so the compiler knows which other fields exist on each branch. `as` is a type [BLANK] — it silences the compiler without verifying anything.',
        blanks: ['discriminated', 'assertion'],
        explanation: 'The discriminant lets TypeScript narrow the union in each branch, making it impossible to read a field that does not exist on that variant. An assertion is a claim, not a conversion — if it is wrong, nothing catches it until runtime.',
      },
      {
        question: 'Which is the better use of TypeScript annotations?',
        options: [
          'Annotate every variable including locals',
          'Annotate function parameters, exported return types, and object shapes; let inference handle locals',
          'Use `any` while prototyping and tighten later',
          'Annotate only where the compiler errors',
        ],
        correct: 1,
        explanation: 'Annotating boundaries documents the contract and gives inference everything it needs downstream. Annotating locals like `const count: number = 0` adds noise without safety. Prototyping with `any` tends to be permanent, and it spreads while it lasts.',
      },
    ],
  },

  // ── 4. MODULES & TOOLING ───────────────────────────────────────────────────
  {
    id: 'js-modules-tooling',
    title: 'Modules, Bundlers & the Build Pipeline',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Modern JavaScript rarely runs the way you wrote it. Understanding what a bundler does — and why an import can resolve differently in Node than in the browser — turns the most frustrating category of tooling error into something you can reason about instead of guess at.',
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'ESM vs CommonJS — the split that causes most module errors',
        content: `// ── ES MODULES (ESM) — the standard ─────────────────────────────
import { readFile } from 'fs/promises';
export function parse() {}
export default class Parser {}

// STATIC: imports are resolved before execution, which is what makes
// tree shaking possible — a bundler can prove an export is unused.
// Hoisted, so the import runs before the rest of the file.
// Top-level await is allowed.

// ── COMMONJS (CJS) — Node's original system ─────────────────────
const fs = require('fs');
module.exports = { parse };

// DYNAMIC: require() is a function call, so it can be conditional, and
// the exports object can be mutated at runtime. That flexibility is
// exactly why it cannot be tree-shaken reliably.
// Synchronous, no top-level await.

// ⚠ THE INTEROP PROBLEM
// You can require() a CJS module from CJS, and import ESM from ESM.
// Mixing is where it gets painful:
//   • CJS cannot require() an ESM module (it is async) — use dynamic
//     import() instead
//   • ESM can import CJS, but the default export mapping is fiddly and
//     named exports may not be detected

// Which one a .js file IS depends on package.json:
//   { "type": "module" }     .js files are ESM
//   { "type": "commonjs" }   .js files are CJS  (the default)
//   .mjs is always ESM, .cjs is always CJS regardless of that field.

// "Cannot use import statement outside a module" means the file was
// treated as CJS. "require is not defined in ES module scope" is the
// same problem in the other direction. Both are almost always a
// package.json "type" mismatch, not a code error.

// EXPORTS MAP — publish both without ambiguity:
{
  "exports": {
    ".": {
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs",
      "types": "./dist/index.d.ts"
    }
  }
}`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'What a bundler actually does, and why builds get slow',
        content: `THE PIPELINE
  1. RESOLVE      follow every import to a real file
  2. TRANSFORM    TypeScript -> JS, JSX -> JS, modern syntax -> targets
  3. BUNDLE       combine modules into as few files as sensible
  4. OPTIMISE     tree shake, minify, split chunks, hash filenames
  5. EMIT         output plus source maps

TREE SHAKING removes exports nothing imports. It only works when:
  • the module is ESM (static imports)
  • there are no SIDE EFFECTS the bundler cannot prove are unused
  • package.json declares "sideEffects": false where accurate
  Importing an entire library for one function often pulls in
  everything, because the bundler cannot prove the rest is unreachable.

CODE SPLITTING ships less on first load:
  const Editor = lazy(() => import('./HeavyEditor'));
  A dynamic import() becomes its own chunk, fetched on demand. Route-level
  splitting is usually the single biggest first-load win available.

CONTENT HASHING (main.a3f2c1.js) lets you cache aggressively forever:
  the filename changes when the content does, so a long max-age is safe.

SOURCE MAPS map minified output back to your source for debugging.
  ⚠ Do not serve full source maps publicly if the source is sensitive —
    they contain your original code. Upload them to your error tracker
    instead, and serve either none or hidden ones.

WHY YOUR BUILD IS SLOW
  • no caching between builds
  • transpiling node_modules unnecessarily
  • overly broad file watching
  • source map mode set to the most expensive option in development
  Modern tools (Vite, esbuild, SWC, Turbopack) are dramatically faster
  because the heavy lifting is written in Go or Rust rather than JS.

DEV vs PROD
  dev   fast rebuilds, readable output, hot module replacement
  prod  minified, tree shaken, hashed, split, compressed
  ⚠ NODE_ENV=production matters: it strips development warnings and
    enables optimisations in React and many libraries. Forgetting it
    is a measurable, commonly-shipped performance bug.`,
      },
      {
        type: 'warning',
        title: 'Dependency size is a decision, not an accident',
        content: 'A date-formatting helper can add hundreds of kilobytes if the library is not tree-shakeable. Check bundle impact before adding a dependency (bundlephobia, or a bundle analyzer in CI), and prefer libraries that ship ESM with accurate sideEffects metadata. Users on slow connections pay for every byte.',
      },
      {
        type: 'tip',
        title: 'Read the analyzer output before optimising',
        content: 'Run a bundle analyzer and look at the treemap. It is routinely one unexpected dependency — a moment locale bundle, an icon set imported wholesale, a polyfill for browsers you do not support — rather than your own code. Guessing at bundle size wastes effort; the treemap takes a minute.',
      },
      {
        type: 'keypoints',
        items: [
          'ESM is static, which is what makes tree shaking possible; CJS is dynamic and cannot be shaken reliably.',
          'Whether a .js file is ESM or CJS depends on package.json "type" — most module errors are this mismatch.',
          'Tree shaking needs ESM plus accurate sideEffects metadata.',
          'Dynamic import() creates a separate chunk; route-level splitting is the biggest first-load win.',
          'Content hashing makes long-lived caching safe.',
          'Do not publish source maps for sensitive code — upload them to the error tracker.',
          'Set NODE_ENV=production, or you ship development builds of your dependencies.',
        ],
      },
    ],
    exercises: [
      {
        id: 'js-modules-ex1',
        title: 'Resolve Module Format From package.json',
        description: 'Diagnose the most common module error. resolveFormat(filename, packageType) returns "esm" or "cjs". A .mjs file is always esm and a .cjs file is always cjs, regardless of packageType. A .js file follows packageType, where "module" means esm and anything else (including undefined) means cjs. Any other extension returns "unknown".',
        type: 'coding',
        starterCode: `function resolveFormat(filename, packageType) {
  // .mjs -> esm, .cjs -> cjs, .js -> depends on packageType, else unknown
}`,
        solution: `function resolveFormat(filename, packageType) {
  if (filename.endsWith('.mjs')) return 'esm';
  if (filename.endsWith('.cjs')) return 'cjs';
  if (filename.endsWith('.js')) return packageType === 'module' ? 'esm' : 'cjs';
  return 'unknown';
}`,
        testCases: [
          { input: ['index.js', 'module'], expected: 'esm', label: 'type: module makes .js ESM' },
          { input: ['index.js', 'commonjs'], expected: 'cjs', label: 'Explicit commonjs' },
          { input: ['index.js', undefined], expected: 'cjs', label: 'No type field defaults to CJS' },
          { input: ['index.mjs', 'commonjs'], expected: 'esm', label: 'Extension overrides the field' },
          { input: ['index.cjs', 'module'], expected: 'cjs', label: 'Extension overrides the field' },
          { input: ['styles.css', 'module'], expected: 'unknown', label: 'Not a JavaScript file' },
        ],
        hints: [
          'Check the explicit extensions before the ambiguous .js.',
          'Only the exact string "module" means ESM.',
          'This function is the answer to "Cannot use import statement outside a module".',
        ],
      },
      {
        id: 'js-modules-ex2',
        title: 'Tree Shake Unused Exports',
        description: 'Implement the analysis a bundler performs. treeShake(modules, entryImports) takes modules as { name, exports, sideEffects } and entryImports as { moduleName: [importedNames] }, and returns the export names that can be removed, formatted as "<module>.<export>" in module then export order. A module with sideEffects true is never shaken — none of its exports are removable.',
        type: 'coding',
        starterCode: `function treeShake(modules, entryImports) {
  // for each module without side effects, any export nobody imports is removable
}`,
        solution: `function treeShake(modules, entryImports) {
  const removable = [];
  for (const mod of modules) {
    if (mod.sideEffects) continue;
    const used = new Set(entryImports[mod.name] ?? []);
    for (const exp of mod.exports) {
      if (!used.has(exp)) removable.push(\`\${mod.name}.\${exp}\`);
    }
  }
  return removable;
}`,
        testCases: [
          {
            input: [
              [{ name: 'utils', exports: ['a', 'b', 'c'], sideEffects: false }],
              { utils: ['a'] },
            ],
            expected: ['utils.b', 'utils.c'],
            label: 'Unimported exports removed',
          },
          {
            input: [
              [{ name: 'polyfill', exports: ['x'], sideEffects: true }],
              {},
            ],
            expected: [],
            label: 'Side-effectful module is never shaken',
          },
          {
            input: [
              [{ name: 'm', exports: ['a'], sideEffects: false }],
              { m: ['a'] },
            ],
            expected: [],
            label: 'Everything is used',
          },
          {
            input: [
              [{ name: 'm', exports: ['a', 'b'], sideEffects: false }],
              {},
            ],
            expected: ['m.a', 'm.b'],
            label: 'Module imported by nobody',
          },
        ],
        hints: [
          'Skip side-effectful modules entirely with continue.',
          'A missing entry in entryImports means nothing from that module is used.',
          'A Set makes the membership test clean.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why can ESM be tree-shaken but CommonJS generally cannot?',
        options: [
          'ESM files are smaller',
          'ESM imports are static and analysable before execution, so a bundler can prove an export is unused; require() is a runtime call whose result can be conditional or mutated',
          'CommonJS does not support named exports',
          'Bundlers simply have not implemented it yet',
        ],
        correct: 1,
        explanation: 'Tree shaking is static analysis. With ESM the full import graph is known without running anything. With CJS a module could require conditionally or reassign module.exports at runtime, so the bundler cannot prove any given export is unreachable and must keep it.',
      },
      {
        question: 'Node throws "Cannot use import statement outside a module". What is the cause?',
        options: [
          'The Node version is too old',
          'The file is being treated as CommonJS — set "type": "module" in package.json, or rename it to .mjs',
          'A dependency is missing',
          'The import path is wrong',
        ],
        correct: 1,
        explanation: 'A .js file defaults to CommonJS unless package.json declares "type": "module". The mirror-image error, "require is not defined in ES module scope", is the same mismatch from the other side. Both are configuration, not code.',
      },
      {
        type: 'fill_blank',
        question: 'A dynamic import() creates a separate [BLANK] that is fetched on demand, which is how route-level splitting reduces first load. Adding a content [BLANK] to filenames makes aggressive long-term caching safe.',
        blanks: ['chunk', 'hash'],
        explanation: 'Splitting means users only download the code for the route they visited. Content hashing changes the filename whenever the bytes change, so you can set a very long max-age and never serve a stale file — the HTML simply references a new name.',
      },
      {
        question: 'Why does forgetting NODE_ENV=production matter?',
        options: [
          'The build will fail',
          'React and many libraries ship development-only warnings and checks that are stripped in production mode — shipping the dev build is measurably slower and larger',
          'Source maps will be missing',
          'Environment variables will not load',
        ],
        correct: 1,
        explanation: 'Libraries branch on process.env.NODE_ENV to include validation, warnings, and slower development-friendly paths. Bundlers replace that expression at build time so the dead branch is eliminated. Without it you ship all of that to users.',
      },
    ],
  },

  // ── 5. COLLECTIONS & ITERATION ─────────────────────────────────────────────
  {
    id: 'js-collections-iteration',
    title: 'Collections, Iterators & Generators',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Objects and arrays cover most needs, but Map, Set, and WeakMap solve problems they handle badly — and the iteration protocol behind for...of and spread is a small, elegant piece of the language that lets your own types work with all the built-in syntax.',
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Map, Set, and the weak variants',
        content: `// ── MAP vs plain object ─────────────────────────────────────────
const m = new Map();
m.set('a', 1).set({ id: 1 }, 'object key').set(42, 'number key');
m.get('a'); m.has('a'); m.delete('a'); m.size;

// Map advantages that actually matter:
//   • ANY value as a key — objects, functions, numbers. Object keys are
//     coerced to strings, so obj[1] and obj["1"] are the same entry.
//   • Guaranteed insertion order for all key types
//   • .size is O(1); counting object keys means building an array
//   • No prototype keys to collide with ("constructor", "__proto__")
//   • Better performance for frequent additions and deletions

// Use a plain object for fixed-shape records and JSON. Use a Map for a
// genuine keyed collection that changes at runtime.

// ── SET — unique values, O(1) membership ────────────────────────
const s = new Set([1, 2, 2, 3]);       // {1, 2, 3}
s.has(2);                               // O(1) — array.includes is O(n)
[...new Set(arr)];                      // the idiomatic dedupe

// This is the single most common performance fix in interview code:
// replacing an .includes() inside a loop (O(n²)) with a Set (O(n)).

// ── WEAKMAP / WEAKSET ───────────────────────────────────────────
// Keys must be objects, and are held WEAKLY — an entry does not stop
// its key being garbage collected.
const metadata = new WeakMap();
metadata.set(domNode, { clicks: 0 });
// When domNode is removed and dereferenced, the entry disappears too.
// A regular Map would keep the node alive forever — a classic leak.
// Not iterable and has no .size, precisely because entries can vanish
// at any moment.

// ── STRUCTURED CLONING ──────────────────────────────────────────
const shallow = { ...obj };              // one level only
const deep = structuredClone(obj);       // real deep copy; handles Map,
                                         // Set, Date, and cycles.
                                         // Does NOT copy functions.`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'The iteration protocol and generators',
        content: `// Anything with a [Symbol.iterator] method works with for...of,
// spread, destructuring, Array.from, Promise.all, and Map/Set
// constructors. Implementing one method gets you all of that.

class Range {
  constructor(start, end, step = 1) {
    Object.assign(this, { start, end, step });
  }
  *[Symbol.iterator]() {               // a generator IS an iterator
    for (let i = this.start; i < this.end; i += this.step) yield i;
  }
}
[...new Range(0, 10, 2)];              // [0, 2, 4, 6, 8]
for (const n of new Range(0, 3)) { }   // works with all the syntax

// ── GENERATORS produce values lazily ────────────────────────────
function* idGenerator() {
  let id = 1;
  while (true) yield id++;             // infinite, but only computes
}                                       // what you actually take
const ids = idGenerator();
ids.next().value;                       // 1
ids.next().value;                       // 2

// Laziness matters: this never builds a million-element array.
function* take(iterable, n) {
  let i = 0;
  for (const item of iterable) {
    if (i++ >= n) return;
    yield item;
  }
}
[...take(idGenerator(), 3)];            // [1, 2, 3]

// Generators are also two-way — next(value) sends a value back in:
function* conversation() {
  const name = yield 'What is your name?';
  yield \`Hello, \${name}\`;
}

// ── ASYNC ITERATION — for streams and pagination ────────────────
async function* fetchPages(url) {
  let next = url;
  while (next) {
    const res = await fetch(next);
    const page = await res.json();
    yield* page.items;                  // yield each item individually
    next = page.nextUrl;
  }
}
for await (const item of fetchPages('/api/orders')) {
  process(item);                        // pagination becomes invisible
}`,
      },
      {
        type: 'warning',
        title: 'Object keys are always strings',
        content: 'obj[1] and obj["1"] are the same property, and using an object as a key stores it under "[object Object]" — so every object key collides. If your keys are not strings, you need a Map. This silently corrupts data rather than erroring, which makes it hard to spot.',
      },
      {
        type: 'tip',
        title: 'Reach for a Set the moment you see includes in a loop',
        content: 'An `.includes()` or `.indexOf()` inside a loop is O(n²) and is the most common accidental quadratic in JavaScript. Building a Set first makes each lookup O(1) and the whole operation O(n). On ten thousand items that is the difference between instant and several seconds.',
      },
      {
        type: 'keypoints',
        items: [
          'Map accepts any key type, preserves insertion order, and has O(1) size; object keys are coerced to strings.',
          'Set gives O(1) membership — replacing includes-in-a-loop is the most common quadratic fix.',
          'WeakMap holds keys weakly, so it does not prevent garbage collection; use it for metadata about objects.',
          'structuredClone deep-copies including Map, Set, Date, and cycles, but not functions.',
          'Implementing [Symbol.iterator] makes a type work with for...of, spread, and destructuring.',
          'Generators produce values lazily, so infinite sequences are practical.',
          'Async generators plus for await make paginated APIs and streams read like ordinary loops.',
        ],
      },
    ],
    exercises: [
      {
        id: 'js-collections-ex1',
        title: 'Replace a Quadratic Scan With a Set',
        description: 'Fix the classic O(n²). findDuplicates(items) returns the values that appear more than once, each listed once, in the order they FIRST become a duplicate (that is, at the position of their second occurrence). Use a Set so the whole thing runs in O(n).',
        type: 'coding',
        starterCode: `function findDuplicates(items) {
  // track seen values; when you meet one again, record it once
}`,
        solution: `function findDuplicates(items) {
  const seen = new Set();
  const reported = new Set();
  const duplicates = [];

  for (const item of items) {
    if (seen.has(item)) {
      if (!reported.has(item)) {
        reported.add(item);
        duplicates.push(item);
      }
    } else {
      seen.add(item);
    }
  }
  return duplicates;
}`,
        testCases: [
          { input: [[1, 2, 3, 2, 1]], expected: [2, 1], label: 'Ordered by second occurrence' },
          { input: [[1, 2, 3]], expected: [], label: 'No duplicates' },
          { input: [['a', 'a', 'a']], expected: ['a'], label: 'Reported once despite three occurrences' },
          { input: [[]], expected: [], label: 'Empty input' },
        ],
        hints: [
          'One Set for "seen at least once", another for "already reported".',
          'Without the second Set, a value appearing three times is reported twice.',
          'Two Sets and one pass — O(n) instead of O(n²).',
        ],
      },
      {
        id: 'js-collections-ex2',
        title: 'Take From a Lazy Sequence',
        description: 'Generators let you work with sequences too large to materialise. takeWhile(numbers, predicate) returns the leading run of values for which predicate returns true, stopping at the FIRST failure — it must not continue scanning afterwards. Write it so it works on any iterable.',
        type: 'coding',
        starterCode: `function takeWhile(numbers, predicate) {
  // collect from the start; stop entirely at the first false
}`,
        solution: `function takeWhile(numbers, predicate) {
  const out = [];
  for (const n of numbers) {
    if (!predicate(n)) break;
    out.push(n);
  }
  return out;
}`,
        testCases: [
          {
            input: [[1, 2, 3, 10, 4], (n: number) => n < 5],
            expected: [1, 2, 3],
            label: 'Stops at 10 and does not resume for the later 4',
          },
          {
            input: [[1, 2, 3], (n: number) => n < 100],
            expected: [1, 2, 3],
            label: 'All pass',
          },
          {
            input: [[9, 1, 2], (n: number) => n < 5],
            expected: [],
            label: 'First value fails immediately',
          },
          { input: [[], () => true], expected: [], label: 'Empty input' },
        ],
        hints: [
          'break, not continue — the whole point is stopping early.',
          'for...of works on arrays, Sets, Maps, strings, and generators alike.',
          'On a lazy generator this means values past the stop point are never computed.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why can a plain object not be used as a general keyed collection?',
        options: [
          'Objects have a size limit',
          'Keys are coerced to strings, so numeric keys collide with their string forms and every object key becomes "[object Object]" — and inherited prototype names can collide too',
          'Objects do not preserve insertion order at all',
          'Object lookup is O(n)',
        ],
        correct: 1,
        explanation: 'obj[1] and obj["1"] are the same property, and two different objects used as keys both stringify identically, silently overwriting each other. Map keeps keys by identity with any type, preserves insertion order, and has no prototype-name collisions.',
      },
      {
        question: 'When should you use a WeakMap rather than a Map?',
        options: [
          'When you need faster lookups',
          'When associating data with objects you do not own the lifetime of — entries do not prevent garbage collection, so removed DOM nodes are not kept alive',
          'When keys are strings',
          'When you need to iterate the entries',
        ],
        correct: 1,
        explanation: 'A regular Map holds a strong reference, so caching metadata keyed on DOM nodes or component instances keeps them alive indefinitely — a real and common memory leak. WeakMap entries disappear with their keys, which is also why it cannot be iterated or sized.',
      },
      {
        type: 'fill_blank',
        question: 'Implementing [Symbol.[BLANK]] makes a custom type work with for...of and spread. A [BLANK] function produces values lazily, so an infinite sequence is practical.',
        blanks: ['iterator', 'generator'],
        explanation: 'The iteration protocol is what all the built-in syntax consumes, so one method gets you for...of, spread, destructuring, and Array.from at once. Generators implement that protocol automatically and compute each value only when it is requested.',
      },
      {
        type: 'code_predict',
        question: 'What does this print?',
        code: `const key1 = { id: 1 };
const key2 = { id: 2 };
const obj = {};
obj[key1] = 'first';
obj[key2] = 'second';
console.log(Object.keys(obj).length, obj[key1]);`,
        expected: '1 second',
        explanation: 'Both objects stringify to "[object Object]", so they are the same property — the second assignment overwrites the first and only one key exists. Reading obj[key1] returns "second". A Map would keep them as two distinct entries.',
      },
    ],
  },

  // ── 6. MEMORY & PERFORMANCE ────────────────────────────────────────────────
  {
    id: 'js-memory-performance',
    title: 'Memory, Garbage Collection & Performance',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'JavaScript manages memory for you, which means leaks are caused by references you forgot rather than frees you missed. Knowing what keeps an object alive, and how to measure rather than guess at performance, is what lets you fix a slow page instead of rewriting it hopefully.',
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'How leaks actually happen',
        content: `// Garbage collection frees anything UNREACHABLE from a root (globals,
// the current stack, closures still in scope). A "leak" in JavaScript
// is always something still reachable that you meant to discard.

// 1. LISTENERS THAT ARE NEVER REMOVED — the most common by far
function attach() {
  const data = new Array(1_000_000);
  window.addEventListener('resize', () => console.log(data.length));
}
// The listener closes over data and window lives forever, so data is
// never collected. Every call to attach() adds another megabyte.
// ✓ remove it, and in React return the cleanup from useEffect:
//     useEffect(() => { window.addEventListener(...);
//                       return () => window.removeEventListener(...); }, []);

// 2. TIMERS THAT ARE NEVER CLEARED
const id = setInterval(poll, 1000);     // keeps its closure alive forever
clearInterval(id);                      // ✓

// 3. UNBOUNDED CACHES
const cache = new Map();
function get(key) {
  if (!cache.has(key)) cache.set(key, expensive(key));
  return cache.get(key);   // ✗ grows without limit for the process lifetime
}
// ✓ bound it: an LRU with a max size, or a TTL, or a WeakMap when the
//   key is an object whose lifetime you do not control.

// 4. DETACHED DOM NODES
const removed = document.getElementById('big-table');
removed.remove();                    // out of the document...
someArray.push(removed);             // ...but still referenced, so the
                                     // whole subtree stays in memory

// 5. ACCIDENTAL GLOBALS (non-strict mode)
function f() { leaked = 'oops'; }    // no declaration -> window.leaked
'use strict';                        // ✓ makes this a ReferenceError

// FINDING THEM: DevTools Memory tab.
//   1. take a heap snapshot
//   2. perform the suspect action several times
//   3. force GC, take another snapshot
//   4. compare — objects whose count keeps climbing are your leak, and
//      "Retainers" shows exactly what is holding them.`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Measuring, and the optimisations that are real',
        content: `// MEASURE FIRST. Intuition about JavaScript performance is unreliable.
console.time('parse'); parse(data); console.timeEnd('parse');
performance.now();                       // sub-millisecond timestamps
// DevTools Performance tab for a full flame chart — that is where you
// see whether time goes to scripting, layout, or paint.

// ── ALGORITHMIC WINS DOMINATE MICRO-OPTIMISATION ────────────────
// ✗ O(n²): a linear scan inside a loop
const dupes = a.filter(x => b.includes(x));
// ✓ O(n)
const bSet = new Set(b);
const dupes2 = a.filter(x => bSet.has(x));
// On 10,000 items this is roughly a thousandfold difference. No amount
// of loop micro-tuning competes with changing the complexity class.

// ── WHAT MATTERS IN THE BROWSER ─────────────────────────────────
// LAYOUT THRASHING: alternating reads and writes forces synchronous
// reflow on every iteration.
items.forEach(el => {
  const h = el.offsetHeight;             // READ  — forces layout
  el.style.height = h * 2 + 'px';        // WRITE — invalidates it again
});
// ✓ batch: read everything, then write everything
const heights = items.map(el => el.offsetHeight);
items.forEach((el, i) => { el.style.height = heights[i] * 2 + 'px'; });

// DOM writes are expensive — build once, insert once:
const frag = document.createDocumentFragment();
for (const row of rows) frag.append(makeRow(row));
table.append(frag);                      // a single reflow

// DEBOUNCE input handlers, THROTTLE scroll handlers.
// Long tasks block the main thread; break them up or move them to a
// Web Worker, which is the only true parallelism available.

// ── THINGS NOT WORTH DOING ──────────────────────────────────────
// Caching array.length in a loop, avoiding forEach for raw for loops,
// or preferring ++i — modern engines optimise all of this away. You
// trade readability for nothing measurable.

// ⚠ Beware micro-benchmarks: JIT warmup, dead-code elimination, and
//   inlining make tiny isolated tests routinely misleading. Measure in
//   context, on realistic data.`,
      },
      {
        type: 'warning',
        title: 'Premature optimisation, concretely',
        content: 'Rewriting readable code because it "feels slow" usually costs clarity and buys nothing — engines are extremely good at optimising ordinary code. Profile first, and fix the thing the profiler points at. The genuine wins are almost always algorithmic complexity, network waterfalls, or bundle size, not loop syntax.',
      },
      {
        type: 'tip',
        title: 'Three snapshots find any leak',
        content: 'Snapshot, repeat the action ten times, force GC, snapshot again, and compare. Anything whose instance count grows monotonically is retained, and the Retainers panel names the exact reference holding it. This works even in unfamiliar code and takes a couple of minutes.',
      },
      {
        type: 'keypoints',
        items: [
          'GC frees unreachable objects; a leak is always an unintended reference you still hold.',
          'The common causes: unremoved listeners, uncleared timers, unbounded caches, detached DOM nodes, accidental globals.',
          'WeakMap and bounded caches prevent the cache-shaped leak.',
          'Compare heap snapshots and read Retainers to find what is holding an object.',
          'Algorithmic complexity dominates — replacing includes-in-a-loop with a Set beats any micro-optimisation.',
          'Batch DOM reads and writes to avoid layout thrashing; insert with a fragment.',
          'Measure in context; micro-benchmarks mislead because of JIT and dead-code elimination.',
        ],
      },
    ],
    exercises: [
      {
        id: 'js-perf-ex1',
        title: 'Build a Bounded LRU Cache',
        description: 'Unbounded caches are a leak. lruCache(operations, capacity) processes ["get", key] and ["set", key, value] against a cache holding at most `capacity` entries, evicting the LEAST recently used when full. Both get and set count as a use. Return { results, evicted } — the value or null for each get, and the keys evicted in order.',
        type: 'coding',
        starterCode: `function lruCache(operations, capacity) {
  // A Map preserves insertion order: delete and re-set to mark as recent,
  // and the first key is the least recently used.
}`,
        solution: `function lruCache(operations, capacity) {
  const cache = new Map();
  const results = [];
  const evicted = [];

  for (const [op, key, value] of operations) {
    if (op === 'get') {
      if (cache.has(key)) {
        const v = cache.get(key);
        cache.delete(key);
        cache.set(key, v);          // mark as most recently used
        results.push(v);
      } else {
        results.push(null);
      }
    } else if (op === 'set') {
      if (cache.has(key)) cache.delete(key);
      else if (cache.size >= capacity) {
        const oldest = cache.keys().next().value;
        cache.delete(oldest);
        evicted.push(oldest);
      }
      cache.set(key, value);
    }
  }
  return { results, evicted };
}`,
        testCases: [
          {
            input: [[['set', 'a', 1], ['set', 'b', 2], ['set', 'c', 3]], 2],
            expected: { results: [], evicted: ['a'] },
            label: 'Oldest entry evicted at capacity',
          },
          {
            input: [[['set', 'a', 1], ['set', 'b', 2], ['get', 'a'], ['set', 'c', 3]], 2],
            expected: { results: [1], evicted: ['b'] },
            label: 'Reading "a" makes "b" the least recent',
          },
          {
            input: [[['get', 'missing']], 2],
            expected: { results: [null], evicted: [] },
            label: 'Cache miss',
          },
          { input: [[], 2], expected: { results: [], evicted: [] }, label: 'No operations' },
        ],
        hints: [
          'delete-then-set moves a key to the end of a Map\'s insertion order.',
          'cache.keys().next().value gives the least recently used key.',
          'Only a get produces an entry in results.',
        ],
      },
      {
        id: 'js-perf-ex2',
        title: 'Batch DOM Reads and Writes',
        description: 'Layout thrashing comes from interleaving reads and writes. countReflows(operations) takes a sequence of "read" and "write" strings and returns how many forced reflows occur: a reflow happens on each READ that follows at least one WRITE since the previous read. The first read costs nothing extra, and consecutive reads cost nothing. This is why batching helps.',
        type: 'coding',
        starterCode: `function countReflows(operations) {
  // a read after any pending write forces a reflow and clears the flag
}`,
        solution: `function countReflows(operations) {
  let reflows = 0;
  let pendingWrite = false;

  for (const op of operations) {
    if (op === 'write') {
      pendingWrite = true;
    } else if (op === 'read') {
      if (pendingWrite) {
        reflows++;
        pendingWrite = false;
      }
    }
  }
  return reflows;
}`,
        testCases: [
          {
            input: [['read', 'write', 'read', 'write', 'read', 'write']],
            expected: 2,
            label: 'Interleaved — the thrashing pattern',
          },
          {
            input: [['read', 'read', 'read', 'write', 'write', 'write']],
            expected: 0,
            label: 'Batched — reads first, then writes',
          },
          {
            input: [['write', 'read']],
            expected: 1,
            label: 'One write then one read',
          },
          { input: [[]], expected: 0, label: 'Nothing to do' },
        ],
        hints: [
          'Track whether a write is pending since the last read.',
          'A read with a pending write costs a reflow and resets the flag.',
          'Compare tests 1 and 2 — same operation counts, different cost.',
        ],
      },
    ],
    quiz: [
      {
        question: 'A component adds a window resize listener on mount and memory grows every time it mounts. What is the fix?',
        options: [
          'Use fewer variables in the handler',
          'Remove the listener on unmount — the handler closes over component state and window keeps it reachable forever, so nothing can be collected',
          'Call the garbage collector manually',
          'Use var instead of const',
        ],
        correct: 1,
        explanation: 'window outlives every component, so a listener attached to it keeps its closure — and everything the closure captured — permanently reachable. In React, return the removeEventListener call from useEffect. This is the most common leak in front-end code.',
      },
      {
        question: 'Your code calls `bigArray.includes(x)` inside a loop over another large array. What should change?',
        options: [
          'Cache the array length in a variable',
          'Build a Set from bigArray once and use .has() — that turns O(n²) into O(n)',
          'Use a for loop instead of forEach',
          'Add more memory',
        ],
        correct: 1,
        explanation: 'includes scans linearly, so nesting it inside a loop is quadratic. A Set gives O(1) membership, making the whole operation linear. On ten thousand elements the difference is roughly a thousandfold — far beyond anything loop-syntax tweaks can achieve.',
      },
      {
        type: 'fill_blank',
        question: 'Alternating DOM reads and writes forces repeated synchronous [BLANK]. A [BLANK]Map lets you attach data to objects without preventing their garbage collection.',
        blanks: ['reflow', 'Weak'],
        explanation: 'Reading a layout property after a write forces the browser to recompute layout immediately so it can answer accurately. Batching all reads before all writes collapses that to one recalculation. WeakMap holds keys weakly, so cached metadata cannot keep a removed DOM node alive.',
      },
      {
        question: 'Which optimisation is genuinely worth doing?',
        options: [
          'Caching array.length in loop conditions',
          'Replacing a nested linear search with a Set or Map lookup',
          'Using ++i rather than i++',
          'Avoiding forEach in favour of for loops',
        ],
        correct: 1,
        explanation: 'The first, third, and fourth are micro-optimisations that modern engines already handle, and they cost readability for no measurable gain. Changing the complexity class is a different category of improvement entirely, and it is where essentially all real JavaScript performance work lives.',
      },
    ],
  },
];
