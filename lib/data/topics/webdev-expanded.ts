import type { Topic } from '../../types';

export const javascriptTopic: Topic = {
  id: 'javascript',
  title: 'JavaScript Deep Dive',
  description: 'Master the language of the web: closures, async/await, the event loop, prototypes, and modern ES2024+ features.',
  icon: '⚡',
  color: 'bg-yellow-500/10',
  textColor: 'text-yellow-400',
  borderColor: 'border-yellow-500/30',
  difficulty: 'Intermediate',
  tags: ['JavaScript', 'ES6+', 'Async', 'Event Loop', 'Closures', 'Prototypes'],
  lessons: [
    {
      id: 'js-closures-scope',
      title: 'Closures, Scope & the Module Pattern',
      duration: '45 min',
      sections: [
        {
          type: 'text',
          content: 'A closure is a function that remembers the variables from its outer scope even after the outer function has returned. This is one of JavaScript\'s most powerful features — it enables data privacy, factory functions, and is the foundation of React hooks.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Closures in Depth',
          content: `// Basic closure — inner function "closes over" outer variables
function makeCounter(start = 0) {
  let count = start;  // private — not accessible from outside

  return {
    increment() { return ++count; },
    decrement() { return --count; },
    reset()     { count = start; return count; },
    value()     { return count; },
  };
}

const counter = makeCounter(10);
counter.increment();  // 11
counter.increment();  // 12
counter.decrement();  // 11
console.log(counter.value());  // 11
// count is NOT accessible: counter.count === undefined

// Each call creates a NEW closure environment
const c1 = makeCounter(0);
const c2 = makeCounter(100);
c1.increment();  // c1: 1
c2.increment();  // c2: 101
// c1 and c2 are independent

// Classic closure gotcha with var in loops
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// Output: 3, 3, 3 (all share the same i — var is function scoped!)

// Fix 1: use let (block scoped, new binding per iteration)
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// Output: 0, 1, 2 ✓

// Fix 2: IIFE to capture i
for (var i = 0; i < 3; i++) {
  ((captured) => {
    setTimeout(() => console.log(captured), 100);
  })(i);
}`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'The Module Pattern & ES Modules',
          content: `// Module Pattern (pre-ES6) — IIFE for encapsulation
const ShoppingCart = (function() {
  const items = [];        // truly private
  let discount = 0;        // truly private

  function calculateTotal() {
    return items.reduce((sum, item) => sum + item.price, 0) * (1 - discount);
  }

  // Public API
  return {
    addItem(item) {
      items.push(item);
      return this;  // chainable
    },
    applyDiscount(pct) {
      discount = pct / 100;
      return this;
    },
    checkout() {
      return { items: [...items], total: calculateTotal() };
    },
  };
})();

ShoppingCart.addItem({ name: 'Book', price: 29 })
            .addItem({ name: 'Course', price: 99 })
            .applyDiscount(10);
console.log(ShoppingCart.checkout());  // total = (128 * 0.9) = 115.2

// ES Modules (modern — use this!)
// math.js
export const PI = 3.14159;
export function add(a, b) { return a + b; }
export default class Calculator { /* ... */ }

// app.js
import Calculator, { PI, add } from './math.js';
import * as math from './math.js';  // namespace import

// Dynamic import — lazy load on demand
async function loadHeavyModule() {
  const module = await import('./heavy-chart-lib.js');
  module.render();
}`,
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'Closure: function + its lexical environment. Inner functions remember outer variables even after outer returns.',
            'var is function-scoped. let/const are block-scoped. Always prefer let/const.',
            'Classic loop-closure bug: var + setTimeout. Fix: use let, or IIFE, or array.forEach().',
            'Module pattern uses IIFE to create private scope. Public API is returned object.',
            'ES Modules (import/export) are the modern standard. Use named exports for utilities, default export for main class/component.',
          ],
        },
      ],
      exercises: [
        {
          id: 'js-memoize',
          title: 'Memoization with Closures',
          description: 'Implement a memoize() function that caches expensive function results. It should return a new function that, when called with the same arguments, returns the cached result instead of recomputing.',
          type: 'coding',
          starterCode: `function memoize(fn) {
  // Use a closure to store cache between calls
  // Cache key = JSON.stringify(arguments)

}`,
          testCases: [
            { input: [(x: number) => x * x, 5], expected: 25 },
            { input: [(a: number, b: number) => a + b, 3, 4], expected: 7 },
          ],
          hints: [
            'Create a Map or object inside memoize to store results.',
            'The key should uniquely represent the arguments — JSON.stringify(args) works.',
            'Return a new function that checks the cache before calling fn.',
          ],
        },
      ],
      quiz: [
        {
          type: 'code_predict',
          question: 'What does this code log?',
          code: `function outer() {
  let x = 10;
  function inner() {
    let x = 20;
    return x;
  }
  return inner() + x;
}
console.log(outer());`,
          expected: '30',
          explanation: 'inner() has its own x=20 due to block scope. It returns 20. outer() then adds 20 + its own x (10) = 30.',
        },
        {
          type: 'debug',
          question: 'What is wrong with this code?',
          code: `for (var i = 0; i < 3; i++) {
  setTimeout(function() {
    console.log(i);
  }, 1000);
}
// Expected: 0, 1, 2
// Actual: ???`,
          language: 'javascript',
          options: [
            'setTimeout is not allowed in loops',
            'var is function-scoped — all callbacks share the same i, which is 3 after loop ends',
            'The loop runs too fast for setTimeout',
            'console.log needs to be called differently inside setTimeout',
          ],
          correct: 1,
          explanation: 'var has function scope, not block scope. All three setTimeout callbacks close over the same i variable. By the time they run (after 1 second), the loop has finished and i===3. Fix: use let instead of var, or wrap in an IIFE to capture i by value.',
        },
      ],
    },
    {
      id: 'js-event-loop',
      title: 'The Event Loop & Async JavaScript',
      duration: '50 min',
      sections: [
        {
          type: 'text',
          content: 'JavaScript is single-threaded — only one thing runs at a time. Yet it handles thousands of concurrent network requests, timers, and user events. The secret is the Event Loop: a mechanism that processes a queue of callbacks while the main thread is idle.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Event Loop — Call Stack, Task Queue, Microtask Queue',
          content: `// JavaScript runtime components:
// Call Stack — where functions execute (LIFO)
// Web APIs — browser provides (setTimeout, fetch, DOM)
// Task Queue (Macro) — setTimeout, setInterval, I/O callbacks
// Microtask Queue — Promise.then(), async/await, queueMicrotask()
// RULE: Microtasks drain completely before next Task runs

console.log('1 - synchronous');

setTimeout(() => console.log('2 - task (macro)'), 0);

Promise.resolve().then(() => console.log('3 - microtask'));

Promise.resolve().then(() => {
  console.log('4 - microtask');
  return Promise.resolve();
}).then(() => console.log('5 - microtask (chained)'));

setTimeout(() => console.log('6 - task (macro)'), 0);

console.log('7 - synchronous');

// Output order:
// 1 - synchronous
// 7 - synchronous
// 3 - microtask
// 4 - microtask
// 5 - microtask (chained)
// 2 - task (macro)
// 6 - task (macro)

// WHY: sync runs first → microtask queue drains fully → next macro task`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Promises — The Foundation of Async',
          content: `// Promise states: pending → fulfilled | rejected
const fetchUser = (id) => new Promise((resolve, reject) => {
  setTimeout(() => {
    if (id > 0) resolve({ id, name: 'Fanny' });
    else reject(new Error('Invalid ID'));
  }, 100);
});

// Promise chaining
fetchUser(1)
  .then(user => fetchPosts(user.id))   // chain — each .then gets previous result
  .then(posts => posts.filter(p => p.published))
  .then(published => console.log(published))
  .catch(err => console.error('Error:', err))  // catches ANY error in chain
  .finally(() => console.log('Done'));          // always runs

// Promise combinators
const [user, settings, notifications] = await Promise.all([
  fetchUser(1),          // all run in parallel
  fetchSettings(1),
  fetchNotifications(1),
]);  // resolves when ALL resolve, rejects if ANY rejects

// Race — resolves/rejects with first settled promise
const result = await Promise.race([
  fetchFromPrimary(),
  fetchFromFallback(),
]);

// allSettled — wait for all, get results regardless of success/failure
const results = await Promise.allSettled([p1, p2, p3]);
results.forEach(r => {
  if (r.status === 'fulfilled') console.log('OK:', r.value);
  else console.log('ERR:', r.reason);
});`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'async/await — Clean Async Code',
          content: `// async functions always return a Promise
// await suspends the function, not the thread

async function loadDashboard(userId) {
  try {
    // Sequential — each waits for previous
    const user = await fetchUser(userId);
    const permissions = await fetchPermissions(user.role);

    // Parallel — both fire at once (faster!)
    const [posts, stats] = await Promise.all([
      fetchUserPosts(userId),
      fetchUserStats(userId),
    ]);

    return { user, permissions, posts, stats };
  } catch (err) {
    // Handles errors from any awaited call
    console.error('Dashboard load failed:', err);
    throw err;  // re-throw to caller
  }
}

// Error handling patterns
async function safeCall(fn) {
  try {
    const result = await fn();
    return [null, result];
  } catch (err) {
    return [err, null];
  }
}

const [err, data] = await safeCall(() => fetchUser(1));
if (err) console.error(err);
else console.log(data);

// Async iterators — process streams chunk by chunk
async function* generateNumbers() {
  for (let i = 0; i < 5; i++) {
    await new Promise(r => setTimeout(r, 100));
    yield i;
  }
}

for await (const num of generateNumbers()) {
  console.log(num);  // 0, 1, 2, 3, 4 (with 100ms delay each)
}`,
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'Event loop: synchronous → microtasks (Promises) → macrotasks (setTimeout). Microtasks drain completely first.',
            'Promises: pending → fulfilled/rejected. Chain with .then(). Use .catch() for errors. .finally() always runs.',
            'Promise.all() = parallel, fails fast. Promise.allSettled() = parallel, never fails. Promise.race() = first wins.',
            'async/await is syntactic sugar over Promises. await suspends current async function, not the whole thread.',
            'Run independent async calls with Promise.all() — don\'t await them sequentially if they don\'t depend on each other.',
          ],
        },
      ],
      exercises: [
        {
          id: 'js-promise-chain',
          title: 'Promise Chain Simulator',
          description: 'Implement a function that takes an array of values and a transform function, and processes them sequentially using a promise chain. Return the final accumulated result.',
          type: 'coding',
          starterCode: `async function sequentialProcess(values, transform) {
  // Process each value with transform() sequentially
  // Each call gets the current value and its index
  // Return array of transformed results

}`,
          testCases: [
            { input: [[1, 2, 3], (v: number) => v * 2], expected: [2, 4, 6] },
            { input: [['a', 'b', 'c'], (v: string) => v.toUpperCase()], expected: ['A', 'B', 'C'] },
          ],
          hints: [
            'Use a for...of loop with await to process sequentially',
            'Collect results in an array as you go',
            'The transform function may or may not be async — use await either way',
          ],
        },
      ],
      quiz: [
        {
          type: 'code_predict',
          question: 'What is the output order?',
          code: `console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');`,
          expected: 'A D C B',
          explanation: 'Synchronous runs first: A, D. Then microtask queue (Promises): C. Then macrotask queue (setTimeout): B. Microtasks always run before the next macrotask.',
        },
        {
          question: 'Which Promise combinator resolves when ALL promises succeed and rejects immediately if ANY promise fails?',
          options: ['Promise.race()', 'Promise.allSettled()', 'Promise.any()', 'Promise.all()'],
          correct: 3,
          explanation: 'Promise.all() resolves with an array of all results when all promises fulfill. If any promise rejects, it immediately rejects with that reason. Use Promise.allSettled() if you want results regardless of failures.',
        },
      ],
    },
  ],
};

export const reactNodeTopic: Topic = {
  id: 'react-node',
  title: 'React & Node.js',
  description: 'Build full-stack JavaScript apps: React for UI, Node/Express for APIs, JWT auth, and REST API design.',
  icon: '⚛️',
  color: 'bg-cyan-500/10',
  textColor: 'text-cyan-400',
  borderColor: 'border-cyan-500/30',
  difficulty: 'Intermediate',
  tags: ['React', 'Node.js', 'Express', 'REST API', 'JWT', 'GraphQL'],
  lessons: [
    {
      id: 'react-hooks',
      title: 'React Hooks & State Management',
      duration: '50 min',
      sections: [
        {
          type: 'text',
          content: 'React Hooks (introduced in React 16.8) let you use state and lifecycle features in functional components. They replaced class components for most use cases. The most important hooks: useState, useEffect, useCallback, useMemo, useRef, and useContext.',
        },
        {
          type: 'code',
          language: 'tsx',
          title: 'Core Hooks — useState, useEffect, useRef',
          content: `import { useState, useEffect, useRef, useCallback, useMemo } from 'react';

// useState — reactive state
function Counter() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  // Functional update — safe when new state depends on old
  const increment = () => setCount(prev => prev + 1);

  return <button onClick={increment}>Count: {count}</button>;
}

// useEffect — side effects (data fetching, subscriptions, DOM)
function UserProfile({ userId }: { userId: number }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;  // cleanup flag

    async function load() {
      setLoading(true);
      const res = await fetch(\`/api/users/\${userId}\`);
      const data = await res.json();
      if (!cancelled) setUser(data);
      if (!cancelled) setLoading(false);
    }

    load();

    return () => { cancelled = true; };  // cleanup on unmount or userId change
  }, [userId]);  // dependency array — re-run when userId changes

  if (loading) return <div>Loading...</div>;
  return <div>{user?.name}</div>;
}

// useCallback — memoize functions to prevent unnecessary re-renders
// useMemo — memoize expensive computations
function ExpensiveList({ items, onSelect }) {
  // Without useMemo: recalculates every render
  const sorted = useMemo(
    () => [...items].sort((a, b) => a.name.localeCompare(b.name)),
    [items]  // only recalculate when items changes
  );

  // Without useCallback: new function reference every render
  const handleSelect = useCallback(
    (id) => onSelect(id),
    [onSelect]  // only recreate when onSelect changes
  );

  return sorted.map(item => (
    <div key={item.id} onClick={() => handleSelect(item.id)}>
      {item.name}
    </div>
  ));
}

// useRef — mutable reference that doesn't trigger re-render
function Timer() {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef<NodeJS.Timer | null>(null);

  const start = () => {
    intervalRef.current = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);
  };

  const stop = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  return <div>{seconds}s <button onClick={start}>Start</button> <button onClick={stop}>Stop</button></div>;
}`,
        },
        {
          type: 'code',
          language: 'tsx',
          title: 'Custom Hooks — Reusable Logic',
          content: `// Custom hooks let you extract and share stateful logic

// useFetch — reusable data fetching
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch(url)
      .then(r => r.json())
      .then(d => { if (!cancelled) { setData(d); setLoading(false); } })
      .catch(e => { if (!cancelled) { setError(e); setLoading(false); } });

    return () => { cancelled = true; };
  }, [url]);

  return { data, loading, error };
}

// Usage
function Posts() {
  const { data, loading, error } = useFetch<Post[]>('/api/posts');
  if (loading) return <Spinner />;
  if (error) return <Error message={error.message} />;
  return <ul>{data?.map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}

// useLocalStorage — persistent state
function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch { return initialValue; }
  });

  const setStoredValue = useCallback((newValue: T) => {
    setValue(newValue);
    localStorage.setItem(key, JSON.stringify(newValue));
  }, [key]);

  return [value, setStoredValue] as const;
}

// useDebounce — delay value updates (search input optimization)
function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}`,
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'useState: local component state. Use functional updates (prev => prev+1) when new state depends on old.',
            'useEffect: runs after render. Return cleanup function to avoid memory leaks. Dependency array controls when it re-runs.',
            'useCallback/useMemo: performance optimization. Don\'t add prematurely — profile first.',
            'useRef: mutable reference for DOM nodes, timers, previous values. Doesn\'t trigger re-renders.',
            'Custom hooks: extract stateful logic into reusable functions. Must start with "use". Can use other hooks inside.',
          ],
        },
      ],
      exercises: [
        {
          id: 'react-debounce',
          title: 'Implement useDebounce Logic',
          description: 'Write a debounce function that delays calling a function until after `wait` milliseconds have elapsed since the last call. Used in React hooks to avoid excessive API calls on keystrokes.',
          type: 'coding',
          starterCode: `function debounce(fn, wait) {
  let timer = null;

  return function(...args) {
    // Clear any existing timer
    // Set a new timer to call fn after wait ms
    // The fn should be called with the correct 'this' context and args

  };
}`,
          testCases: [
            { input: [(x: number) => x * 2, 100, 5], expected: 10 },
            { input: [(s: string) => s.toUpperCase(), 100, 'hello'], expected: 'HELLO' },
          ],
          hints: [
            'clearTimeout(timer) cancels the previous scheduled call',
            'setTimeout(() => fn(...args), wait) schedules the next call',
            'Each call resets the timer — only the last call within the wait window executes',
          ],
        },
      ],
      quiz: [
        {
          type: 'fill_blank',
          question: 'useEffect with an empty dependency array [BLANK] runs only [BLANK] after the initial render.',
          blanks: ['[]', 'once'],
          explanation: 'useEffect(() => { ... }, []) is equivalent to componentDidMount in class components — it runs once after the first render. With no array, it runs after every render. With specific deps, it runs when those deps change.',
        },
        {
          type: 'debug',
          question: 'What is the bug in this useEffect?',
          code: `function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(\`/api/users/\${userId}\`)
      .then(r => r.json())
      .then(setUser);
  }, []);  // ← look here

  return <div>{user?.name}</div>;
}`,
          language: 'jsx',
          options: [
            'setUser should not be called inside a Promise.then()',
            'Missing userId in dependency array — effect won\'t re-run when userId changes',
            'fetch should be wrapped in async/await, not .then()',
            'useState should use useReducer here instead',
          ],
          correct: 1,
          explanation: 'The dependency array is empty [] but the effect uses userId. If userId changes (e.g., user navigates to different profile), the effect won\'t re-run and the stale user data remains. Fix: add userId to deps: useEffect(() => { ... }, [userId]).',
        },
      ],
    },
    {
      id: 'node-express-apis',
      title: 'Node.js, Express & REST API Design',
      duration: '55 min',
      sections: [
        {
          type: 'text',
          content: 'Node.js is a JavaScript runtime built on Chrome\'s V8 engine. It\'s event-driven and non-blocking — perfect for I/O-heavy applications (APIs, real-time apps). Express is the most popular Node.js web framework: minimal, fast, and middleware-driven.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Express — Building a REST API',
          content: `const express = require('express');
const app = express();

// Middleware — functions that run between request and response
app.use(express.json());          // parse JSON bodies
app.use(express.urlencoded({ extended: true }));

// Custom middleware — logging
app.use((req, res, next) => {
  console.log(\`[\${new Date().toISOString()}] \${req.method} \${req.path}\`);
  next();  // pass to next middleware/route
});

// ── ROUTES ─────────────────────────────────────────
// RESTful conventions:
// GET    /users          → list all
// GET    /users/:id      → get one
// POST   /users          → create
// PUT    /users/:id      → replace entire resource
// PATCH  /users/:id      → update partial
// DELETE /users/:id      → delete

const users = new Map();  // in-memory store (use DB in production)

app.get('/users', (req, res) => {
  const { page = 1, limit = 10, sort = 'name' } = req.query;
  const all = [...users.values()];
  const sorted = all.sort((a, b) => a[sort]?.localeCompare(b[sort]));
  const start = (page - 1) * limit;
  res.json({
    data: sorted.slice(start, start + Number(limit)),
    total: all.length,
    page: Number(page),
  });
});

app.get('/users/:id', (req, res) => {
  const user = users.get(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

app.post('/users', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'name and email are required' });
  }
  const id = crypto.randomUUID();
  const user = { id, name, email, createdAt: new Date().toISOString() };
  users.set(id, user);
  res.status(201).json(user);  // 201 Created
});

app.patch('/users/:id', (req, res) => {
  const user = users.get(req.params.id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  const updated = { ...user, ...req.body, id: user.id };  // id can't change
  users.set(user.id, updated);
  res.json(updated);
});

app.delete('/users/:id', (req, res) => {
  if (!users.has(req.params.id)) return res.status(404).json({ error: 'Not found' });
  users.delete(req.params.id);
  res.status(204).send();  // 204 No Content
});

app.listen(3000, () => console.log('API running on :3000'));`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'JWT Authentication Middleware',
          content: `const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const SECRET = process.env.JWT_SECRET;  // never hardcode!

// ── REGISTER ────────────────────────────────────────
app.post('/auth/register', async (req, res) => {
  const { email, password } = req.body;
  const hash = await bcrypt.hash(password, 12);  // 12 salt rounds
  const user = await db.users.create({ email, passwordHash: hash });
  res.status(201).json({ id: user.id, email: user.email });
});

// ── LOGIN ────────────────────────────────────────────
app.post('/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await db.users.findByEmail(email);

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ error: 'Invalid credentials' });
    // Don't say "wrong password" or "user not found" — info leak!
  }

  const accessToken = jwt.sign(
    { sub: user.id, email: user.email, role: user.role },
    SECRET,
    { expiresIn: '15m' }  // short-lived access token
  );
  const refreshToken = jwt.sign(
    { sub: user.id },
    SECRET,
    { expiresIn: '7d' }   // long-lived refresh token
  );

  // httpOnly cookie for refresh token (XSS protection)
  res.cookie('refreshToken', refreshToken, { httpOnly: true, secure: true });
  res.json({ accessToken });
});

// ── AUTH MIDDLEWARE ──────────────────────────────────
function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];  // "Bearer <token>"
  if (!token) return res.status(401).json({ error: 'No token' });

  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}

// ── AUTHORIZATION MIDDLEWARE ─────────────────────────
function authorize(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
}

// Protected route
app.get('/admin/users', authenticate, authorize('admin'), (req, res) => {
  res.json(getAllUsers());
});`,
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'REST HTTP verbs: GET (read), POST (create), PUT (replace), PATCH (partial update), DELETE (delete).',
            'Status codes: 200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 500 Server Error.',
            'JWT: stateless auth token. Sign with secret on login, verify on each request. Short-lived access token + long-lived refresh token.',
            'Never store JWTs in localStorage — XSS risk. Use httpOnly cookies for refresh tokens.',
            'Middleware chain: authenticate → authorize → route handler. Return early on error to stop chain.',
          ],
        },
      ],
      exercises: [
        {
          id: 'node-http-status',
          title: 'HTTP Status Code Classifier',
          description: 'Write a function that takes an HTTP status code and returns a classification object with {category, meaning, isError}.',
          type: 'coding',
          starterCode: `function classifyStatus(code) {
  // Categories: 1xx=Informational, 2xx=Success, 3xx=Redirect, 4xx=ClientError, 5xx=ServerError

}`,
          testCases: [
            { input: [200], expected: { category: '2xx', meaning: 'Success', isError: false } },
            { input: [404], expected: { category: '4xx', meaning: 'Client Error', isError: true } },
            { input: [500], expected: { category: '5xx', meaning: 'Server Error', isError: true } },
            { input: [301], expected: { category: '3xx', meaning: 'Redirect', isError: false } },
          ],
          hints: [
            'Use Math.floor(code / 100) to get the first digit',
            'Map: 1→Informational, 2→Success, 3→Redirect, 4→Client Error, 5→Server Error',
            'isError is true for 4xx and 5xx',
          ],
        },
      ],
      quiz: [
        {
          question: 'Which HTTP status code should a POST /users endpoint return on successful user creation?',
          options: ['200 OK', '201 Created', '204 No Content', '202 Accepted'],
          correct: 1,
          explanation: '201 Created is the correct status for a successful resource creation. 200 OK is for successful reads/updates. 204 No Content is for successful DELETE or update with no body. Returning 200 for creation is technically wrong per REST conventions.',
        },
        {
          type: 'fill_blank',
          question: 'JWT authentication sends the token in the [BLANK] header as "Bearer <token>". On the server, jwt.[BLANK]() checks the signature and expiry.',
          blanks: ['Authorization', 'verify'],
          explanation: 'The Authorization header format is "Bearer <token>". jwt.sign() creates the token on login. jwt.verify() validates it on subsequent requests — it checks the signature against the secret and ensures the token hasn\'t expired.',
        },
      ],
    },
  ],
};
