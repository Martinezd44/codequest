import type { Lesson } from '../../types';

/**
 * Additional React & Node lessons, spread into reactNodeTopic in
 * webdev-expanded.ts. Existing lessons cover Hooks, Express/REST, and Auth.
 */
export const reactNodeExtraLessons: Lesson[] = [
  // ── 1. RENDERING ───────────────────────────────────────────────────────────
  {
    id: 'react-rendering',
    title: 'How React Actually Renders',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Most React bugs that feel mysterious — a list that loses input when you delete a row, a component that will not update, an effect that fires twice — come from not knowing what triggers a render and what React does with the result. Once the model is clear, those bugs become obvious rather than magical.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'What causes a render, and what a render actually is',
        content: `A COMPONENT RE-RENDERS WHEN:
  1. its own state changes           (setState / useReducer dispatch)
  2. its parent re-renders           (regardless of whether props changed!)
  3. a context it consumes changes
  4. a hook it uses triggers an update

  Note #2 — this surprises people. A parent re-rendering re-renders ALL
  children by default. Props being "the same" does not stop it; React
  does not compare props unless you wrap the child in React.memo.

"RENDERING" IS JUST CALLING YOUR FUNCTION.
  It returns a description of UI (React elements — plain objects).
  Nothing has touched the DOM yet.

THE TWO PHASES:
  RENDER phase   call components, build the new element tree, diff it
                 against the previous one. Pure, interruptible, and may
                 be thrown away or run twice.
  COMMIT phase   apply the minimal DOM changes, then run layout effects
                 and effects. Synchronous, never interrupted.

  This is why the render phase MUST be pure — no fetches, no DOM writes,
  no mutating external variables. React may call it twice and discard
  one result. (That is exactly what StrictMode does in development, on
  purpose, to surface impure components.)

STATE UPDATES ARE ASYNCHRONOUS AND BATCHED:
  setCount(count + 1);
  setCount(count + 1);   // both read the SAME stale count -> +1 total
  console.log(count);    // still the OLD value

  setCount(c => c + 1);
  setCount(c => c + 1);  // functional updates queue -> +2 total ✓`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Reconciliation and why keys matter',
        content: `// React diffs the new tree against the old one using two assumptions:
//   1. Different element TYPES produce different trees -> destroy and rebuild
//   2. Keys tell React which children are "the same thing" across renders

// ✗ INDEX AS KEY — the classic bug
{todos.map((todo, i) => <TodoRow key={i} todo={todo} />)}
//
// Delete the first of three todos:
//   before: key0=Buy milk  key1=Walk dog  key2=Pay rent
//   after:  key0=Walk dog  key1=Pay rent
// React sees "key0 still exists, its props changed" and REUSES that
// component instance — including any internal state. Text typed into
// row 0 now belongs to a different todo. Checkboxes shift. Focus jumps.

// ✓ STABLE IDENTITY AS KEY
{todos.map(todo => <TodoRow key={todo.id} todo={todo} />)}
// React now sees key "buy-milk" disappeared, unmounts exactly that row,
// and leaves the others untouched.

// Index keys are only safe when the list is static — never reordered,
// filtered, inserted into, or deleted from — and items hold no state.

// ── KEY AS A DELIBERATE RESET TOOL ──────────────────────────────
// Changing a key destroys and recreates the component, resetting state.
// That is often exactly what you want:
<ProfileForm key={userId} user={user} />
// Switching users gives a genuinely fresh form instead of leaking the
// previous user's half-typed values.

// ── CONDITIONAL RENDERING GOTCHA ────────────────────────────────
{items.length && <List items={items} />}   // ✗ renders literal "0"!
{items.length > 0 && <List items={items} />} // ✓ boolean, renders nothing`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Effects — the rules that prevent most bugs',
        content: `// An effect synchronizes your component with something OUTSIDE React:
// a subscription, a timer, the document title, a network request.
// It is NOT "code that runs after render" — that framing causes bugs.

useEffect(() => {
  const socket = connect(roomId);         // set up
  socket.on('message', onMessage);
  return () => socket.disconnect();       // ALWAYS clean up
}, [roomId]);                             // re-run when roomId changes

// THE DEPENDENCY ARRAY IS NOT OPTIONAL ADVICE.
//   []          run once on mount, clean up on unmount
//   [a, b]      re-run whenever a or b changes (Object.is comparison)
//   omitted     run after EVERY render (rarely what you want)
// Lying about dependencies to "stop it re-running" causes stale closures:
// the effect captures old values forever and silently uses them.

// ⚠ OBJECTS AND FUNCTIONS AS DEPS RE-RUN EVERY TIME
useEffect(() => { ... }, [{ id: 1 }]);   // new object each render -> infinite
useEffect(() => { ... }, [user.id]);      // ✓ compare a primitive

// ── YOU OFTEN DO NOT NEED AN EFFECT ─────────────────────────────
// ✗ deriving state from props with an effect
const [full, setFull] = useState('');
useEffect(() => { setFull(first + ' ' + last); }, [first, last]);
// two renders, and a frame where full is stale

// ✓ just compute during render
const full = first + ' ' + last;

// ✗ an effect to respond to a user event
// ✓ put that logic in the event handler where it belongs

// Effects are for SYNCHRONIZING WITH EXTERNAL SYSTEMS. If nothing outside
// React is involved, you probably do not need one.`,
      },
      {
        type: 'warning',
        title: 'StrictMode double-invokes on purpose',
        content: 'In development, React 18+ calls your component function twice and mounts/unmounts/remounts effects once. It is not a bug — it is a detector. If your component breaks under it, it has an impurity or a missing cleanup that would eventually cause a real production bug.',
      },
      {
        type: 'tip',
        title: 'The question to ask when state will not update',
        content: 'Ask "did I mutate instead of replace?" `items.push(x); setItems(items)` passes the SAME array reference, so Object.is says nothing changed and React skips the render. Always create a new reference: `setItems([...items, x])`.',
      },
      {
        type: 'keypoints',
        items: [
          'A component re-renders on its own state change, a parent render, or a context change — props are not compared by default.',
          'Render is pure and may run twice; commit applies DOM changes and runs effects.',
          'State updates are batched and async — use the functional form when the next value depends on the previous.',
          'Keys identify elements across renders; index keys corrupt state in lists that change.',
          'Changing a key is a deliberate way to reset a component.',
          'Effects synchronize with external systems and must clean up; never lie about dependencies.',
          'Do not use an effect to derive state — compute it during render.',
        ],
      },
    ],
    exercises: [
      {
        id: 'react-render-ex1',
        title: 'Batched Updates vs Functional Updates',
        description: 'Model React state batching. applyUpdates(initial, updates) takes a starting value and an array where each entry is either a NUMBER (a direct setState(value), which ignores anything queued before it) or a FUNCTION (a functional update, applied to the running value). Return the final value. This is exactly why setCount(count+1) twice adds 1 but setCount(c=>c+1) twice adds 2.',
        type: 'coding',
        starterCode: `function applyUpdates(initial, updates) {
  // number  -> replaces the pending value outright
  // function -> receives the current pending value and returns the next
}`,
        solution: `function applyUpdates(initial, updates) {
  let value = initial;
  for (const u of updates) {
    value = typeof u === 'function' ? u(value) : u;
  }
  return value;
}`,
        testCases: [
          { input: [0, [1, 1]], expected: 1, label: 'Two direct sets of the same stale value = 1' },
          {
            input: [0, [(c: number) => c + 1, (c: number) => c + 1]],
            expected: 2,
            label: 'Two functional updates = 2',
          },
          {
            input: [5, [(c: number) => c * 2, 100, (c: number) => c + 1]],
            expected: 101,
            label: 'A direct set discards earlier queued work',
          },
          { input: [7, []], expected: 7, label: 'No updates' },
        ],
        hints: [
          'Keep a running value and fold each update into it.',
          'typeof u === "function" distinguishes the two forms.',
          'A direct value simply overwrites — that is the stale-closure bug in miniature.',
        ],
      },
      {
        id: 'react-render-ex2',
        title: 'Why Index Keys Corrupt State',
        description: 'Show what React sees when a list changes. reconcile(before, after) takes two arrays of { key, value } and returns { reused, mounted, unmounted } — arrays of keys. A key present in both is reused (React keeps the existing component instance and its state, even if value changed), a key only in after is mounted, and a key only in before is unmounted. Preserve the order each key appears in the array being scanned.',
        type: 'coding',
        starterCode: `function reconcile(before, after) {
  // reused:    keys in both
  // mounted:   keys only in after
  // unmounted: keys only in before
}`,
        solution: `function reconcile(before, after) {
  const beforeKeys = new Set(before.map(n => n.key));
  const afterKeys = new Set(after.map(n => n.key));

  return {
    reused: after.filter(n => beforeKeys.has(n.key)).map(n => n.key),
    mounted: after.filter(n => !beforeKeys.has(n.key)).map(n => n.key),
    unmounted: before.filter(n => !afterKeys.has(n.key)).map(n => n.key),
  };
}`,
        testCases: [
          {
            input: [
              [{ key: 0, value: 'Buy milk' }, { key: 1, value: 'Walk dog' }],
              [{ key: 0, value: 'Walk dog' }],
            ],
            expected: { reused: [0], mounted: [], unmounted: [1] },
            label: 'Index keys: row 0 is REUSED with different data — the bug',
          },
          {
            input: [
              [{ key: 'milk', value: 'Buy milk' }, { key: 'dog', value: 'Walk dog' }],
              [{ key: 'dog', value: 'Walk dog' }],
            ],
            expected: { reused: ['dog'], mounted: [], unmounted: ['milk'] },
            label: 'Stable keys: the right row unmounts',
          },
          {
            input: [[], [{ key: 'a', value: 'x' }]],
            expected: { reused: [], mounted: ['a'], unmounted: [] },
            label: 'First render mounts everything',
          },
        ],
        hints: [
          'Build a Set of keys for each side first.',
          'reused and mounted are derived by scanning `after`; unmounted by scanning `before`.',
          'Compare the two test cases — same data change, completely different outcome.',
        ],
      },
    ],
    quiz: [
      {
        type: 'code_predict',
        question: 'Starting from count = 0, what is count after this click handler runs?',
        code: `function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}`,
        expected: '1',
        explanation: 'All three calls close over the same render\'s count (0), so each queues "set to 1". Batching applies them in order and the result is 1. The functional form setCount(c => c + 1) queues transformations instead and would give 3.',
      },
      {
        question: 'Why does using the array index as a key break a list you can delete from?',
        options: [
          'Indexes are numbers and keys must be strings',
          'After a delete the indexes shift, so React matches a key to a different item and reuses that component instance — carrying its state onto the wrong row',
          'It makes rendering slower',
          'React throws an error for duplicate indexes',
        ],
        correct: 1,
        explanation: 'Keys tell React which element is "the same thing" between renders. When indexes shift, key 0 now refers to what used to be item 1, so React reuses the existing instance and its internal state — text in inputs, checkbox state, and focus end up attached to the wrong item.',
      },
      {
        type: 'fill_blank',
        question: 'The [BLANK] phase is pure and may run twice; the [BLANK] phase applies DOM changes and runs effects. That is why fetches must never happen during rendering.',
        blanks: ['render', 'commit'],
        explanation: 'React may call your component function and discard the result (concurrent rendering, StrictMode). Anything with a side effect must live in the commit phase — in an effect or an event handler — or it will run at unpredictable times.',
      },
      {
        type: 'debug',
        question: 'This effect runs forever. Why?',
        code: `function UserList({ userIds }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers(userIds).then(setUsers);
  }, [userIds, users]);

  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}`,
        options: [
          'fetchUsers should be wrapped in useCallback',
          '`users` is in the dependency array, but the effect SETS users — every run schedules the next one',
          'useState should be initialised to null',
          'The key should be the array index',
        ],
        correct: 1,
        explanation: 'The effect writes to state it also depends on: fetch → setUsers → new users reference → effect re-runs → fetch again. Remove `users` from the deps. (`userIds` is also suspect — if the parent passes a new array literal each render, that alone re-triggers it; depend on a primitive or memoize it.)',
      },
    ],
  },

  // ── 2. PERFORMANCE ─────────────────────────────────────────────────────────
  {
    id: 'react-performance',
    title: 'React Performance — Measure, Then Optimize',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'React is fast by default. Most performance work in React codebases is unnecessary, actively harmful, or both — memoizing everything adds comparison cost and complexity while fixing nothing. The skill is diagnosing what is actually slow, then applying the narrow fix. "How would you debug a slow React app?" is a very common senior interview question, and the correct first answer is "profile it".',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Diagnose before you optimize',
        content: `THE THREE THINGS THAT ARE ACTUALLY SLOW:

  1. TOO MANY RE-RENDERS
     A context or top-level state change re-rendering a large tree.
     Symptom: typing in one input lags the whole page.

  2. EXPENSIVE WORK INSIDE A RENDER
     Sorting 10k rows, formatting dates in a loop, parsing on every keystroke.
     Symptom: one interaction is slow, consistently.

  3. TOO MANY DOM NODES
     Rendering 5,000 rows at once. No amount of memoization fixes this —
     the browser itself is the bottleneck.
     Symptom: scrolling stutters; the page is slow even when idle.

HOW TO TELL WHICH:
  React DevTools Profiler — record an interaction, look at the flamegraph.
    • Wide bars           = one component doing expensive work  (case 2)
    • Many components     = over-rendering                       (case 1)
    • "Why did this render?" tells you which prop or state changed.
  Highlight updates (DevTools setting) — flashes every re-rendering
    component. If the whole page flashes on one keystroke, that is case 1.
  Browser Performance tab — scripting vs rendering vs painting time.

⚠ ALWAYS PROFILE A PRODUCTION BUILD. Development React is intentionally
  much slower (extra checks, StrictMode double-rendering). Optimizing
  against dev numbers means optimizing noise.`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'The memoization tools — and when they do nothing',
        content: `// React.memo — skip re-rendering when props are shallow-equal
const Row = React.memo(function Row({ item, onSelect }) {
  return <li onClick={() => onSelect(item.id)}>{item.name}</li>;
});

// ⚠ React.memo is DEFEATED by a new prop reference every render:
function List({ items }) {
  return items.map(item =>
    <Row key={item.id} item={item} onSelect={id => select(id)} />
  );      // ^ brand-new function each render -> memo always sees a change
}

// ✓ Give it a stable reference
const handleSelect = useCallback(id => select(id), []);

// useMemo — cache an expensive COMPUTATION
const sorted = useMemo(
  () => hugeList.slice().sort((a, b) => a.rank - b.rank),
  [hugeList]
);

// useCallback — cache a FUNCTION identity
// (useCallback(fn, deps) is just useMemo(() => fn, deps))

// ── WHEN MEMOIZATION IS POINTLESS OR HARMFUL ────────────────────
// ✗ useMemo for something trivial — the memo costs more than the work
const doubled = useMemo(() => count * 2, [count]);   // just write count * 2

// ✗ React.memo on a component whose props change every render anyway
// ✗ useCallback for a handler passed to a plain <button>
//   (DOM elements are not memoized components; the identity is irrelevant)

// Each memo hook stores a value and compares dependencies on EVERY render.
// Applied everywhere, that overhead exceeds the re-renders it prevents —
// and it makes the code meaningfully harder to read.`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'The structural fixes that actually work',
        content: `// 1. MOVE STATE DOWN — the single most effective fix.
// ✗ typing re-renders the entire page
function Page() {
  const [query, setQuery] = useState('');
  return (<>
    <input value={query} onChange={e => setQuery(e.target.value)} />
    <ExpensiveDashboard />      {/* re-renders on every keystroke! */}
  </>);
}
// ✓ isolate the state in the component that needs it
function SearchBox() {
  const [query, setQuery] = useState('');
  return <input value={query} onChange={e => setQuery(e.target.value)} />;
}
function Page() {
  return (<><SearchBox /><ExpensiveDashboard /></>);
}   // no memo needed — ExpensiveDashboard simply is not re-rendered

// 2. CHILDREN AS PROPS — content passed as children does not re-render
//    when the wrapper's own state changes.
function Wrapper({ children }) {
  const [open, setOpen] = useState(false);
  return <div>{open && children}</div>;
}
<Wrapper><ExpensiveTree /></Wrapper>   // ExpensiveTree stays put

// 3. SPLIT CONTEXTS — every consumer re-renders when ANY context value
//    changes. A single { user, theme, cart } context re-renders the whole
//    app when the cart updates. Separate them.

// 4. VIRTUALIZE LONG LISTS — render only visible rows.
//    10,000 rows -> ~20 DOM nodes. The only real fix for case 3.

// 5. DEBOUNCE expensive reactions to typing (search, validation).

// 6. CODE-SPLIT heavy routes and components:
const Editor = lazy(() => import('./MonacoEditor'));
<Suspense fallback={<Spinner />}><Editor /></Suspense>`,
      },
      {
        type: 'warning',
        title: 'Premature memoization is a real cost',
        content: 'Wrapping everything in useMemo/useCallback adds dependency arrays that go stale, obscures the actual data flow, and adds comparison work on every render. Measure first; a component that renders in 0.3ms does not need optimizing no matter how often it renders.',
      },
      {
        type: 'tip',
        title: 'Answering "the app feels slow, what do you do?"',
        content: '"First I would profile a production build with the React DevTools Profiler to see whether it is too many re-renders, expensive work in one component, or too many DOM nodes — the fix is completely different for each. Then I would try moving state down before reaching for memoization."',
      },
      {
        type: 'keypoints',
        items: [
          'Profile a production build first; dev builds are deliberately slower.',
          'Three distinct causes: over-rendering, expensive render work, too many DOM nodes.',
          'React.memo is defeated by inline functions and object literals in props.',
          'Moving state down is usually better than memoizing — the render never happens at all.',
          'Passing content as children keeps it from re-rendering with the wrapper state.',
          'Split contexts: every consumer re-renders when any part of the value changes.',
          'Virtualization is the only real fix for thousands of rows.',
        ],
      },
    ],
    exercises: [
      {
        id: 'react-perf-ex1',
        title: 'Shallow Compare (Implement React.memo)',
        description: 'React.memo skips a re-render when props are shallow-equal. Implement shouldSkipRender(prevProps, nextProps) returning true when every key matches by reference (Object.is) and both have the same set of keys. Returning true means "props are equal, skip the render". Note how an inline function or object literal always produces false.',
        type: 'coding',
        starterCode: `function shouldSkipRender(prevProps, nextProps) {
  // true when both objects have the same keys and every value is Object.is-equal
}`,
        solution: `function shouldSkipRender(prevProps, nextProps) {
  const prevKeys = Object.keys(prevProps);
  const nextKeys = Object.keys(nextProps);
  if (prevKeys.length !== nextKeys.length) return false;
  return prevKeys.every(k =>
    Object.prototype.hasOwnProperty.call(nextProps, k) &&
    Object.is(prevProps[k], nextProps[k])
  );
}`,
        testCases: [
          { input: [{ id: 1, name: 'a' }, { id: 1, name: 'a' }], expected: true, label: 'Primitives equal — skip' },
          { input: [{ id: 1 }, { id: 2 }], expected: false, label: 'Changed value — render' },
          { input: [{ a: 1 }, { a: 1, b: 2 }], expected: false, label: 'Extra prop — render' },
          {
            input: [{ style: { color: 'red' } }, { style: { color: 'red' } }],
            expected: false,
            label: 'New object literal — memo defeated even though it looks equal',
          },
        ],
        hints: [
          'Compare key COUNT first, then every key.',
          'Object.is is the comparison React uses — reference equality for objects.',
          'The last test is the whole lesson: identical-looking objects are different references.',
        ],
      },
      {
        id: 'react-perf-ex2',
        title: 'Virtualize a Long List',
        description: 'Windowing renders only visible rows. visibleRange(totalItems, itemHeight, viewportHeight, scrollTop, overscan) returns { start, end } — the indices to render, where end is EXCLUSIVE. start is the first visible index minus overscan (clamped to 0); end is the last visible index plus overscan (clamped to totalItems). This is how 10,000 rows become ~20 DOM nodes.',
        type: 'coding',
        starterCode: `function visibleRange(totalItems, itemHeight, viewportHeight, scrollTop, overscan) {
  // first visible = floor(scrollTop / itemHeight)
  // how many fit  = ceil(viewportHeight / itemHeight)
  // pad by overscan on both sides and clamp to [0, totalItems]
}`,
        solution: `function visibleRange(totalItems, itemHeight, viewportHeight, scrollTop, overscan) {
  const firstVisible = Math.floor(scrollTop / itemHeight);
  const visibleCount = Math.ceil(viewportHeight / itemHeight);
  const start = Math.max(0, firstVisible - overscan);
  const end = Math.min(totalItems, firstVisible + visibleCount + overscan);
  return { start, end };
}`,
        testCases: [
          {
            input: [1000, 50, 500, 0, 2],
            expected: { start: 0, end: 12 },
            label: 'At the top: 10 visible + 2 overscan',
          },
          {
            input: [1000, 50, 500, 500, 2],
            expected: { start: 8, end: 22 },
            label: 'Scrolled to row 10',
          },
          {
            input: [8, 50, 500, 0, 2],
            expected: { start: 0, end: 8 },
            label: 'Short list clamps end to totalItems',
          },
          {
            input: [1000, 50, 500, 100, 0],
            expected: { start: 2, end: 12 },
            label: 'No overscan',
          },
        ],
        hints: [
          'floor for the first visible index, ceil for how many fit.',
          'Clamp start with Math.max(0, ...) and end with Math.min(totalItems, ...).',
          'end is exclusive, so it is firstVisible + visibleCount + overscan.',
        ],
      },
    ],
    quiz: [
      {
        question: 'A component is wrapped in React.memo but still re-renders every time. What is the most likely cause?',
        options: [
          'React.memo only works on class components',
          'A prop is a new reference each render — an inline arrow function or object literal — so the shallow comparison always fails',
          'The component has internal state',
          'memo requires a custom comparison function',
        ],
        correct: 1,
        explanation: 'memo does a shallow prop comparison. `onClick={() => f(id)}` or `style={{ color: "red" }}` creates a brand-new reference on every parent render, so the comparison always reports a change. Stabilise them with useCallback/useMemo — or restructure so the parent does not re-render.',
      },
      {
        question: 'Typing in a search box lags because the whole page re-renders. What is the best FIRST fix?',
        options: [
          'Wrap every other component in React.memo',
          'Move the input\'s state into a small dedicated component so the expensive siblings never re-render',
          'Add useMemo to every computed value',
          'Switch to a class component',
        ],
        correct: 1,
        explanation: 'Moving state down means the expensive components are not re-rendered at all — strictly better than memoizing, which still runs comparisons and adds complexity. Reach for memo only when a component genuinely must re-render often and its own render is measurably expensive.',
      },
      {
        type: 'fill_blank',
        question: 'Always profile a [BLANK] build, because development React is deliberately slower. For a list of 10,000 rows the only real fix is [BLANK], which renders just the visible window.',
        blanks: ['production', 'virtualization'],
        explanation: 'Dev builds add validation, warnings, and StrictMode double-rendering, so their numbers are noise. With thousands of DOM nodes the browser itself is the bottleneck — memoization cannot help, but rendering only ~20 visible rows can.',
      },
      {
        question: 'Why can a single context holding `{ user, theme, cart }` hurt performance?',
        options: [
          'Contexts are always slow',
          'Every consumer re-renders when ANY part of the value changes — a cart update re-renders components that only read the theme',
          'Context values cannot be objects',
          'It prevents code splitting',
        ],
        correct: 1,
        explanation: 'Context does not do partial subscriptions: consumers re-render whenever the provided value changes identity. Splitting into separate contexts means a cart update only re-renders cart consumers.',
      },
    ],
  },

  // ── 3. DATA FETCHING ───────────────────────────────────────────────────────
  {
    id: 'react-data-fetching',
    title: 'Data Fetching & Server State',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Server state is fundamentally different from UI state: it lives somewhere else, it can be stale, it can fail, and several components may want it at once. Treating it like ordinary useState is the source of an entire family of bugs — race conditions, missing loading states, memory leaks, and duplicate requests. This is the most common source of real bugs in React apps.',
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Every state a request can be in',
        content: `// ✗ The version almost everyone writes first
function Profile({ userId }) {
  const [user, setUser] = useState(null);
  useEffect(() => {
    fetch(\`/api/users/\${userId}\`).then(r => r.json()).then(setUser);
  }, [userId]);
  return <div>{user.name}</div>;   // 💥 crashes on the first render
}
// Missing: loading, error, empty, the race condition, and cleanup.

// ✓ Handling all four states
function Profile({ userId }) {
  const [state, setState] = useState({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;                    // the race-condition guard
    setState({ status: 'loading' });

    fetch(\`/api/users/\${userId}\`)
      .then(async res => {
        // fetch does NOT reject on 404/500 — you must check yourself
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        return res.json();
      })
      .then(data => { if (!cancelled) setState({ status: 'success', data }); })
      .catch(err => { if (!cancelled) setState({ status: 'error', error: err }); });

    return () => { cancelled = true; };       // ignore a stale response
  }, [userId]);

  if (state.status === 'loading') return <Spinner />;
  if (state.status === 'error')   return <Error msg={state.error.message} />;
  if (!state.data)                return <Empty />;
  return <div>{state.data.name}</div>;
}

// THE RACE CONDITION, concretely:
//   userId changes 1 -> 2 quickly.
//   Request 1 is slow, request 2 is fast.
//   Without the guard, request 1 resolves LAST and overwrites user 2's
//   data with user 1's. The UI now shows the wrong person, with no error.
// AbortController is the stronger version — it cancels the request itself:
//   const ctrl = new AbortController();
//   fetch(url, { signal: ctrl.signal });
//   return () => ctrl.abort();`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Why a caching library is the real answer',
        content: `// Hand-rolled fetching gives every component its own copy of the data,
// its own request, and no sharing. Three components needing the user
// means three identical network calls.

// React Query / SWR solve this properly:
function Profile({ userId }) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['user', userId],          // the cache identity
    queryFn: () => fetchUser(userId),
    staleTime: 60_000,                   // trust it for 60s without refetch
  });

  if (isLoading) return <Spinner />;
  if (error) return <Error error={error} />;
  return <div>{data.name}</div>;
}
// You get, for free: deduplication (10 components -> 1 request), caching,
// background refetch, retry with backoff, cancellation, and refetch on
// window focus / reconnect.

// OPTIMISTIC UPDATES — show the result before the server confirms
const mutation = useMutation({
  mutationFn: toggleLike,
  onMutate: async (postId) => {
    await queryClient.cancelQueries({ queryKey: ['post', postId] });
    const previous = queryClient.getQueryData(['post', postId]);
    queryClient.setQueryData(['post', postId], p => ({ ...p, liked: !p.liked }));
    return { previous };                  // remembered for rollback
  },
  onError: (err, postId, context) => {
    queryClient.setQueryData(['post', postId], context.previous);  // roll back
  },
  onSettled: (data, err, postId) => {
    queryClient.invalidateQueries({ queryKey: ['post', postId] }); // resync
  },
});
// The like button feels instant, and reverts honestly if the server refuses.

// SERVER COMPONENTS (Next.js App Router) remove the problem entirely for
// initial data — fetch on the server, no loading state, no waterfall:
async function Profile({ userId }) {          // a Server Component
  const user = await db.users.findById(userId);
  return <div>{user.name}</div>;
}`,
      },
      {
        type: 'warning',
        title: 'fetch does not throw on HTTP errors',
        content: 'A 404 or 500 still resolves the promise — only network failures reject. Without an explicit `if (!res.ok) throw` you will call res.json() on an error page, get a confusing parse error, and land in the wrong branch. This catches nearly everyone at least once.',
      },
      {
        type: 'tip',
        title: 'Waterfalls are the other silent performance killer',
        content: 'A component that fetches, renders a child, which then fetches, serialises the requests. Check the network tab for a staircase pattern. Fix by hoisting the requests and running them with Promise.all, or by fetching on the server.',
      },
      {
        type: 'keypoints',
        items: [
          'Every request has four states: loading, error, empty, and success — handle all of them.',
          'fetch only rejects on network failure; check res.ok for HTTP errors yourself.',
          'Guard against races with a cancelled flag or AbortController, or a slow earlier response can overwrite newer data.',
          'Server state is shared, cacheable, and can go stale — it is not ordinary useState.',
          'React Query/SWR give deduplication, caching, retries, and background refetch for free.',
          'Optimistic updates need a rollback path and a resync on settle.',
          'Sequential parent→child fetching creates waterfalls; parallelise or fetch on the server.',
        ],
      },
    ],
    exercises: [
      {
        id: 'react-fetch-ex1',
        title: 'Prevent the Stale-Response Race',
        description: 'Model the race condition. resolveRequests(events) takes events like { id, requestKey, cancelled } in RESOLUTION order and returns the requestKey that ends up displayed, applying the rule "ignore a response whose request was cancelled". Return null if every response was cancelled or there are none. This is the `let cancelled = true` cleanup in miniature.',
        type: 'coding',
        starterCode: `function resolveRequests(events) {
  // Walk resolutions in order; a cancelled response must not overwrite state.
  // Return the last non-cancelled requestKey, or null.
}`,
        solution: `function resolveRequests(events) {
  let displayed = null;
  for (const e of events) {
    if (!e.cancelled) displayed = e.requestKey;
  }
  return displayed;
}`,
        testCases: [
          {
            input: [[
              { id: 2, requestKey: 'user-2', cancelled: false },
              { id: 1, requestKey: 'user-1', cancelled: true },
            ]],
            expected: 'user-2',
            label: 'Slow stale response is ignored — the fix working',
          },
          {
            input: [[
              { id: 2, requestKey: 'user-2', cancelled: false },
              { id: 1, requestKey: 'user-1', cancelled: false },
            ]],
            expected: 'user-1',
            label: 'Without cancellation the stale response wins — the bug',
          },
          { input: [[]], expected: null, label: 'No requests' },
          {
            input: [[{ id: 1, requestKey: 'user-1', cancelled: true }]],
            expected: null,
            label: 'All cancelled',
          },
        ],
        hints: [
          'Walk the events in the given (resolution) order.',
          'Only a non-cancelled response updates what is displayed.',
          'Compare tests 1 and 2 — same timing, different outcome.',
        ],
      },
      {
        id: 'react-fetch-ex2',
        title: 'Request Deduplication',
        description: 'Implement what React Query does for you. dedupeRequests(calls) takes calls like { key, time } in chronological order and returns the keys that would actually hit the network, given that a request is deduplicated if an identical key was already requested within the last 1000ms. Later calls outside that window fetch again.',
        type: 'coding',
        starterCode: `function dedupeRequests(calls) {
  // Track the last fetch time per key; skip if within 1000ms of it.
}`,
        solution: `function dedupeRequests(calls) {
  const lastFetched = new Map();
  const fetched = [];
  for (const call of calls) {
    const last = lastFetched.get(call.key);
    if (last === undefined || call.time - last >= 1000) {
      fetched.push(call.key);
      lastFetched.set(call.key, call.time);
    }
  }
  return fetched;
}`,
        testCases: [
          {
            input: [[
              { key: 'user-1', time: 0 },
              { key: 'user-1', time: 100 },
              { key: 'user-1', time: 200 },
            ]],
            expected: ['user-1'],
            label: 'Three components, one request',
          },
          {
            input: [[
              { key: 'user-1', time: 0 },
              { key: 'user-2', time: 50 },
            ]],
            expected: ['user-1', 'user-2'],
            label: 'Different keys both fetch',
          },
          {
            input: [[
              { key: 'user-1', time: 0 },
              { key: 'user-1', time: 1500 },
            ]],
            expected: ['user-1', 'user-1'],
            label: 'Outside the window, fetch again',
          },
          { input: [[]], expected: [], label: 'No calls' },
        ],
        hints: [
          'A Map from key to the time it was last actually fetched.',
          'Only update that time when you genuinely fetch.',
          '>= 1000 means exactly 1000ms later is a new fetch.',
        ],
      },
    ],
    quiz: [
      {
        question: 'A user clicks quickly between profiles and briefly sees the WRONG profile. What is happening?',
        options: [
          'The server is returning bad data',
          'A race condition — an earlier slow request resolves after a later fast one and overwrites the newer data',
          'React is batching the updates incorrectly',
          'The component needs React.memo',
        ],
        correct: 1,
        explanation: 'Responses arrive in whatever order the network delivers them, not the order requested. Without a cancelled flag or AbortController in the effect cleanup, a stale response can land last and win. This is why the cleanup function is not optional.',
      },
      {
        question: 'Why does `fetch("/api/users/999")` returning 404 NOT go into your .catch()?',
        options: [
          'It does — 404s always reject',
          'fetch only rejects on network failure; any HTTP response including 404 and 500 resolves, so you must check res.ok yourself',
          'You need to await the response first',
          'Only 500s reject',
        ],
        correct: 1,
        explanation: 'From fetch\'s perspective a 404 is a successful round trip — the server answered. The promise rejects only when the request could not be made at all (DNS failure, offline, CORS). Always check `if (!res.ok) throw new Error(...)` before parsing.',
      },
      {
        type: 'fill_blank',
        question: 'The effect cleanup sets a [BLANK] flag so a stale response cannot overwrite newer data. A library like React Query [BLANK] identical concurrent requests so ten components share one network call.',
        blanks: ['cancelled', 'deduplicates'],
        explanation: 'The flag makes the late response a no-op rather than a corruption. Deduplication keys requests by their queryKey, so simultaneous requests for the same key are collapsed into one and the result is shared.',
      },
      {
        question: 'What is an optimistic update, and what must it always include?',
        options: [
          'Fetching data before it is needed; it needs a cache',
          'Updating the UI before the server confirms, so it feels instant — it must include a rollback path if the request fails',
          'Retrying a failed request automatically',
          'Loading data on the server instead of the client',
        ],
        correct: 1,
        explanation: 'You apply the expected result immediately (the like button fills in instantly), then reconcile. Without storing the previous value and restoring it on error, a failed request leaves the UI permanently showing something that never happened.',
      },
    ],
  },

  // ── 4. FORMS ───────────────────────────────────────────────────────────────
  {
    id: 'react-forms',
    title: 'Forms, Validation & Accessibility',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Forms are where most real user interaction happens, and where accessibility is most often broken. A form that works with a mouse but not a keyboard, or that shows a red border with no text, excludes real people — and in many contexts creates legal exposure. Getting forms right is unglamorous and disproportionately valuable.',
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Controlled vs uncontrolled',
        content: `// CONTROLLED — React state is the source of truth
const [email, setEmail] = useState('');
<input value={email} onChange={e => setEmail(e.target.value)} />
// + validate/format as they type, disable submit, drive other UI
// - re-renders on every keystroke (fine for small forms)

// UNCONTROLLED — the DOM holds the value; you read it on submit
const emailRef = useRef(null);
<input ref={emailRef} defaultValue="" />
// read with emailRef.current.value
// + no re-render per keystroke; ideal for large or simple forms
// - cannot easily react to changes as they happen

// ⚠ NEVER SWITCH BETWEEN THEM
<input value={value ?? ''} />        // ✓ always a string
<input value={maybeUndefined} />     // ✗ undefined -> uncontrolled ->
                                     //   React warns and behaviour breaks

// A form library (React Hook Form, Formik) is worth it once you have
// several fields: uncontrolled by default for speed, with validation,
// touched/dirty tracking, and error state handled for you.

// PREVENT THE DEFAULT SUBMIT — or the page reloads and state is lost
<form onSubmit={e => { e.preventDefault(); save(); }}>
// Keep a real <form> with a real submit button: you get Enter-to-submit,
// browser autofill, and correct semantics for screen readers for free.`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Validation that respects the user',
        content: `// WHEN to validate matters as much as WHAT you validate.
//   on every keystroke  -> shouts "invalid email" at "f"
//   on blur             -> ✓ they finished the field
//   on submit           -> ✓ catch everything, focus the first error
//   after first error   -> then live-validate THAT field so they see it fix

const [errors, setErrors] = useState({});
const [touched, setTouched] = useState({});

function validate(values) {
  const e = {};
  if (!values.email.trim()) e.email = 'Email is required';
  else if (!values.email.includes('@')) e.email = 'Enter a valid email address';
  if (values.password.length < 8) e.password = 'Use at least 8 characters';
  if (values.password !== values.confirm) e.confirm = 'Passwords do not match';
  return e;
}
// Show an error only once the field is touched OR a submit was attempted.

// ⚠ CLIENT VALIDATION IS UX, NOT SECURITY.
// It is trivially bypassed with devtools or curl. The server MUST
// re-validate everything. Client-side checks exist to give fast feedback,
// not to protect your data.

// WRITE ERRORS THAT SAY WHAT TO DO:
//  ✗ "Invalid input"          ✗ "Error in field 3"
//  ✓ "Password must be at least 8 characters"
//  ✓ "That email is already registered — sign in instead?"`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Accessibility — the parts people skip',
        content: `// ✗ INACCESSIBLE — a placeholder is not a label. It vanishes on typing,
//   is unreadable to many screen readers, and fails contrast checks.
<input placeholder="Email" className={error ? 'border-red' : ''} />
{error && <span className="text-red">{error}</span>}
// A blind or colourblind user gets: an unlabelled box, and no way to know
// it is invalid.

// ✓ ACCESSIBLE
<label htmlFor="email">Email address</label>
<input
  id="email"                        // matches htmlFor — clicking the label
                                    // focuses the input
  type="email"                      // correct mobile keyboard + browser hints
  autoComplete="email"              // let password managers work
  value={email}
  onChange={...}
  aria-invalid={!!error}            // announces "invalid" to screen readers
  aria-describedby={error ? 'email-error' : undefined}
/>
{error && (
  <span id="email-error" role="alert">   {/* role="alert" announces it */}
    {error}
  </span>
)}

// THE NON-NEGOTIABLES
//  • Every input has a real <label> (or aria-label if visually hidden)
//  • Never signal state with colour alone — pair it with text or an icon
//  • Everything reachable and operable by keyboard; visible focus ring
//  • Do not remove outline: none without providing another focus indicator
//  • On failed submit, move focus to the first invalid field
//  • Use <button type="button"> for non-submit buttons inside a form,
//    or they submit it

// TEST IT IN 30 SECONDS: unplug your mouse. Tab through the form,
// fill it in, and submit. If you cannot, neither can a lot of your users.`,
      },
      {
        type: 'warning',
        title: 'Never trust the client',
        content: 'Every validation rule must exist on the server too. Client-side checks are a convenience for honest users; an attacker simply posts to your endpoint directly. Treat client validation as UX polish and server validation as the actual rule.',
      },
      {
        type: 'tip',
        title: 'Use the platform',
        content: 'type="email", type="tel", required, minlength, and autoComplete give you mobile keyboards, browser autofill, password-manager support, and native accessibility with no JavaScript. Reach for custom behaviour only where the built-ins genuinely fall short.',
      },
      {
        type: 'keypoints',
        items: [
          'Controlled inputs put React in charge; uncontrolled keeps values in the DOM and avoids per-keystroke renders.',
          'Never let a value flip between defined and undefined — React switches modes and warns.',
          'Validate on blur and on submit, then live-validate a field once it has errored.',
          'Client validation is UX; the server must re-validate everything.',
          'Every input needs a real label — a placeholder is not a label.',
          'Use aria-invalid and aria-describedby so errors are announced, and never rely on colour alone.',
          'Test by unplugging your mouse and tabbing through the form.',
        ],
      },
    ],
    exercises: [
      {
        id: 'react-forms-ex1',
        title: 'Show Errors Only When Appropriate',
        description: 'Good forms do not shout while you type. visibleErrors(errors, touched, submitted) takes an errors object (field -> message), a touched object (field -> boolean), and a submitted boolean. Return an object containing only the errors that should currently be displayed: every error when submitted is true, otherwise only errors for fields that have been touched.',
        type: 'coding',
        starterCode: `function visibleErrors(errors, touched, submitted) {
  // submitted -> show everything
  // otherwise -> show only touched fields' errors
}`,
        solution: `function visibleErrors(errors, touched, submitted) {
  const out = {};
  for (const [field, message] of Object.entries(errors)) {
    if (submitted || touched[field]) out[field] = message;
  }
  return out;
}`,
        testCases: [
          {
            input: [{ email: 'Required', password: 'Too short' }, { email: true }, false],
            expected: { email: 'Required' },
            label: 'Only the touched field shows',
          },
          {
            input: [{ email: 'Required', password: 'Too short' }, {}, true],
            expected: { email: 'Required', password: 'Too short' },
            label: 'Submit reveals everything',
          },
          { input: [{}, { email: true }, true], expected: {}, label: 'No errors, nothing to show' },
          {
            input: [{ email: 'Required' }, {}, false],
            expected: {},
            label: 'Untouched and unsubmitted — stay quiet',
          },
        ],
        hints: [
          'Iterate Object.entries(errors) and filter.',
          'A field shows if submitted is true OR touched[field] is truthy.',
          'Missing keys in touched are simply undefined — falsy, which is what you want.',
        ],
      },
      {
        id: 'react-forms-ex2',
        title: 'Accessible Field Audit',
        description: 'Audit form fields for accessibility. auditFields(fields) takes { name, hasLabel, ariaInvalid, describedBy, error } and returns an array of problem strings for each failing field, in this order per field: "<name>: missing label" when hasLabel is false; "<name>: error not announced" when error is a non-empty string and ariaInvalid is not true; "<name>: error not linked" when error is non-empty and describedBy is missing/empty. Return a flat array covering all fields in order.',
        type: 'coding',
        starterCode: `function auditFields(fields) {
  const problems = [];
  // per field: missing label -> error not announced -> error not linked
  return problems;
}`,
        solution: `function auditFields(fields) {
  const problems = [];
  for (const f of fields) {
    if (!f.hasLabel) problems.push(\`\${f.name}: missing label\`);
    const hasError = typeof f.error === 'string' && f.error.length > 0;
    if (hasError && f.ariaInvalid !== true) {
      problems.push(\`\${f.name}: error not announced\`);
    }
    if (hasError && !f.describedBy) {
      problems.push(\`\${f.name}: error not linked\`);
    }
  }
  return problems;
}`,
        testCases: [
          {
            input: [[{ name: 'email', hasLabel: true, ariaInvalid: true, describedBy: 'email-error', error: 'Required' }]],
            expected: [],
            label: 'Fully accessible field',
          },
          {
            input: [[{ name: 'email', hasLabel: false, ariaInvalid: false, describedBy: '', error: 'Required' }]],
            expected: ['email: missing label', 'email: error not announced', 'email: error not linked'],
            label: 'Fails all three',
          },
          {
            input: [[{ name: 'nick', hasLabel: true, ariaInvalid: false, describedBy: '', error: '' }]],
            expected: [],
            label: 'No error means nothing to announce',
          },
          {
            input: [[
              { name: 'a', hasLabel: false, ariaInvalid: true, describedBy: 'a-err', error: 'Bad' },
              { name: 'b', hasLabel: true, ariaInvalid: true, describedBy: 'b-err', error: 'Bad' },
            ]],
            expected: ['a: missing label'],
            label: 'Multiple fields, flat output',
          },
        ],
        hints: [
          'Compute hasError once per field before the two error checks.',
          'A label is required whether or not there is an error.',
          'Push in the exact order given so the output is deterministic.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why is a placeholder not an acceptable substitute for a label?',
        options: [
          'Placeholders cannot be styled',
          'It disappears as soon as the user types, is often skipped by screen readers, and usually fails contrast requirements — leaving the field unidentified',
          'Placeholders only work on text inputs',
          'It is purely a stylistic preference',
        ],
        correct: 1,
        explanation: 'Once someone starts typing, the only description of the field is gone — a real problem for anyone interrupted mid-form. Screen reader support for placeholder-as-label is inconsistent, and placeholder text is typically low contrast. A real <label> with htmlFor also makes the label clickable.',
      },
      {
        question: 'You validate email format on the client. What must the server do?',
        options: [
          'Nothing — the client already checked',
          'Re-validate everything, because client checks are trivially bypassed with devtools or a direct request',
          'Only check for SQL injection',
          'Trust the client but log the value',
        ],
        correct: 1,
        explanation: 'Client validation is a fast-feedback convenience for cooperative users. An attacker posts directly to your endpoint and never runs your JavaScript. Every rule that actually matters must be enforced server-side.',
      },
      {
        type: 'fill_blank',
        question: 'Set [BLANK]="true" on an invalid input so assistive technology announces its state, and link the message with aria-[BLANK] pointing at the error element\'s id.',
        blanks: ['aria-invalid', 'describedby'],
        explanation: 'aria-invalid conveys the error state; aria-describedby associates the specific message so it is read out with the field. Without both, a screen reader user hears a normal field and never learns why submission failed.',
      },
      {
        type: 'debug',
        question: 'React logs "A component is changing an uncontrolled input to be controlled". What causes it?',
        code: `function Form({ user }) {
  const [name, setName] = useState(user.name);
  return <input value={name} onChange={e => setName(e.target.value)} />;
}`,
        options: [
          'useState cannot take a prop as its initial value',
          'When user.name is undefined the input starts uncontrolled, then becomes controlled once a value is set — use `useState(user.name ?? "")`',
          'The onChange handler is missing a preventDefault',
          'value should be defaultValue',
        ],
        correct: 1,
        explanation: 'Passing `value={undefined}` makes React treat the input as uncontrolled; the first keystroke supplies a string and it switches modes, which React warns about and which can drop input. Always coalesce to a string: `useState(user.name ?? "")`.',
      },
    ],
  },

  // ── 5. NODE INTERNALS ──────────────────────────────────────────────────────
  {
    id: 'node-internals',
    title: 'Node.js Internals — Event Loop, Streams & Concurrency',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Node runs your JavaScript on a single thread, yet handles thousands of simultaneous connections. Understanding how — and precisely what breaks that model — is what separates someone who writes Node from someone who can diagnose why a server stopped responding under load. This is a favourite backend interview topic.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The event loop, phase by phase',
        content: `Node's single thread runs your JS. I/O is delegated to the OS or a
small thread pool, and completions come back as callbacks.

   ┌───────────────────────────┐
   │  timers                   │  setTimeout, setInterval callbacks
   ├───────────────────────────┤
   │  pending callbacks        │  some deferred system callbacks
   ├───────────────────────────┤
   │  poll                     │  ← retrieve new I/O; execute I/O callbacks
   ├───────────────────────────┤     (waits here when there is nothing to do)
   │  check                    │  setImmediate callbacks
   ├───────────────────────────┤
   │  close callbacks          │  socket.on('close'), etc.
   └───────────────────────────┘

BETWEEN EVERY PHASE, Node drains two queues, in this order:
   1. process.nextTick queue   (highest priority)
   2. microtask queue          (Promise .then / await continuations)

  console.log('1');
  setTimeout(() => console.log('2'), 0);      // timers phase
  setImmediate(() => console.log('3'));       // check phase
  Promise.resolve().then(() => console.log('4'));  // microtask
  process.nextTick(() => console.log('5'));   // nextTick — beats promises
  console.log('6');
  //  1, 6, 5, 4, then 2 and 3
  //  (2 vs 3 order at top level is genuinely nondeterministic;
  //   inside an I/O callback, setImmediate always runs first.)

⚠ THE ONE RULE THAT MATTERS:
  CPU-bound work BLOCKS THE ENTIRE SERVER. There is one thread for your
  JavaScript. A 2-second synchronous loop means every other request —
  all of them — waits 2 seconds. Health checks fail. The load balancer
  removes the instance. This is the #1 way Node servers fall over.

  Blocking offenders: JSON.parse on a huge payload, synchronous crypto
  (pbkdf2Sync, bcrypt without the async API), fs.readFileSync, big
  sorts/loops, regexes with catastrophic backtracking.`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Streams — process data you cannot fit in memory',
        content: `// ✗ Loads the whole file into RAM. A 2GB file crashes the process,
//   and 50 concurrent users crash it much sooner.
const data = await fs.promises.readFile('huge.csv', 'utf8');
res.send(transform(data));

// ✓ Constant memory regardless of file size
const { pipeline } = require('stream/promises');
await pipeline(
  fs.createReadStream('huge.csv'),   // Readable
  csvParser(),                       // Transform
  gzip(),                            // Transform
  res                                // Writable
);
// pipeline() propagates errors and cleans up every stream on failure —
// .pipe() chains silently leak file descriptors when something throws.

// BACKPRESSURE is the important idea: if the consumer is slower than the
// producer, the stream tells the producer to pause. Without it you buffer
// the difference in memory until the process dies. pipeline handles this
// for you; hand-rolled 'data' handlers usually do not.

// ── ESCAPING THE SINGLE THREAD ──────────────────────────────────
// CLUSTER — N processes, one per core, sharing a port. Scales I/O-bound
// servers and survives a crash in one worker.
const cluster = require('cluster');
if (cluster.isPrimary) {
  for (let i = 0; i < os.cpus().length; i++) cluster.fork();
  cluster.on('exit', () => cluster.fork());     // restart dead workers
} else {
  app.listen(3000);
}

// WORKER THREADS — for genuine CPU work, in-process, sharing memory.
const { Worker } = require('worker_threads');
const worker = new Worker('./image-resize.js', { workerData: { path } });
worker.on('message', result => res.json(result));
// Use for: image processing, big parsing, compression, crypto.
// NOT for: I/O — the event loop already does that better.

// Rule: I/O-bound -> cluster (or just async code).
//       CPU-bound -> worker threads or a separate job queue.`,
      },
      {
        type: 'warning',
        title: 'An unhandled promise rejection crashes modern Node',
        content: 'Since Node 15 an unhandled rejection terminates the process by default. Every async route handler needs error handling — in Express 4, an async function that rejects does NOT reach your error middleware unless you wrap it (express-async-errors, or a wrapper that catches and calls next(err)).',
      },
      {
        type: 'tip',
        title: 'Diagnosing "the server stopped responding"',
        content: 'Almost always the event loop is blocked. Check for synchronous work in a hot path, then measure event loop lag (the delay on a setInterval that should fire every 100ms). Rising lag under load is the signature. `node --prof` or clinic.js will point at the offending function.',
      },
      {
        type: 'keypoints',
        items: [
          'One thread runs your JavaScript; I/O is delegated and returns via callbacks.',
          'Phases: timers → pending → poll → check → close, with nextTick and microtasks drained between each.',
          'process.nextTick outranks promise microtasks, which outrank timers.',
          'CPU-bound work blocks every request — the single most common way Node servers fail.',
          'Streams keep memory constant; use pipeline() so errors propagate and streams are cleaned up.',
          'Backpressure prevents unbounded buffering when the consumer is slower than the producer.',
          'cluster for I/O scaling across cores; worker threads for genuine CPU work.',
        ],
      },
    ],
    exercises: [
      {
        id: 'node-internals-ex1',
        title: 'Order the Event Loop Queues',
        description: 'Predict Node execution order. eventLoopOrder(tasks) takes { label, kind } where kind is "sync", "nextTick", "microtask", or "timer", and returns the labels in execution order: all sync first, then all nextTick, then all microtasks, then all timers. Within a kind, preserve the order they were scheduled.',
        type: 'coding',
        starterCode: `function eventLoopOrder(tasks) {
  // sync -> nextTick -> microtask -> timer, stable within each kind
}`,
        solution: `function eventLoopOrder(tasks) {
  const ORDER = ['sync', 'nextTick', 'microtask', 'timer'];
  const out = [];
  for (const kind of ORDER) {
    for (const t of tasks) {
      if (t.kind === kind) out.push(t.label);
    }
  }
  return out;
}`,
        testCases: [
          {
            input: [[
              { label: '1', kind: 'sync' },
              { label: '2', kind: 'timer' },
              { label: '4', kind: 'microtask' },
              { label: '5', kind: 'nextTick' },
              { label: '6', kind: 'sync' },
            ]],
            expected: ['1', '6', '5', '4', '2'],
            label: 'The classic ordering puzzle',
          },
          {
            input: [[
              { label: 'a', kind: 'microtask' },
              { label: 'b', kind: 'microtask' },
            ]],
            expected: ['a', 'b'],
            label: 'Stable within a kind',
          },
          { input: [[]], expected: [], label: 'Nothing scheduled' },
        ],
        hints: [
          'Iterate the kinds in priority order, collecting matches.',
          'Scanning the original array per kind preserves scheduling order.',
          'nextTick beats promises — that trips people up in interviews.',
        ],
      },
      {
        id: 'node-internals-ex2',
        title: 'Simulate Stream Backpressure',
        description: 'Model backpressure. streamWithBackpressure(chunks, highWaterMark, drainRate) processes chunks one at a time: add the chunk size to the buffer; if the buffer exceeds highWaterMark, the producer PAUSES (count it) and the buffer drains by drainRate (never below 0) before continuing. Return { paused, maxBuffer } — how many times it paused and the highest buffer level reached (measured after adding, before draining).',
        type: 'coding',
        starterCode: `function streamWithBackpressure(chunks, highWaterMark, drainRate) {
  // add chunk -> record maxBuffer -> if over the mark, pause and drain
}`,
        solution: `function streamWithBackpressure(chunks, highWaterMark, drainRate) {
  let buffer = 0;
  let paused = 0;
  let maxBuffer = 0;

  for (const size of chunks) {
    buffer += size;
    if (buffer > maxBuffer) maxBuffer = buffer;
    if (buffer > highWaterMark) {
      paused++;
      buffer = Math.max(0, buffer - drainRate);
    }
  }
  return { paused, maxBuffer };
}`,
        testCases: [
          {
            input: [[10, 10, 10], 15, 20],
            expected: { paused: 1, maxBuffer: 20 },
            label: 'Pauses once when the buffer exceeds the mark',
          },
          {
            input: [[5, 5], 100, 10],
            expected: { paused: 0, maxBuffer: 10 },
            label: 'Never exceeds the high water mark',
          },
          {
            input: [[100, 100], 50, 30],
            expected: { paused: 2, maxBuffer: 170 },
            label: 'Draining slower than producing keeps the buffer high',
          },
          { input: [[], 10, 5], expected: { paused: 0, maxBuffer: 0 }, label: 'No chunks' },
        ],
        hints: [
          'Record maxBuffer immediately after adding, before any drain.',
          'Math.max(0, ...) stops the buffer going negative.',
          'The third case is what an unbounded buffer looks like before it kills a process.',
        ],
      },
    ],
    quiz: [
      {
        question: 'A Node API becomes unresponsive for all users whenever one user uploads a large file for processing. Why?',
        options: [
          'The database connection pool is exhausted',
          'The processing is synchronous CPU work, and Node runs all JavaScript on one thread — it blocks every other request',
          'Node cannot handle file uploads',
          'The event loop restarted',
        ],
        correct: 1,
        explanation: 'Node\'s concurrency comes from non-blocking I/O, not parallelism. A synchronous CPU-bound operation occupies the single JS thread and nothing else runs — including health checks, which is how the instance gets pulled from the load balancer. Move it to a worker thread or a job queue.',
      },
      {
        type: 'code_predict',
        question: 'What order does this print?',
        code: `console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
process.nextTick(() => console.log('D'));
console.log('E');`,
        expected: 'A E D C B',
        explanation: 'Synchronous code first (A, E). Then the nextTick queue, which has priority over promises (D). Then microtasks (C). Then the timers phase (B).',
      },
      {
        question: 'Why use `pipeline()` instead of chaining `.pipe()`?',
        options: [
          'pipeline is faster',
          'pipeline propagates errors and destroys every stream in the chain on failure; .pipe() leaks file descriptors and leaves streams open when something throws',
          '.pipe() is deprecated',
          'pipeline supports more stream types',
        ],
        correct: 1,
        explanation: 'With `.pipe()`, an error in a middle stream does not tear down the others, so under load you accumulate open handles and eventually exhaust file descriptors. pipeline() handles propagation and cleanup, and the promise version integrates with async/await.',
      },
      {
        type: 'fill_blank',
        question: 'Use [BLANK] to run one process per CPU core for I/O-bound scaling, and [BLANK] threads for genuine CPU-bound work that would otherwise block the event loop.',
        blanks: ['cluster', 'worker'],
        explanation: 'cluster forks whole processes that share a listening port — good for throughput and crash isolation on an I/O-bound server. Worker threads run CPU work off the main thread within one process, which is what you want for image processing, compression, or heavy parsing.',
      },
    ],
  },

  // ── 6. TESTING ─────────────────────────────────────────────────────────────
  {
    id: 'react-node-testing',
    title: 'Testing React & Node Applications',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Tests exist to let you change code without fear. Tests coupled to implementation details do the opposite — they break on every refactor while missing real bugs, and teams eventually delete or ignore them. The rule that fixes this: test what the user experiences, not how the code is written.',
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Testing components the way users use them',
        content: `import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// ✗ Coupled to implementation — breaks on any refactor, proves nothing
//   about whether the feature works
test('sets state', () => {
  const { result } = renderHook(() => useLoginForm());
  act(() => result.current.setEmail('a@b.com'));
  expect(result.current.email).toBe('a@b.com');   // tests React, not you
});

// ✓ Tests observable behaviour
test('shows an error when the password is too short', async () => {
  const user = userEvent.setup();
  render(<SignupForm onSubmit={jest.fn()} />);

  await user.type(screen.getByLabelText(/email/i), 'fanny@example.com');
  await user.type(screen.getByLabelText(/password/i), 'short');
  await user.click(screen.getByRole('button', { name: /sign up/i }));

  expect(await screen.findByRole('alert')).toHaveTextContent(/at least 8/i);
});
// This survives renaming state, switching to a form library, or
// restructuring the component — and it fails if the feature actually breaks.

// QUERY PRIORITY (accessible first — a test that cannot find your button
// by its role is telling you a screen reader cannot either):
//   1. getByRole            ('button', { name: /save/i })
//   2. getByLabelText       form fields
//   3. getByText            visible content
//   4. getByTestId          last resort

// getBy   throws if not found        (assert presence)
// queryBy returns null if not found  (assert ABSENCE)
// findBy  returns a promise          (wait for async appearance)

// ⚠ Do not assert on className or component internals. Assert on what
//   is rendered, what is announced, and what the user can do.`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Testing the backend, and what to mock',
        content: `// The testing pyramid, in practice:
//   many   unit tests        pure logic — fast, precise
//   some   integration tests route + real DB — where most real bugs hide
//   few    end-to-end tests  full stack in a browser — slow and flaky

// INTEGRATION TEST with a real test database — high value
import request from 'supertest';

describe('POST /orders', () => {
  beforeEach(async () => { await db.migrate.rollback(); await db.migrate.latest(); });

  it('creates an order and returns 201', async () => {
    const user = await createUser({ email: 'a@b.com' });
    const res = await request(app)
      .post('/orders')
      .set('Authorization', \`Bearer \${tokenFor(user)}\`)
      .send({ items: [{ sku: 'PEN', qty: 2 }] });

    expect(res.status).toBe(201);
    expect(res.body.id).toBeDefined();
    const saved = await db('orders').where({ id: res.body.id }).first();
    expect(saved.user_id).toBe(user.id);      // verify it actually persisted
  });

  it('rejects an empty order with 422', async () => {
    const res = await request(app).post('/orders').send({ items: [] });
    expect(res.status).toBe(422);
  });
});

// WHAT TO MOCK: things you do not control or that are slow/costly —
//   third-party HTTP APIs, payment providers, email, the clock, randomness.
// WHAT NOT TO MOCK: your own database (use a real test DB), your own
//   modules (mocking them means you test the mock, not the integration).

// Prefer intercepting at the network boundary (MSW) over mocking fetch —
// your code stays untouched and the test exercises the real call path:
server.use(
  http.get('/api/users/:id', () => HttpResponse.json({ id: '1', name: 'Ana' }))
);

// DETERMINISM: freeze time and seed randomness, or you get tests that
// fail at midnight, on the 31st, or in another timezone.
jest.useFakeTimers().setSystemTime(new Date('2026-01-15T12:00:00Z'));`,
      },
      {
        type: 'warning',
        title: 'Coverage percentage is not a quality measure',
        content: '100% coverage with assertions like `expect(result).toBeDefined()` proves nothing — every line ran, no behaviour was verified. Ask instead: if I broke this function on purpose, would a test fail? Mutation testing answers that honestly; a coverage number does not.',
      },
      {
        type: 'tip',
        title: 'Write the test that would have caught the bug',
        content: 'When you fix a bug, first write a failing test that reproduces it. You prove you actually understood the cause, you prove the fix works, and it can never silently return. This one habit does more for a codebase than any coverage target.',
      },
      {
        type: 'keypoints',
        items: [
          'Test observable behaviour, not implementation — implementation tests break on refactors and miss real bugs.',
          'Query by role and label first; falling back to test ids often signals an accessibility gap.',
          'getBy asserts presence, queryBy asserts absence, findBy waits for async.',
          'Integration tests over a real test database catch the most real bugs per unit of effort.',
          'Mock third parties, time, and randomness — not your own database or modules.',
          'Freeze the clock and seed randomness so tests are deterministic.',
          'Coverage measures execution, not verification; write the failing test before fixing a bug.',
        ],
      },
    ],
    exercises: [
      {
        id: 'react-test-ex1',
        title: 'Pick the Right Query',
        description: 'Testing Library queries have distinct jobs. chooseQuery(intent) returns the query name: "assert something is present" -> "getBy"; "assert something is absent" -> "queryBy"; "wait for something async" -> "findBy"; "assert several are present" -> "getAllBy". Anything else returns "getBy".',
        type: 'coding',
        starterCode: `function chooseQuery(intent) {
  // map the four intents; default to getBy
}`,
        solution: `function chooseQuery(intent) {
  const MAP = {
    'assert something is present': 'getBy',
    'assert something is absent': 'queryBy',
    'wait for something async': 'findBy',
    'assert several are present': 'getAllBy',
  };
  return MAP[intent] ?? 'getBy';
}`,
        testCases: [
          { input: ['assert something is absent'], expected: 'queryBy', label: 'Absence needs queryBy' },
          { input: ['wait for something async'], expected: 'findBy', label: 'Async needs findBy' },
          { input: ['assert several are present'], expected: 'getAllBy', label: 'Multiple elements' },
          { input: ['something else'], expected: 'getBy', label: 'Default' },
        ],
        hints: [
          'A lookup object is cleaner than a chain of ifs.',
          'getBy THROWS when absent, which is why absence needs queryBy.',
          '?? supplies the default.',
        ],
      },
      {
        id: 'react-test-ex2',
        title: 'Score Test Quality',
        description: 'Not all passing tests are useful. scoreTests(tests) takes { name, assertsBehaviour, mocksOwnDatabase, usesRealClock, assertionCount } and returns an array of { name, issues } where issues lists, in order: "tests implementation" if assertsBehaviour is false; "mocks own database" if mocksOwnDatabase is true; "non-deterministic" if usesRealClock is true; "no assertions" if assertionCount is 0. Include every test, even those with an empty issues array.',
        type: 'coding',
        starterCode: `function scoreTests(tests) {
  // per test, collect issues in the stated order
}`,
        solution: `function scoreTests(tests) {
  return tests.map(t => {
    const issues = [];
    if (!t.assertsBehaviour) issues.push('tests implementation');
    if (t.mocksOwnDatabase) issues.push('mocks own database');
    if (t.usesRealClock) issues.push('non-deterministic');
    if (t.assertionCount === 0) issues.push('no assertions');
    return { name: t.name, issues };
  });
}`,
        testCases: [
          {
            input: [[{ name: 'good', assertsBehaviour: true, mocksOwnDatabase: false, usesRealClock: false, assertionCount: 3 }]],
            expected: [{ name: 'good', issues: [] }],
            label: 'A healthy test',
          },
          {
            input: [[{ name: 'bad', assertsBehaviour: false, mocksOwnDatabase: true, usesRealClock: true, assertionCount: 0 }]],
            expected: [{ name: 'bad', issues: ['tests implementation', 'mocks own database', 'non-deterministic', 'no assertions'] }],
            label: 'Every problem at once',
          },
          {
            input: [[{ name: 'x', assertsBehaviour: true, mocksOwnDatabase: false, usesRealClock: true, assertionCount: 1 }]],
            expected: [{ name: 'x', issues: ['non-deterministic'] }],
            label: 'Real clock only',
          },
          { input: [[]], expected: [], label: 'No tests' },
        ],
        hints: [
          '.map keeps every test in the output.',
          'Push issues in exactly the listed order.',
          'assertionCount === 0 is the "100% coverage, zero value" case.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why is asserting on internal state a poor test?',
        options: [
          'It runs slowly',
          'It breaks whenever the implementation is refactored, even when the feature still works — and it can pass while the feature is broken',
          'Internal state is private and cannot be read',
          'It requires more setup code',
        ],
        correct: 1,
        explanation: 'Such a test is coupled to how the code is written rather than what it does. Rename a state variable and it fails despite nothing being broken; break the rendering and it may still pass. Tests that assert what the user sees stay valid across refactors and catch real regressions.',
      },
      {
        question: 'Which should you NOT mock in an integration test?',
        options: [
          'A third-party payment API',
          'Your own database — use a real test database, or you are testing the mock instead of the integration',
          'The system clock',
          'An outbound email service',
        ],
        correct: 1,
        explanation: 'The database is the part most likely to reveal genuine bugs: constraints, migrations, transactions, and query correctness. Mocking it removes exactly what you were trying to verify. Mock external services you do not control, plus time and randomness for determinism.',
      },
      {
        type: 'fill_blank',
        question: 'Use [BLANK]By to assert that an element is ABSENT (it returns null instead of throwing), and [BLANK]By to wait for one that appears asynchronously.',
        blanks: ['query', 'find'],
        explanation: 'getBy throws when nothing matches, so it cannot express absence. queryBy returns null, making `expect(queryByText(...)).toBeNull()` possible. findBy returns a promise that retries until the element appears or times out.',
      },
      {
        question: 'A codebase has 100% line coverage but bugs keep reaching production. What is the likely explanation?',
        options: [
          'The coverage tool is misconfigured',
          'The tests execute the code without meaningfully verifying its behaviour — coverage measures lines run, not assertions made',
          'They need end-to-end tests only',
          '100% coverage is impossible',
        ],
        correct: 1,
        explanation: 'Coverage tells you a line executed, not that anything was checked. A suite full of `expect(result).toBeDefined()` reaches 100% and catches almost nothing. The honest question is "if I deliberately broke this, would a test fail?" — which is what mutation testing measures.',
      },
    ],
  },

  // ── 7. PRODUCTION ──────────────────────────────────────────────────────────
  {
    id: 'node-production',
    title: 'Running Node in Production',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Code that works on your laptop and code that survives production are different things. The gap is made of configuration, graceful shutdown, health checks, structured logs, and error handling that does not leak internals. Most of it is unglamorous, and all of it is what people mean when they say someone can "actually ship".',
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Configuration and secrets',
        content: `// ✗ Never hardcode. Never commit. Rotate anything you have committed —
//   revert is not enough, the value is in git history forever.
const dbUrl = 'postgres://user:hunter2@prod-db/app';

// ✓ Environment variables, VALIDATED AT STARTUP.
// Fail immediately and loudly on a missing variable — the alternative is
// a confusing undefined error at 3am under load.
function requireEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(\`Missing required env var: \${name}\`);
  return value;
}

const config = {
  databaseUrl: requireEnv('DATABASE_URL'),
  jwtSecret:   requireEnv('JWT_SECRET'),
  port:        Number(process.env.PORT ?? 3000),
  logLevel:    process.env.LOG_LEVEL ?? 'info',
  isProd:      process.env.NODE_ENV === 'production',
};
// Validating a whole schema at boot (zod/envalid) is even better.

// NODE_ENV=production genuinely matters: it enables production React,
// disables verbose stack traces in some libraries, and turns on caching
// in Express. Forgetting it is a common and measurable performance bug.`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Graceful shutdown and health checks',
        content: `// WITHOUT graceful shutdown, every deploy kills in-flight requests.
// Users see 502s on every release.

const server = app.listen(config.port);

async function shutdown(signal) {
  console.log(\`\${signal} received, shutting down\`);

  // 1. Stop accepting NEW connections; finish the ones in flight.
  server.close(async () => {
    try {
      await db.destroy();          // 2. close the connection pool
      await queue.close();
      process.exit(0);
    } catch (err) {
      console.error('Error during shutdown', err);
      process.exit(1);
    }
  });

  // 3. Do not hang forever if a request is stuck.
  setTimeout(() => {
    console.error('Forced shutdown after timeout');
    process.exit(1);
  }, 15_000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));  // what orchestrators send
process.on('SIGINT',  () => shutdown('SIGINT'));   // Ctrl-C

// HEALTH CHECKS — distinguish the two, they answer different questions.
app.get('/healthz', (req, res) => res.status(200).send('ok'));
// liveness: "is the process alive?" — if this fails, RESTART me.
// Keep it trivial: no DB call, or a slow database triggers restart loops.

app.get('/readyz', async (req, res) => {
  try {
    await db.raw('SELECT 1');
    res.status(200).json({ status: 'ready' });
  } catch {
    res.status(503).json({ status: 'not ready' });   // stop sending traffic
  }
});
// readiness: "can I serve traffic right now?" — if this fails, remove me
// from the load balancer but do NOT restart me.`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Error handling, logging and hardening',
        content: `// EXPRESS ERROR MIDDLEWARE — four arguments, registered LAST
app.use((err, req, res, next) => {
  logger.error({
    event: 'request_failed',
    requestId: req.id,
    method: req.method, path: req.path,
    err: { message: err.message, stack: err.stack, code: err.code },
  });

  const status = err.status ?? 500;
  res.status(status).json({
    error: {
      code: err.code ?? 'INTERNAL_ERROR',
      // Never leak an internal message or stack to the client on a 500
      message: status >= 500 ? 'Something went wrong.' : err.message,
      requestId: req.id,          // the user can quote this in a report
    },
  });
});

// ⚠ Express 4 does NOT catch async errors. Without a wrapper, a rejected
// promise in a handler becomes an unhandled rejection and the process dies.
const asyncHandler = fn => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
app.get('/orders', asyncHandler(async (req, res) => { ... }));

// LAST-RESORT HANDLERS — log, then exit. The process is in an unknown
// state; a supervisor should restart it cleanly.
process.on('unhandledRejection', err => { logger.fatal(err); process.exit(1); });
process.on('uncaughtException',  err => { logger.fatal(err); process.exit(1); });

// STRUCTURED LOGS — greppable and queryable at scale
const logger = require('pino')({ level: config.logLevel });
logger.info({ event: 'order_created', orderId, userId, amountCents });
// ⚠ NEVER log passwords, tokens, card numbers, or full request bodies.
//   Logs are widely readable and retained for a long time.

// BASELINE HARDENING
app.use(helmet());                                   // security headers
app.use(rateLimit({ windowMs: 60_000, max: 100 }));  // brute-force defence
app.use(express.json({ limit: '100kb' }));           // reject huge bodies
app.set('trust proxy', 1);                           // correct client IPs
// Run as a non-root user in the container. Pin dependency versions.`,
      },
      {
        type: 'warning',
        title: 'Liveness and readiness are not interchangeable',
        content: 'If your liveness probe checks the database, a brief database blip restarts every instance simultaneously — turning a small outage into a total one. Liveness answers "is this process wedged?"; readiness answers "should traffic come here right now?".',
      },
      {
        type: 'tip',
        title: 'Thread a request id through everything',
        content: 'Generate an id per request, attach it to every log line, return it in error responses, and forward it to downstream services. When a user reports a failure you paste one id and see the entire path across every service. It costs almost nothing and is worth enormous amounts during an incident.',
      },
      {
        type: 'keypoints',
        items: [
          'Validate configuration at startup and fail loudly on missing variables; never commit secrets.',
          'Handle SIGTERM: stop accepting connections, drain in-flight requests, close pools, and force-exit on a timeout.',
          'Liveness = restart me; readiness = stop sending traffic. Keep liveness trivial.',
          'Express 4 does not catch async errors — wrap handlers or the process dies on a rejection.',
          'Never return internal messages or stack traces on a 500; return a code and a requestId.',
          'Use structured logs and never log credentials, tokens, or full request bodies.',
          'Baseline hardening: helmet, rate limiting, body size limits, non-root user.',
        ],
      },
    ],
    exercises: [
      {
        id: 'node-prod-ex1',
        title: 'Validate Configuration at Startup',
        description: 'Fail fast on bad config. loadConfig(env, schema) takes an env object and a schema of { key, required, default, type } entries ("string" or "number"). Return { config, errors }. For each schema entry: if the key is missing and required, push "<key> is required" and skip it; if missing and not required, use default; if type is "number" and the value is not a valid number, push "<key> must be a number" and skip it; otherwise coerce and include it. Preserve schema order in errors.',
        type: 'coding',
        starterCode: `function loadConfig(env, schema) {
  const config = {};
  const errors = [];
  // required-and-missing -> error; missing -> default; bad number -> error
  return { config, errors };
}`,
        solution: `function loadConfig(env, schema) {
  const config = {};
  const errors = [];

  for (const entry of schema) {
    const raw = env[entry.key];
    if (raw === undefined || raw === '') {
      if (entry.required) {
        errors.push(\`\${entry.key} is required\`);
      } else {
        config[entry.key] = entry.default;
      }
      continue;
    }
    if (entry.type === 'number') {
      const n = Number(raw);
      if (Number.isNaN(n)) {
        errors.push(\`\${entry.key} must be a number\`);
        continue;
      }
      config[entry.key] = n;
    } else {
      config[entry.key] = raw;
    }
  }
  return { config, errors };
}`,
        testCases: [
          {
            input: [
              { DATABASE_URL: 'postgres://x', PORT: '3000' },
              [
                { key: 'DATABASE_URL', required: true, type: 'string' },
                { key: 'PORT', required: false, default: 3000, type: 'number' },
              ],
            ],
            expected: { config: { DATABASE_URL: 'postgres://x', PORT: 3000 }, errors: [] },
            label: 'Valid config, PORT coerced to a number',
          },
          {
            input: [
              {},
              [{ key: 'JWT_SECRET', required: true, type: 'string' }],
            ],
            expected: { config: {}, errors: ['JWT_SECRET is required'] },
            label: 'Missing required var',
          },
          {
            input: [
              { PORT: 'abc' },
              [{ key: 'PORT', required: false, default: 3000, type: 'number' }],
            ],
            expected: { config: {}, errors: ['PORT must be a number'] },
            label: 'Non-numeric value rejected',
          },
          {
            input: [
              {},
              [{ key: 'LOG_LEVEL', required: false, default: 'info', type: 'string' }],
            ],
            expected: { config: { LOG_LEVEL: 'info' }, errors: [] },
            label: 'Default applied',
          },
        ],
        hints: [
          'Treat both undefined and empty string as missing.',
          'continue after recording an error so the key is left out of config.',
          'Number("abc") is NaN — check with Number.isNaN.',
        ],
      },
      {
        id: 'node-prod-ex2',
        title: 'Redact Secrets From Logs',
        description: 'Logs get shipped to systems many people can read. redactLog(entry, sensitiveKeys) returns a deep copy of entry with any key whose lowercase name contains one of sensitiveKeys (also compared lowercase) replaced by the string "[REDACTED]". Recurse into nested objects. Leave arrays of primitives and all other values as they are.',
        type: 'coding',
        starterCode: `function redactLog(entry, sensitiveKeys) {
  // deep-copy, replacing sensitive values with "[REDACTED]"
}`,
        solution: `function redactLog(entry, sensitiveKeys) {
  const keys = sensitiveKeys.map(k => k.toLowerCase());

  function walk(value) {
    if (value === null || typeof value !== 'object') return value;
    if (Array.isArray(value)) return value.map(walk);
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (keys.some(s => k.toLowerCase().includes(s))) {
        out[k] = '[REDACTED]';
      } else {
        out[k] = walk(v);
      }
    }
    return out;
  }
  return walk(entry);
}`,
        testCases: [
          {
            input: [{ user: 'ana', password: 'hunter2' }, ['password']],
            expected: { user: 'ana', password: '[REDACTED]' },
            label: 'Top-level secret',
          },
          {
            input: [
              { req: { headers: { authorization: 'Bearer abc', accept: 'json' } } },
              ['authorization'],
            ],
            expected: { req: { headers: { authorization: '[REDACTED]', accept: 'json' } } },
            label: 'Nested secret',
          },
          {
            input: [{ apiToken: 'x', userToken: 'y', name: 'ana' }, ['token']],
            expected: { apiToken: '[REDACTED]', userToken: '[REDACTED]', name: 'ana' },
            label: 'Substring match catches both',
          },
          {
            input: [{ items: [1, 2], ok: true }, ['password']],
            expected: { items: [1, 2], ok: true },
            label: 'Nothing sensitive present',
          },
        ],
        hints: [
          'Lowercase the sensitive list once, outside the recursion.',
          'Check the KEY name with .includes(), not the value.',
          'Recurse for objects and arrays; return primitives unchanged.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why should a liveness probe NOT check the database?',
        options: [
          'Database checks are too slow',
          'A brief database outage would fail liveness on every instance at once and restart them all, turning a partial problem into a total one',
          'Liveness probes cannot make network calls',
          'It would expose the database to the internet',
        ],
        correct: 1,
        explanation: 'Liveness asks "is this process wedged and in need of a restart?". Restarting every instance because a shared dependency hiccupped makes things dramatically worse. Dependency health belongs in the readiness probe, which removes an instance from the load balancer without killing it.',
      },
      {
        question: 'What happens without graceful SIGTERM handling during a deploy?',
        options: [
          'Nothing — the new version simply starts',
          'In-flight requests are killed mid-processing, so users see 502s and partial writes on every release',
          'The database is corrupted',
          'The deploy fails and rolls back',
        ],
        correct: 1,
        explanation: 'The orchestrator sends SIGTERM and then SIGKILL shortly after. Without a handler that stops accepting new connections and drains existing ones, every request in flight dies. Handling it turns deploys from user-visible errors into silent events.',
      },
      {
        type: 'fill_blank',
        question: 'A [BLANK] probe means "restart me"; a readiness probe means "stop sending me traffic". Never return an internal stack trace on a 500 — return an error code and a [BLANK] id the user can quote.',
        blanks: ['liveness', 'request'],
        explanation: 'Conflating the two probes causes restart storms during dependency blips. Stack traces reveal your stack, file paths, and table names to attackers; a request id gives support everything they need while exposing nothing.',
      },
      {
        type: 'debug',
        question: 'This Express 4 route crashes the whole process when the database is down. Why?',
        code: `app.get('/orders', async (req, res) => {
  const orders = await db.query('SELECT * FROM orders');
  res.json(orders);
});

app.use((err, req, res, next) => {
  res.status(500).json({ error: 'Internal error' });
});`,
        options: [
          'The error middleware must come before the routes',
          'Express 4 does not catch rejected promises from async handlers — the rejection is unhandled and Node exits; wrap the handler so the error reaches next()',
          'db.query should not be awaited',
          'res.json cannot be called with an array',
        ],
        correct: 1,
        explanation: 'Express 4 only forwards errors thrown synchronously or passed to next(). An async handler that rejects produces an unhandled rejection, which terminates modern Node. Wrap with `Promise.resolve(fn(...)).catch(next)` (or use express-async-errors, or Express 5).',
      },
    ],
  },
];
