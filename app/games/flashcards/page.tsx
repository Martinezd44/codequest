'use client';

import { useState } from 'react';

interface Card {
  front: string;
  back: string;
  topic: string;
}

const decks: { label: string; icon: string; cards: Card[] }[] = [
  {
    label: 'Terminal Commands',
    icon: '>_',
    cards: [
      { front: 'pwd', back: 'Print Working Directory — shows your current location in the filesystem.', topic: 'Terminal' },
      { front: 'ls -la', back: 'List all files (including hidden) in long format, showing permissions, size, and date.', topic: 'Terminal' },
      { front: 'cd ..', back: 'Change to parent directory (go up one level).', topic: 'Terminal' },
      { front: 'chmod 755 file', back: 'Set permissions: owner=rwx(7), group=r-x(5), others=r-x(5). Used for executable scripts.', topic: 'Terminal' },
      { front: 'grep "term" file', back: 'Search for "term" inside file. Use -r for recursive, -i for case-insensitive, -n for line numbers.', topic: 'Terminal' },
      { front: 'pipe operator |', back: 'Chains commands: sends the output of the left command as input to the right command. E.g., ls | grep ".txt"', topic: 'Terminal' },
      { front: 'kill -9 PID', back: 'Force kill a process by its PID (Process ID). The -9 sends SIGKILL which cannot be ignored.', topic: 'Terminal' },
      { front: 'sudo', back: 'Super User DO — runs a command with administrator/root privileges. Required for system-level operations.', topic: 'Terminal' },
    ],
  },
  {
    label: 'Big O Complexity',
    icon: '🧠',
    cards: [
      { front: 'O(1)', back: 'Constant time — doesn\'t change with input size. Example: array index access, hash map lookup.', topic: 'DSA' },
      { front: 'O(log n)', back: 'Logarithmic — cuts problem in half each step. Example: binary search, balanced BST operations.', topic: 'DSA' },
      { front: 'O(n)', back: 'Linear — scales directly with input size. Example: linear search, single loop through array.', topic: 'DSA' },
      { front: 'O(n log n)', back: 'Linearithmic — most efficient comparison-based sorting. Example: Merge sort, Quick sort (average).', topic: 'DSA' },
      { front: 'O(n²)', back: 'Quadratic — two nested loops. Example: Bubble sort, checking all pairs. Avoid for large inputs.', topic: 'DSA' },
      { front: 'O(2ⁿ)', back: 'Exponential — doubles with each addition. Example: naive recursive Fibonacci, brute force subsets.', topic: 'DSA' },
    ],
  },
  {
    label: 'Security Concepts',
    icon: '🔒',
    cards: [
      { front: 'SQL Injection', back: 'Inserting malicious SQL into input fields to manipulate the database. Prevent with parameterized queries.', topic: 'Security' },
      { front: 'XSS (Cross-Site Scripting)', back: 'Injecting malicious JavaScript into web pages viewed by other users. Use textContent instead of innerHTML.', topic: 'Security' },
      { front: 'CIA Triad', back: 'Confidentiality (only authorized access), Integrity (data not tampered), Availability (systems accessible). The three pillars of security.', topic: 'Security' },
      { front: 'Hashing vs Encryption', back: 'Hashing is ONE-WAY (can\'t reverse). Encryption is TWO-WAY (can decrypt with key). Use hashing for passwords, encryption for data that needs to be retrieved.', topic: 'Security' },
      { front: 'OWASP Top 10', back: 'The 10 most critical web security risks: Injection, Broken Auth, XSS, Insecure Deserialization, etc. Published by Open Web Application Security Project.', topic: 'Security' },
      { front: 'Parameterized Query', back: 'A SQL query that uses placeholders (?) for values, with values passed separately. Prevents SQL injection. Always use these instead of string concatenation.', topic: 'Security' },
    ],
  },
  {
    label: 'Networking',
    icon: '📡',
    cards: [
      { front: 'DNS', back: 'Domain Name System — translates domain names (google.com) to IP addresses (142.250.80.46). The internet\'s phone book.', topic: 'Networking' },
      { front: 'TCP vs UDP', back: 'TCP: reliable, ordered, error-checked (web, email, files). UDP: fast, unreliable, no ordering (streaming, gaming, VoIP).', topic: 'Networking' },
      { front: 'Port 443', back: 'HTTPS. Also know: 80=HTTP, 22=SSH, 21=FTP, 3306=MySQL, 5432=PostgreSQL, 6379=Redis, 27017=MongoDB.', topic: 'Networking' },
      { front: 'HTTP 404', back: 'Not Found — the requested resource doesn\'t exist on the server. Other key codes: 200=OK, 201=Created, 401=Unauthorized, 403=Forbidden, 500=Server Error.', topic: 'Networking' },
      { front: '3-Way Handshake', back: 'TCP connection setup: SYN (client starts) → SYN-ACK (server responds) → ACK (client confirms). Then data transfer begins.', topic: 'Networking' },
      { front: 'HTTP Methods', back: 'GET (retrieve), POST (create), PUT (replace), PATCH (partial update), DELETE (remove). Foundation of REST APIs.', topic: 'Networking' },
    ],
  },
  {
    label: 'Python Essentials',
    icon: '🐍',
    cards: [
      { front: 'List Comprehension', back: '[x**2 for x in range(10)] — creates a list by applying an expression to each item. More concise than a for loop.', topic: 'Python' },
      { front: 'Dictionary .get()', back: 'd.get(key, default) — returns the value for key, or default if key doesn\'t exist. Avoids KeyError.', topic: 'Python' },
      { front: 'enumerate()', back: 'for i, val in enumerate(lst): — gives both index and value in a for loop.', topic: 'Python' },
      { front: 'f-strings', back: 'f"Hello, {name}!" — the modern way to format strings in Python 3.6+. Faster and more readable than .format().', topic: 'Python' },
      { front: '*args and **kwargs', back: '*args: variable number of positional arguments (tuple). **kwargs: variable number of keyword arguments (dict).', topic: 'Python' },
      { front: 'with statement', back: 'with open("file.txt") as f: — context manager that automatically handles cleanup (closing files, releasing locks) even if an exception occurs.', topic: 'Python' },
    ],
  },
  {
    label: 'JavaScript Essentials',
    icon: '⚡',
    cards: [
      { front: '== vs ===', back: '== coerces types before comparing ("5" == 5 is true). === compares type AND value ("5" === 5 is false). Always use === unless you have a specific reason.', topic: 'JavaScript' },
      { front: 'Closure', back: 'A function that remembers variables from its outer scope even after the outer function returned. Enables private state, factories, and React hooks.', topic: 'JavaScript' },
      { front: 'null vs undefined', back: 'undefined = a variable exists but has no value assigned. null = an intentional "no value" set by the programmer. typeof null is "object" (a famous language bug).', topic: 'JavaScript' },
      { front: '?? vs ||', back: '?? (nullish coalescing) falls back only for null/undefined. || falls back for ANY falsy value — including 0 and "", which are often valid! count ?? 10 keeps 0; count || 10 loses it.', topic: 'JavaScript' },
      { front: 'Event loop order', back: 'Synchronous code first → all microtasks (Promise .then callbacks) → one macrotask (setTimeout). That\'s why Promise callbacks always beat setTimeout(fn, 0).', topic: 'JavaScript' },
      { front: 'Arrow function this', back: 'Arrow functions have NO own this — they inherit it from the enclosing scope at definition time. Perfect for callbacks; wrong for object methods that need this.', topic: 'JavaScript' },
      { front: 'map / filter / reduce', back: 'map transforms each element (same length). filter keeps matching elements. reduce boils the array down to one value (sum, object, anything).', topic: 'JavaScript' },
      { front: 'Hoisting', back: 'Declarations move to the top of their scope before execution. function declarations are fully hoisted (callable early); let/const are hoisted but unusable until their line (temporal dead zone).', topic: 'JavaScript' },
    ],
  },
  {
    label: 'Git Commands',
    icon: '🌿',
    cards: [
      { front: 'git status / git log', back: 'status: what changed and what\'s staged. log --oneline: compact commit history. Your two most-used inspection commands.', topic: 'Git' },
      { front: 'git add → commit → push', back: 'add stages changes, commit snapshots them locally with a message, push uploads commits to the remote (GitHub). The core loop of every workday.', topic: 'Git' },
      { front: 'git branch / checkout -b', back: 'branch lists branches. checkout -b feature-x (or switch -c) creates AND switches to a new branch. Never work directly on main.', topic: 'Git' },
      { front: 'git merge vs rebase', back: 'merge: combines branches with a merge commit, preserves history shape. rebase: replays your commits on top of the target for a linear history. Golden rule: never rebase shared/pushed branches.', topic: 'Git' },
      { front: 'git pull', back: 'fetch + merge in one step: downloads remote commits and merges them into your branch. git pull --rebase replays your local commits on top instead.', topic: 'Git' },
      { front: 'git stash', back: 'Shelves uncommitted changes so you can switch branches with a clean tree. git stash pop brings them back.', topic: 'Git' },
      { front: 'git reset vs revert', back: 'reset moves the branch pointer (rewrites history — dangerous if pushed). revert creates a NEW commit that undoes an old one — safe on shared branches.', topic: 'Git' },
      { front: 'git diff', back: 'Shows unstaged changes. git diff --staged shows what will go into the next commit. git diff main..feature compares branches.', topic: 'Git' },
    ],
  },
  {
    label: 'SQL Essentials',
    icon: '🐘',
    cards: [
      { front: 'SELECT ... WHERE', back: 'SELECT name, email FROM users WHERE age >= 18 ORDER BY name LIMIT 10; — the core read query: choose columns, filter rows, sort, and cap results.', topic: 'SQL' },
      { front: 'INNER vs LEFT JOIN', back: 'INNER JOIN: only rows with matches in BOTH tables. LEFT JOIN: ALL rows from the left table, with NULLs where the right side has no match.', topic: 'SQL' },
      { front: 'GROUP BY + HAVING', back: 'GROUP BY collapses rows into groups for aggregates (COUNT, SUM, AVG). WHERE filters rows BEFORE grouping; HAVING filters groups AFTER. ', topic: 'SQL' },
      { front: 'Index', back: 'A sorted data structure (usually B-tree) that makes lookups O(log n) instead of full-table scans. Speeds up reads; slightly slows writes. Index your WHERE/JOIN columns.', topic: 'SQL' },
      { front: 'ACID', back: 'Atomicity (all or nothing), Consistency (valid state to valid state), Isolation (concurrent transactions don\'t interfere), Durability (committed = permanent). The transaction guarantees.', topic: 'SQL' },
      { front: 'Primary vs Foreign key', back: 'Primary key: unique identifier for each row in a table. Foreign key: a column referencing another table\'s primary key — how relationships are modeled.', topic: 'SQL' },
      { front: 'Normalization', back: 'Organizing data to eliminate duplication: each fact stored once (1NF: atomic values, 2NF: no partial dependency, 3NF: no transitive dependency). Denormalize deliberately for read speed.', topic: 'SQL' },
      { front: 'SQL injection defense', back: 'NEVER concatenate user input into queries. Use parameterized queries / prepared statements — the driver sends values separately from the SQL text.', topic: 'SQL' },
    ],
  },
  {
    label: 'Design Patterns',
    icon: '🏗️',
    cards: [
      { front: 'Singleton', back: 'Ensures a class has exactly ONE instance with a global access point (config, connection pool). Use sparingly — it\'s global state and complicates testing.', topic: 'Patterns' },
      { front: 'Factory', back: 'A function/class that creates objects for you, hiding the construction logic. Callers ask for "a notification" and the factory decides Email vs SMS vs Push.', topic: 'Patterns' },
      { front: 'Observer (Pub/Sub)', back: 'Objects subscribe to events; the subject notifies all subscribers when state changes. Powers event listeners, React state updates, and message queues.', topic: 'Patterns' },
      { front: 'Strategy', back: 'Define a family of interchangeable algorithms behind one interface — pass the algorithm in instead of hardcoding if/else chains. Example: Array.sort(comparator).', topic: 'Patterns' },
      { front: 'Decorator', back: 'Wraps an object to add behavior without changing its class. Example: middleware wrapping a request handler with logging/auth.', topic: 'Patterns' },
      { front: 'Adapter', back: 'Translates one interface into another so incompatible code can work together — like a power plug adapter for APIs (wrapping a legacy client in your new interface).', topic: 'Patterns' },
      { front: 'SOLID: S & O', back: 'Single Responsibility: one reason to change per class/module. Open/Closed: open for extension, closed for modification — add behavior via new code, not edits to stable code.', topic: 'Patterns' },
      { front: 'SOLID: L, I & D', back: 'Liskov: subtypes must be usable wherever the base type is. Interface Segregation: many small interfaces beat one fat one. Dependency Inversion: depend on abstractions, not concrete classes.', topic: 'Patterns' },
    ],
  },
];

export default function FlashcardsPage() {
  const [deckIndex, setDeckIndex] = useState<number | null>(null);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<number[]>([]);

  const deck = deckIndex !== null ? decks[deckIndex] : null;
  const card = deck?.cards[cardIndex];
  const progress = deck ? Math.round(((cardIndex) / deck.cards.length) * 100) : 0;

  const next = (wasKnown: boolean) => {
    if (!deck) return;
    if (wasKnown) setKnown(k => [...k, cardIndex]);
    setFlipped(false);
    if (cardIndex + 1 >= deck.cards.length) {
      setCardIndex(deck.cards.length); // done
    } else {
      setCardIndex(c => c + 1);
    }
  };

  if (deckIndex === null) {
    return (
      <div className="p-4 sm:p-8 max-w-4xl">
        <h1 className="text-3xl font-bold text-white mb-2">Flashcards</h1>
        <p className="text-zinc-400 mb-8">Choose a deck to study.</p>
        <div className="grid grid-cols-2 gap-4">
          {decks.map((d, i) => (
            <button
              key={i}
              onClick={() => { setDeckIndex(i); setCardIndex(0); setFlipped(false); setKnown([]); }}
              className="bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-xl p-5 text-left transition-colors group"
            >
              <div className="text-3xl mb-2">{d.icon}</div>
              <div className="text-white font-semibold group-hover:text-cyan-300 transition-colors">{d.label}</div>
              <div className="text-zinc-400 text-sm mt-1">{d.cards.length} cards</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (!card) {
    // Done
    return (
      <div className="p-4 sm:p-8 max-w-md mx-auto text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-white mb-2">Deck Complete!</h2>
        <p className="text-zinc-400 mb-6">
          You knew {known.length} out of {deck!.cards.length} cards.
        </p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => setDeckIndex(null)}
            className="bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
          >
            Choose Deck
          </button>
          <button
            onClick={() => { setCardIndex(0); setFlipped(false); setKnown([]); }}
            className="bg-cyan-600 hover:bg-cyan-500 text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
          >
            Restart
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-8 max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setDeckIndex(null)}
          className="text-zinc-400 hover:text-zinc-200 text-sm transition-colors"
        >
          ← Decks
        </button>
        <span className="text-zinc-400 text-sm">{cardIndex + 1} / {deck!.cards.length}</span>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-zinc-800 rounded-full h-1.5 mb-8">
        <div className="bg-cyan-500 h-1.5 rounded-full transition-all" style={{ width: `${progress}%` }} />
      </div>

      {/* Card */}
      <div
        onClick={() => setFlipped(f => !f)}
        className="cursor-pointer select-none"
        style={{ perspective: '1000px' }}
      >
        <div
          className="relative transition-transform duration-500"
          style={{
            transformStyle: 'preserve-3d',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            minHeight: '260px',
          }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 bg-zinc-900 border border-zinc-700 rounded-2xl flex flex-col items-center justify-center p-8 text-center"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="text-xs text-zinc-500 mb-4 uppercase tracking-wider">{deck!.label}</div>
            <div className="text-white font-bold text-2xl font-mono">{card.front}</div>
            <div className="text-zinc-500 text-sm mt-6">Click to reveal answer</div>
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 bg-cyan-900/20 border border-cyan-500/30 rounded-2xl flex flex-col items-center justify-center p-8 text-center"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <div className="text-xs text-cyan-400 mb-4 uppercase tracking-wider">{card.topic}</div>
            <div className="text-zinc-200 text-base leading-relaxed">{card.back}</div>
          </div>
        </div>
      </div>

      {/* Actions */}
      {flipped && (
        <div className="flex gap-3 mt-6">
          <button
            onClick={() => next(false)}
            className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 py-3 rounded-xl font-medium transition-colors"
          >
            Still Learning
          </button>
          <button
            onClick={() => next(true)}
            className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-xl font-medium transition-colors"
          >
            Got It! ✓
          </button>
        </div>
      )}
    </div>
  );
}
