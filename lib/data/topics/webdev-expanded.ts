import type { Topic } from '../../types';
import { reactNodeExtraLessons } from './react-node-expanded';
import { javascriptExtraLessons } from './javascript-expanded';

export const javascriptTopic: Topic = {
  id: 'javascript',
  title: 'JavaScript Deep Dive',
  description: 'Master the language of the web: closures, async/await, the event loop, prototypes, and modern ES2024+ features.',
  icon: '⚡',
  color: 'bg-yellow-500/10',
  textColor: 'text-yellow-400',
  borderColor: 'border-yellow-500/30',
  difficulty: 'Intermediate',
  tags: ['JavaScript', 'ES6+', 'Async', 'Event Loop', 'Closures', 'Prototypes', 'TypeScript', 'Modules', 'Performance'],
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
    {
      id: 'js-prototypes-this',
      title: 'Prototypes, this & Classes',
      duration: '45 min',
      sections: [
        {
          type: 'text',
          content: 'JavaScript is prototype-based: objects inherit directly from other objects through a hidden [[Prototype]] link. ES6 classes are syntactic sugar over this system — understanding what happens underneath explains almost every confusing "this" bug you will ever hit, and it is a favorite interview topic.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'The Prototype Chain',
          content: `// Every object has a hidden link to its prototype
const animal = {
  eats: true,
  describe() { return \`eats: \${this.eats}\`; },
};

// Object.create makes a new object whose prototype IS animal
const rabbit = Object.create(animal);
rabbit.hops = true;

console.log(rabbit.hops);      // true  (own property)
console.log(rabbit.eats);      // true  (found on the prototype!)
console.log(rabbit.describe()); // "eats: true"

// Property lookup walks UP the chain until it finds the name:
// rabbit -> animal -> Object.prototype -> null
console.log(Object.getPrototypeOf(rabbit) === animal);  // true

// Arrays and functions use the same mechanism:
// [1,2,3] -> Array.prototype (map, filter, ...) -> Object.prototype
// That's why every array "has" .map — it's on the shared prototype.

// Shadowing: own properties win over prototype properties
rabbit.eats = false;
console.log(rabbit.eats);  // false (own)
console.log(animal.eats);  // true  (untouched)`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'The 4 Rules of "this"',
          content: `// Rule 1: Called as a method -> this = the object before the dot
const user = {
  name: 'Fanny',
  greet() { return \`Hi, \${this.name}\`; },
};
user.greet();  // "Hi, Fanny"

// Rule 2: Plain function call -> this = undefined (strict) / window (sloppy)
const greetFn = user.greet;   // detached from the object!
// greetFn();  // TypeError: Cannot read 'name' of undefined

// Rule 3: Explicit binding with call / apply / bind
greetFn.call({ name: 'Alex' });    // "Hi, Alex"
const bound = greetFn.bind(user);  // permanently bound
bound();                            // "Hi, Fanny"

// Rule 4: Arrow functions have NO own this — they inherit
// it from the surrounding scope at definition time
const timer = {
  seconds: 0,
  start() {
    setInterval(() => {
      this.seconds++;   // arrow: this = timer ✓
    }, 1000);
    // with function() {...} here, this would be undefined ✗
  },
};

// new binding: this = the freshly created object
function Point(x, y) { this.x = x; this.y = y; }
const p = new Point(1, 2);  // this = p`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'ES6 Classes (and what they really are)',
          content: `class Animal {
  // class fields (modern syntax)
  alive = true;

  constructor(name) {
    this.name = name;
  }

  speak() {                      // goes on Animal.prototype
    return \`\${this.name} makes a sound\`;
  }

  static create(name) {          // on the class itself, not instances
    return new Animal(name);
  }

  get label() {                  // getter — accessed without ()
    return \`[\${this.name}]\`;
  }
}

class Dog extends Animal {
  constructor(name) {
    super(name);                 // MUST call super before using this
  }
  speak() {
    return \`\${super.speak()} — Woof!\`;  // call parent version
  }
}

const d = new Dog('Rex');
d.speak();        // "Rex makes a sound — Woof!"
d.label;          // "[Rex]"
Animal.create('Cat');  // static call

// Under the hood it's still prototypes:
console.log(typeof Animal);                                  // "function"
console.log(d instanceof Dog && d instanceof Animal);        // true
console.log(Object.getPrototypeOf(Dog.prototype) === Animal.prototype);  // true`,
        },
        {
          type: 'tip',
          title: 'Interview shortcut',
          content: 'When asked "what is this here?" — find HOW the function is called, not where it is defined. Method call → object before the dot. Plain call → undefined. Arrow → whatever this was in the enclosing scope. new → the new object. That covers 95% of questions.',
        },
        {
          type: 'warning',
          title: 'Classic bug: losing this in callbacks',
          content: 'Passing a method as a callback (onClick={user.greet}, setTimeout(obj.method)) detaches it from its object, so this becomes undefined. Fix with an arrow wrapper (() => user.greet()) or .bind(user). This exact bug appears constantly in React class components and interview questions.',
        },
        {
          type: 'keypoints',
          title: 'Key Takeaways',
          items: [
            'Objects inherit through the prototype chain — property lookup walks up until it finds a match or hits null.',
            'class syntax is sugar over prototypes: methods live on ClassName.prototype.',
            'this depends on the CALL SITE: method call, plain call, call/apply/bind, arrow (inherited), or new.',
            'Arrow functions have no own this — perfect for callbacks that need the surrounding context.',
            'super() must be called in a subclass constructor before touching this.',
          ],
        },
      ],
      exercises: [
        {
          id: 'js-ex-counter-class',
          title: 'Build a BankAccount Class',
          description: 'Create a class BankAccount whose constructor takes an opening balance. Add deposit(amount) and withdraw(amount) methods that update the balance and return it. withdraw should not allow the balance to go below 0 — if the amount is too large, leave the balance unchanged and return the current balance. Then write a function bankDemo(opening, deposits, withdrawal) that creates an account, applies each deposit from the array, applies the withdrawal, and returns the final balance.',
          type: 'coding',
          starterCode: `class BankAccount {
  constructor(balance) {
    // your code
  }
  deposit(amount) {
    // your code
  }
  withdraw(amount) {
    // your code
  }
}

function bankDemo(opening, deposits, withdrawal) {
  // create the account, apply deposits, apply withdrawal
  // return the final balance
}`,
          solution: `class BankAccount {
  constructor(balance) {
    this.balance = balance;
  }
  deposit(amount) {
    this.balance += amount;
    return this.balance;
  }
  withdraw(amount) {
    if (amount <= this.balance) this.balance -= amount;
    return this.balance;
  }
}

function bankDemo(opening, deposits, withdrawal) {
  const acct = new BankAccount(opening);
  for (const d of deposits) acct.deposit(d);
  acct.withdraw(withdrawal);
  return acct.balance;
}`,
          testCases: [
            { input: [100, [50, 25], 60], expected: 115 },
            { input: [0, [10], 100], expected: 10, label: 'Overdraw is ignored' },
            { input: [500, [], 500], expected: 0, label: 'Withdraw everything' },
          ],
          hints: [
            'Store the balance with this.balance = balance in the constructor.',
            'withdraw: only subtract when amount <= this.balance.',
            'bankDemo: new BankAccount(opening), loop the deposits, then withdraw.',
          ],
        },
        {
          id: 'js-ex-proto-chain',
          title: 'Walk the Prototype Chain',
          description: 'Write a function protoChainLength(obj) that returns how many prototype links exist between obj and null. For example, a plain object {} has chain {} → Object.prototype → null, so the answer is 2. Use Object.getPrototypeOf().',
          type: 'coding',
          starterCode: `function protoChainLength(obj) {
  // count hops from obj to null via Object.getPrototypeOf
}`,
          solution: `function protoChainLength(obj) {
  let count = 0;
  let cur = obj;
  while (cur !== null) {
    cur = Object.getPrototypeOf(cur);
    count++;
  }
  return count;
}`,
          testCases: [
            { input: [{}], expected: 2, label: 'Plain object' },
            { input: [[]], expected: 3, label: 'Array (Array.prototype adds a link)' },
            { input: [() => {}], expected: 3, label: 'Functions link through Function.prototype' },
          ],
          hints: [
            'Loop while the current value is not null.',
            'Each Object.getPrototypeOf() call is one hop — count them.',
            'Arrays go array → Array.prototype → Object.prototype → null.',
          ],
        },
      ],
      quiz: [
        {
          type: 'code_predict',
          question: 'What does this print?',
          code: `const obj = {
  count: 10,
  getCount() { return this.count; },
};
const fn = obj.getCount;
console.log(obj.getCount(), typeof fn.call({ count: 99 }));`,
          expected: '10 number',
          explanation: 'obj.getCount() is a method call so this = obj → 10. fn.call({count: 99}) explicitly sets this, returning 99, and typeof 99 is "number".',
        },
        {
          question: 'Where do methods defined inside a class body (e.g. speak() {}) actually live?',
          options: ['On every instance, copied each time', 'On ClassName.prototype, shared by all instances', 'In a hidden static registry', 'On Object.prototype'],
          correct: 1,
          explanation: 'Class methods are placed on ClassName.prototype once and shared by every instance through the prototype chain — that\'s why creating 1000 instances doesn\'t create 1000 copies of each method.',
        },
        {
          type: 'debug',
          question: 'This React-style click handler crashes with "Cannot read properties of undefined". Why?',
          code: `class Toggle {
  constructor() { this.on = false; }
  handleClick() { this.on = !this.on; }
}
const t = new Toggle();
const button = { addEventListener: (ev, cb) => cb() };
button.addEventListener('click', t.handleClick);`,
          options: [
            'handleClick must be declared static',
            'Passing t.handleClick detaches it from t, so this is undefined inside — bind it or wrap in an arrow',
            'The constructor forgot to return this',
            'addEventListener only accepts arrow functions',
          ],
          correct: 1,
          explanation: 'When the callback fires it\'s a plain function call, so this is undefined. Fix: button.addEventListener("click", () => t.handleClick()) or t.handleClick.bind(t).',
        },
        {
          type: 'fill_blank',
          question: 'In a subclass constructor you must call [BLANK]() before using this, and arrow functions inherit this from their [BLANK] scope.',
          blanks: ['super', 'enclosing'],
          explanation: 'super() runs the parent constructor and initializes this. Arrow functions capture this lexically from the enclosing (surrounding) scope where they are defined.',
        },
      ],
    },
    {
      id: 'js-modern-features',
      title: 'Modern JavaScript — ES6+ Features You Use Daily',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'Modern JavaScript (ES6/2015 and later) added the features you will see in every codebase and every interview: destructuring, spread/rest, template literals, optional chaining, nullish coalescing, and the powerful array methods. Fluency here makes your code shorter, safer, and much easier to read.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Destructuring & Spread/Rest',
          content: `// Object destructuring — pull properties into variables
const user = { name: 'Fanny', role: 'engineer', city: 'Montclair' };
const { name, role } = user;
const { city: location = 'Unknown' } = user;  // rename + default

// Array destructuring
const [first, second, ...rest] = [1, 2, 3, 4, 5];
// first=1, second=2, rest=[3,4,5]

// Swap without a temp variable
let a = 1, b = 2;
[a, b] = [b, a];

// Function parameter destructuring (extremely common in React)
function Profile({ name, avatar = '/default.png' }) {
  return \`\${name}: \${avatar}\`;
}
Profile({ name: 'Fanny' });

// Spread — copy & merge (shallow!)
const defaults = { theme: 'dark', fontSize: 14 };
const settings = { ...defaults, fontSize: 16 };  // later keys win
const nums = [1, 2, 3];
const more = [...nums, 4, 5];        // [1,2,3,4,5]
const copy = [...nums];               // shallow copy

// Rest — collect remaining args
function sum(...values) {
  return values.reduce((s, v) => s + v, 0);
}
sum(1, 2, 3, 4);  // 10`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Optional Chaining, Nullish Coalescing & Template Literals',
          content: `const order = {
  id: 42,
  customer: { name: 'Fanny' },
  // no "shipping" property
};

// Optional chaining ?. — stop safely at null/undefined
console.log(order.customer?.name);        // "Fanny"
console.log(order.shipping?.address);     // undefined (no crash!)
console.log(order.items?.[0]);            // works for indexes
console.log(order.refund?.());            // works for method calls

// Nullish coalescing ?? — default ONLY for null/undefined
const quantity = 0;
console.log(quantity || 10);   // 10  ← WRONG: 0 is falsy but valid!
console.log(quantity ?? 10);   // 0   ← correct

// Combine them: safe deep access with a fallback
const street = order.shipping?.address?.street ?? 'No address on file';

// Template literals — interpolation + multiline
const receipt = \`Order #\${order.id}
Customer: \${order.customer.name}
Total: \$\${(19.99 * 2).toFixed(2)}\`;`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'The Array Methods That Matter',
          content: `const products = [
  { name: 'Laptop', price: 999, inStock: true },
  { name: 'Mouse',  price: 25,  inStock: true },
  { name: 'Screen', price: 199, inStock: false },
];

// map — transform each element (same length)
const names = products.map(p => p.name);           // ['Laptop','Mouse','Screen']

// filter — keep elements that pass the test
const available = products.filter(p => p.inStock); // Laptop, Mouse

// reduce — boil down to a single value
const total = products.reduce((sum, p) => sum + p.price, 0);  // 1223

// find / findIndex / some / every
products.find(p => p.price < 100);        // Mouse (first match or undefined)
products.some(p => p.price > 500);        // true  (at least one)
products.every(p => p.inStock);           // false (all must pass)

// Chaining — read like a sentence
const inStockTotal = products
  .filter(p => p.inStock)
  .reduce((sum, p) => sum + p.price, 0);  // 1024

// Newer additions worth knowing
[1, [2, [3]]].flat(Infinity);             // [1,2,3]
Object.entries({ a: 1, b: 2 });           // [['a',1],['b',2]]
Object.fromEntries([['a', 1]]);           // { a: 1 }
[3, 1, 2].toSorted();                     // [1,2,3] WITHOUT mutating (ES2023)
structuredClone({ deep: { copy: true }}); // real deep clone`,
        },
        {
          type: 'warning',
          title: 'Spread is a SHALLOW copy',
          content: 'const copy = { ...obj } only copies the first level. Nested objects are still shared references — mutating copy.nested.x also changes obj.nested.x. For a true deep copy use structuredClone(obj).',
        },
        {
          type: 'tip',
          title: 'sort() mutates — and compares as strings',
          content: '[10, 2, 1].sort() gives [1, 10, 2] because it compares as strings by default. Always pass a comparator for numbers: arr.sort((a, b) => a - b). Prefer toSorted() to avoid mutating the original array.',
        },
        {
          type: 'keypoints',
          title: 'Key Takeaways',
          items: [
            'Destructuring pulls values out of objects/arrays; spread (...) copies and merges them shallowly.',
            '?. stops safely at null/undefined; ?? provides defaults ONLY for null/undefined (unlike || which also replaces 0 and "").',
            'map transforms, filter selects, reduce accumulates — chain them for readable data pipelines.',
            'sort() mutates and sorts as strings by default — pass (a, b) => a - b for numbers.',
            'structuredClone() for deep copies; {...obj} is shallow.',
          ],
        },
      ],
      exercises: [
        {
          id: 'js-ex-pipeline',
          title: 'Data Pipeline with map/filter/reduce',
          description: 'Write a function totalRevenue(orders, minQty) that takes an array of orders like { item, price, qty } and returns the total revenue (price × qty) counting only orders with qty >= minQty. Use filter and reduce — no for loops.',
          type: 'coding',
          starterCode: `function totalRevenue(orders, minQty) {
  // filter by qty, then reduce to a total
}`,
          solution: `function totalRevenue(orders, minQty) {
  return orders
    .filter(o => o.qty >= minQty)
    .reduce((sum, o) => sum + o.price * o.qty, 0);
}`,
          testCases: [
            { input: [[{ item: 'pen', price: 2, qty: 10 }, { item: 'book', price: 15, qty: 1 }], 2], expected: 20 },
            { input: [[{ item: 'a', price: 5, qty: 3 }, { item: 'b', price: 10, qty: 5 }], 1], expected: 65 },
            { input: [[], 1], expected: 0, label: 'Empty orders' },
          ],
          hints: [
            'filter(o => o.qty >= minQty) keeps qualifying orders.',
            'reduce((sum, o) => sum + o.price * o.qty, 0) computes the total.',
            'Remember reduce\'s second argument — the initial value 0.',
          ],
        },
        {
          id: 'js-ex-safe-get',
          title: 'Safe Config Reader',
          description: 'Write a function getSetting(config, fallback) that safely returns config.user.preferences.theme using optional chaining, or fallback if any level is missing OR the theme is null/undefined. A theme of empty string "" is a VALID value and should be returned as-is (hint: that rules out ||).',
          type: 'coding',
          starterCode: `function getSetting(config, fallback) {
  // return config.user.preferences.theme safely,
  // falling back only when it's null/undefined
}`,
          solution: `function getSetting(config, fallback) {
  return config?.user?.preferences?.theme ?? fallback;
}`,
          testCases: [
            { input: [{ user: { preferences: { theme: 'dark' } } }, 'light'], expected: 'dark' },
            { input: [{ user: {} }, 'light'], expected: 'light', label: 'Missing levels' },
            { input: [{ user: { preferences: { theme: '' } } }, 'light'], expected: '', label: 'Empty string is valid!' },
            { input: [null, 'light'], expected: 'light', label: 'Null config' },
          ],
          hints: [
            'Chain ?. at every level that could be missing.',
            'Use ?? (not ||) so empty string survives.',
            'One line is enough.',
          ],
        },
      ],
      quiz: [
        {
          type: 'code_predict',
          question: 'What does this print?',
          code: `const count = 0;
console.log(count || 5, count ?? 5);`,
          expected: '5 0',
          explanation: '|| replaces ANY falsy value (0, "", false, null, undefined) so count || 5 is 5. ?? only replaces null/undefined, so count ?? 5 keeps the 0.',
        },
        {
          question: 'Which method transforms every element of an array into a new array of the same length?',
          options: ['filter()', 'reduce()', 'map()', 'forEach()'],
          correct: 2,
          explanation: 'map() applies a function to each element and returns a new array of the same length. filter() may return fewer elements, reduce() returns a single value, forEach() returns undefined.',
        },
        {
          type: 'debug',
          question: 'This code is supposed to sort prices from low to high, but the result is wrong. What\'s the bug?',
          code: `const prices = [100, 9, 25];
prices.sort();
console.log(prices);
// Expected: [9, 25, 100]
// Actual:   [100, 25, 9]`,
          options: [
            'sort() compares elements as strings by default — pass (a, b) => a - b',
            'sort() only works on strings, numbers need numericSort()',
            'The array must be copied before sorting',
            'sort() requires the array to be non-empty',
          ],
          correct: 0,
          explanation: 'Without a comparator, sort() converts values to strings: "100" < "25" < "9" lexicographically. prices.sort((a, b) => a - b) gives the numeric order [9, 25, 100].',
        },
        {
          type: 'fill_blank',
          question: 'The [BLANK] operator (...) copies or merges arrays and objects shallowly, while [BLANK]() creates a true deep copy.',
          blanks: ['spread', 'structuredClone'],
          explanation: 'Spread ({...obj}, [...arr]) copies only the top level. structuredClone() recursively copies nested objects so nothing is shared.',
        },
      ],
    },
    ...javascriptExtraLessons,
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
  tags: ['React', 'Node.js', 'Express', 'REST API', 'JWT', 'Rendering', 'Performance', 'Data Fetching', 'Testing', 'Production'],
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
    {
      id: 'fullstack-auth',
      title: 'Authentication — Sessions, JWT & Password Security',
      duration: '50 min',
      sections: [
        {
          type: 'text',
          content: 'Almost every real application needs authentication (who are you?) and authorization (what are you allowed to do?). This lesson covers the two dominant approaches — server sessions and JWTs — plus how to store passwords safely. Auth questions come up in nearly every full-stack interview.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Password Storage — bcrypt, never plaintext',
          content: `// NEVER store passwords directly. Hash them with a slow,
// salted algorithm designed for passwords: bcrypt (or argon2).
const bcrypt = require('bcrypt');

// Registration
async function register(email, password) {
  const SALT_ROUNDS = 12;             // 2^12 iterations — deliberately slow
  const hash = await bcrypt.hash(password, SALT_ROUNDS);
  // hash looks like: $2b$12$N9qo8uLOickgx2ZMRZoMye...
  // The salt is embedded IN the hash — no separate column needed
  await db.users.insert({ email, passwordHash: hash });
}

// Login
async function login(email, password) {
  const user = await db.users.findOne({ email });
  if (!user) return null;                        // unknown email
  const ok = await bcrypt.compare(password, user.passwordHash);
  return ok ? user : null;
}

// Why not SHA-256? It's designed to be FAST — an attacker with a GPU
// can try billions of SHA-256 guesses per second. bcrypt's work factor
// makes each guess ~250ms, turning years of cracking into centuries.`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Approach 1: Server Sessions (cookie-based)',
          content: `// Flow:
// 1. User logs in → server creates a session record + random session ID
// 2. Session ID goes to the browser in an HttpOnly cookie
// 3. Every request automatically includes the cookie
// 4. Server looks up the session to identify the user

const session = require('express-session');

app.use(session({
  secret: process.env.SESSION_SECRET,   // signs the cookie
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,    // JavaScript cannot read it → blocks XSS theft
    secure: true,      // HTTPS only
    sameSite: 'lax',   // CSRF protection
    maxAge: 1000 * 60 * 60 * 24,  // 1 day
  },
}));

app.post('/login', async (req, res) => {
  const user = await login(req.body.email, req.body.password);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  req.session.userId = user.id;         // stored server-side
  res.json({ ok: true });
});

app.get('/me', (req, res) => {
  if (!req.session.userId) return res.status(401).end();
  res.json({ userId: req.session.userId });
});

app.post('/logout', (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));  // instant revocation ✓
});`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Approach 2: JWT (token-based)',
          content: `// Flow:
// 1. User logs in → server SIGNS a token containing user info (claims)
// 2. Client stores it and sends it in the Authorization header
// 3. Server VERIFIES the signature — no database lookup needed

const jwt = require('jsonwebtoken');

app.post('/login', async (req, res) => {
  const user = await login(req.body.email, req.body.password);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign(
    { sub: user.id, role: user.role },       // payload (claims) — NOT secret!
    process.env.JWT_SECRET,                  // only the server knows this
    { expiresIn: '15m' }                     // short-lived access token
  );
  res.json({ token });
});

// Middleware to protect routes
function requireAuth(req, res, next) {
  const header = req.headers.authorization ?? '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Missing token' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);  // throws if invalid/expired
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}

app.get('/api/profile', requireAuth, (req, res) => {
  res.json({ userId: req.user.sub, role: req.user.role });
});

// A JWT is three base64url parts: header.payload.signature
// Anyone can DECODE the payload (it's not encrypted!) —
// the signature only guarantees it wasn't TAMPERED with.`,
        },
        {
          type: 'warning',
          title: 'JWTs are readable — and hard to revoke',
          content: 'The JWT payload is just base64 — never put passwords or secrets in it. And because the server keeps no session record, a stolen JWT works until it expires. That\'s why access tokens are short-lived (5–15 min) and paired with refresh tokens that CAN be revoked server-side.',
        },
        {
          type: 'tip',
          title: 'Sessions vs JWT — the interview answer',
          content: 'Sessions: stateful, instantly revocable, ideal for a single web app (server + HttpOnly cookie). JWT: stateless, scales across services/APIs without shared session storage, ideal for mobile clients and microservices — but revocation is hard. Many real systems combine both: short-lived JWT access tokens + refresh tokens stored like sessions.',
        },
        {
          type: 'keypoints',
          title: 'Key Takeaways',
          items: [
            'Hash passwords with bcrypt/argon2 (slow + salted) — never plaintext, never fast hashes like SHA-256.',
            'Sessions: server stores state, browser holds only a session ID in an HttpOnly cookie; revocation is instant.',
            'JWT: server signs a token, client sends it as "Bearer <token>"; stateless and scalable but hard to revoke.',
            'JWT payloads are readable by anyone — the signature prevents tampering, not reading.',
            'Use HttpOnly + Secure + SameSite cookies to defend against XSS and CSRF.',
            'Authentication = who you are. Authorization = what you may do (roles/permissions).',
          ],
        },
      ],
      exercises: [
        {
          id: 'auth-ex-parse-bearer',
          title: 'Parse the Authorization Header',
          description: 'Write a function extractToken(header) that takes the value of an Authorization header and returns the token if the header is in the exact form "Bearer <token>", or null otherwise (missing header, wrong scheme, or empty token). header may be undefined.',
          type: 'coding',
          starterCode: `function extractToken(header) {
  // "Bearer abc123" -> "abc123"
  // anything else -> null
}`,
          solution: `function extractToken(header) {
  if (typeof header !== 'string') return null;
  if (!header.startsWith('Bearer ')) return null;
  const token = header.slice(7);
  return token.length > 0 ? token : null;
}`,
          testCases: [
            { input: ['Bearer abc123'], expected: 'abc123' },
            { input: ['bearer abc123'], expected: null, label: 'Scheme is case-sensitive' },
            { input: ['Basic dXNlcjpwYXNz'], expected: null, label: 'Wrong scheme' },
            { input: ['Bearer '], expected: null, label: 'Empty token' },
            { input: [undefined], expected: null, label: 'Missing header' },
          ],
          hints: [
            'Guard first: if header is not a string, return null.',
            'Check the "Bearer " prefix with startsWith.',
            'slice(7) removes "Bearer " — then make sure something is left.',
          ],
        },
        {
          id: 'auth-ex-decode-jwt',
          title: 'Decode a JWT Payload',
          description: 'A JWT looks like header.payload.signature where each part is base64-encoded JSON (signature aside). Write decodeJwtPayload(token) that returns the payload as an object, or null if the token doesn\'t have exactly 3 parts. Use atob() to decode base64 and JSON.parse for the object. (This demonstrates WHY you never put secrets in a JWT!)',
          type: 'coding',
          starterCode: `function decodeJwtPayload(token) {
  // split on ".", decode the middle part with atob, JSON.parse it
}`,
          solution: `function decodeJwtPayload(token) {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    return JSON.parse(atob(parts[1]));
  } catch {
    return null;
  }
}`,
          testCases: [
            { input: ['aGVhZGVy.eyJzdWIiOjQyLCJyb2xlIjoiYWRtaW4ifQ.c2ln'], expected: { sub: 42, role: 'admin' }, label: 'Valid token' },
            { input: ['onlyonepart'], expected: null, label: 'Not a JWT' },
            { input: ['a.b'], expected: null, label: 'Two parts only' },
          ],
          hints: [
            'token.split(".") should give exactly 3 parts.',
            'atob(parts[1]) turns base64 into a JSON string.',
            'Wrap the decode in try/catch and return null on failure.',
          ],
        },
      ],
      quiz: [
        {
          question: 'Why is bcrypt preferred over SHA-256 for password hashing?',
          options: [
            'bcrypt produces shorter hashes that save database space',
            'bcrypt is deliberately slow and salted, making brute-force attacks impractical',
            'SHA-256 is reversible while bcrypt is not',
            'bcrypt encrypts the password so it can be recovered later',
          ],
          correct: 1,
          explanation: 'SHA-256 is designed for speed — attackers can try billions of guesses per second. bcrypt has a configurable work factor that makes each guess slow, and automatic salting defeats rainbow tables. Neither is reversible, and passwords should never be recoverable.',
        },
        {
          question: 'A user\'s JWT is stolen. What limits the damage in a well-designed system?',
          options: [
            'The server can delete the JWT from its database',
            'JWTs only work from the original IP address',
            'Access tokens are short-lived (minutes), so the stolen token expires quickly',
            'The signature stops the thief from using it',
          ],
          correct: 2,
          explanation: 'JWTs are stateless — the server stores nothing to delete, IP binding is not part of the standard, and the signature is valid no matter who presents the token. Short expiry (plus revocable refresh tokens) is the standard mitigation.',
        },
        {
          type: 'fill_blank',
          question: 'Cookies with the [BLANK] flag cannot be read by JavaScript (XSS protection), and the [BLANK] attribute controls whether the cookie is sent on cross-site requests (CSRF protection).',
          blanks: ['HttpOnly', 'SameSite'],
          explanation: 'HttpOnly hides the cookie from document.cookie, so injected scripts can\'t steal it. SameSite=Lax/Strict stops the browser from attaching the cookie to cross-site requests, blocking classic CSRF.',
        },
        {
          type: 'debug',
          question: 'This login endpoint has a serious security flaw. What is it?',
          code: `app.post('/login', async (req, res) => {
  const user = await db.users.findOne({ email: req.body.email });
  if (user && user.password === req.body.password) {
    res.json({ token: makeToken(user) });
  } else {
    res.status(401).json({ error: 'Bad credentials' });
  }
});`,
          options: [
            'Passwords are stored and compared in plaintext — they must be hashed with bcrypt.compare()',
            'The endpoint should use GET, not POST',
            'The 401 message reveals too much information',
            'makeToken should be awaited',
          ],
          correct: 0,
          explanation: 'user.password === req.body.password implies the database stores raw passwords. One database leak exposes every user\'s password (which people reuse across sites). Store bcrypt hashes and compare with await bcrypt.compare(input, user.passwordHash).',
        },
      ],
    },
    ...reactNodeExtraLessons,
  ],
};
