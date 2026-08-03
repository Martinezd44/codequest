import type { Topic } from '../../types';
import { softwareEngineeringExtraLessons } from './software-engineering-expanded';

export const softwareEngineeringTopic: Topic = {
  id: 'software-engineering',
  title: 'Software Engineering',
  description: 'Design patterns, SOLID principles, testing, Git workflows, and Agile — the practices that separate junior from senior engineers.',
  icon: '🏗️',
  color: 'bg-indigo-500/10',
  textColor: 'text-indigo-400',
  borderColor: 'border-indigo-500/30',
  difficulty: 'Intermediate',
  tags: ['Design Patterns', 'SOLID', 'Testing', 'Git', 'Agile', 'Clean Code', 'Code Review', 'Architecture', 'API Design', 'Debugging'],
  lessons: [
    {
      id: 'se-solid',
      title: 'SOLID Principles',
      duration: '45 min',
      sections: [
        {
          type: 'text',
          content: 'SOLID is five design principles that make software easier to maintain, extend, and understand. They were defined by Robert C. Martin (Uncle Bob) and are the foundation of good object-oriented design. Violating SOLID leads to code that is rigid, fragile, and hard to test.',
        },
        {
          type: 'code',
          language: 'typescript',
          title: 'S — Single Responsibility Principle',
          content: `// BAD: UserService does too many things
class UserService_BAD {
  createUser(data: any) { /* ... */ }
  sendWelcomeEmail(user: any) { /* ... */ }  // email logic here?
  saveToDatabase(user: any) { /* ... */ }     // DB logic here?
  generateReport() { /* ... */ }              // reporting here??
}
// One change (email provider change) requires touching UserService

// GOOD: Each class has ONE reason to change
class UserRepository {
  save(user: User): Promise<User> { /* DB logic only */ }
  findById(id: string): Promise<User | null> { /* DB logic only */ }
}

class EmailService {
  sendWelcomeEmail(user: User): Promise<void> { /* email logic only */ }
}

class UserService {
  constructor(
    private repo: UserRepository,
    private email: EmailService,
  ) {}

  async createUser(data: CreateUserDto): Promise<User> {
    const user = await this.repo.save(new User(data));
    await this.email.sendWelcomeEmail(user);
    return user;
  }
}`,
        },
        {
          type: 'code',
          language: 'typescript',
          title: 'O — Open/Closed Principle',
          content: `// BAD: Adding new shapes requires modifying existing code
class AreaCalculator_BAD {
  calculate(shape: any): number {
    if (shape.type === 'circle') return Math.PI * shape.r ** 2;
    if (shape.type === 'rect') return shape.w * shape.h;
    // Adding triangle = MODIFY this function! (closed to modification violated)
  }
}

// GOOD: Open for extension, closed for modification
interface Shape {
  area(): number;
}

class Circle implements Shape {
  constructor(private r: number) {}
  area(): number { return Math.PI * this.r ** 2; }
}

class Rectangle implements Shape {
  constructor(private w: number, private h: number) {}
  area(): number { return this.w * this.h; }
}

class Triangle implements Shape {
  constructor(private base: number, private height: number) {}
  area(): number { return 0.5 * this.base * this.height; }
}

// Calculator never changes — just add new Shape implementations
class AreaCalculator {
  totalArea(shapes: Shape[]): number {
    return shapes.reduce((sum, s) => sum + s.area(), 0);
  }
}`,
        },
        {
          type: 'code',
          language: 'typescript',
          title: 'L, I, D — Liskov, Interface Segregation, Dependency Inversion',
          content: `// L — Liskov Substitution Principle
// Subclasses must be substitutable for their base class
class Bird {
  fly(): string { return 'flap flap'; }
}

// BAD: Penguin IS a Bird but CANNOT fly
class Penguin_BAD extends Bird {
  fly(): never { throw new Error('Penguins cannot fly!'); }  // violates LSP!
}

// GOOD: Segregate the interface
interface Flyable { fly(): string; }
interface Swimmable { swim(): string; }
class Eagle implements Flyable { fly() { return 'soar'; } }
class Penguin implements Swimmable { swim() { return 'splash'; } }

// I — Interface Segregation Principle
// Don't force classes to implement methods they don't need

interface WorkerInterface_BAD {
  work(): void;
  eat(): void;   // robots don't eat!
  sleep(): void; // robots don't sleep!
}

// Split into focused interfaces
interface Workable { work(): void; }
interface Eatable  { eat(): void;  }
interface Sleepable { sleep(): void; }

class HumanWorker implements Workable, Eatable, Sleepable {
  work() {} eat() {} sleep() {}
}
class RobotWorker implements Workable {
  work() {} // only implements what it needs
}

// D — Dependency Inversion Principle
// Depend on abstractions, not concretions

// BAD: high-level module depends on low-level MySQL
class OrderService_BAD {
  private db = new MySQLDatabase();  // tightly coupled to MySQL!
  createOrder(order: any) { this.db.save(order); }
}

// GOOD: depend on abstraction
interface Database {
  save(data: any): Promise<void>;
  find(id: string): Promise<any>;
}

class OrderService {
  constructor(private db: Database) {}  // inject the abstraction
  async createOrder(order: Order) { await this.db.save(order); }
}
// Can now inject MySQLDatabase, PostgresDatabase, MongoDatabase, or MockDatabase`,
        },
        {
          type: 'tip',
          title: 'When to Apply SOLID',
          content: 'Don\'t over-engineer small scripts. SOLID shines in codebases that grow over time with multiple developers. Start applying it when: a class has more than one reason to change, adding features requires modifying existing code, or you struggle to write unit tests because of tight coupling.',
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'S: One class = one responsibility. One reason to change.',
            'O: Add new behavior by adding new code (extend), not changing existing code (modify).',
            'L: Subclasses must honor the contract of their parent. Don\'t throw errors for inherited methods.',
            'I: Small, focused interfaces. Don\'t force classes to implement methods they don\'t use.',
            'D: High-level modules depend on abstractions (interfaces), not concrete implementations. This enables dependency injection and testability.',
          ],
        },
      ],
      exercises: [
        {
          id: 'se-solid-check',
          title: 'Identify SOLID Violations',
          description: 'Given a description of a class design problem, return which SOLID principle it violates: "S", "O", "L", "I", or "D".',
          type: 'coding',
          starterCode: `function identifyViolation(description) {
  // Map common violation descriptions to SOLID principles
  const violations = {
    'class handles database and email and logging': 'S',
    'adding new type requires modifying existing switch statement': 'O',
    'subclass throws error for inherited method': 'L',
    'class implements interface with unused methods': 'I',
    'high level module directly instantiates low level class': 'D',
  };
  return violations[description] || 'none';
}`,
          testCases: [
            { input: ['class handles database and email and logging'], expected: 'S' },
            { input: ['adding new type requires modifying existing switch statement'], expected: 'O' },
            { input: ['subclass throws error for inherited method'], expected: 'L' },
            { input: ['class implements interface with unused methods'], expected: 'I' },
            { input: ['high level module directly instantiates low level class'], expected: 'D' },
          ],
          hints: [
            'S = one reason to change. If class has multiple concerns, it violates S.',
            'O = new features should be added via extension, not modification.',
            'L = subclasses must be drop-in replacements for parent. No throwing errors for inherited behavior.',
          ],
        },
      ],
      quiz: [
        {
          question: 'The Dependency Inversion Principle says high-level modules should depend on:',
          options: ['Concrete implementations', 'Abstractions (interfaces)', 'Other high-level modules', 'The database layer'],
          correct: 1,
          explanation: 'DIP says both high-level and low-level modules should depend on abstractions (interfaces/abstract classes), not on each other directly. This allows swapping implementations without changing the high-level code.',
        },
        {
          type: 'fill_blank',
          question: 'The Open/Closed Principle says software should be open for [BLANK] but closed for [BLANK].',
          blanks: ['extension', 'modification'],
          explanation: 'You should be able to add new behavior (extend) without changing existing, working code (modify). This prevents introducing bugs in tested code when adding features.',
        },
        {
          type: 'debug',
          question: 'Which SOLID principle does this code violate?',
          code: `class Rectangle {
  setWidth(w) { this.w = w; }
  setHeight(h) { this.h = h; }
  area() { return this.w * this.h; }
}

class Square extends Rectangle {
  setWidth(w) { this.w = w; this.h = w; }   // forces h = w
  setHeight(h) { this.w = h; this.h = h; }  // forces w = h
}

// This breaks:
function testRectangle(r) {
  r.setWidth(4);
  r.setHeight(5);
  assert(r.area() === 20);  // fails for Square! returns 25
}`,
          language: 'javascript',
          options: [
            'Single Responsibility — Square does too much',
            'Open/Closed — Rectangle should not be extended',
            'Liskov Substitution — Square cannot be substituted for Rectangle',
            'Interface Segregation — too many methods on Rectangle',
          ],
          correct: 2,
          explanation: 'This is the classic LSP violation. A Square IS-A Rectangle mathematically, but behaviorally it cannot substitute a Rectangle (setting width independently of height breaks). LSP says substituting a subclass must not break the parent\'s behavioral contract.',
        },
      ],
    },
    {
      id: 'se-design-patterns',
      title: 'Design Patterns',
      duration: '55 min',
      sections: [
        {
          type: 'text',
          content: 'Design patterns are reusable solutions to commonly occurring problems in software design. Codified by the "Gang of Four" (GoF) in 1994. They fall into three categories: Creational (object creation), Structural (object composition), and Behavioral (object communication).',
        },
        {
          type: 'code',
          language: 'typescript',
          title: 'Creational — Singleton & Factory',
          content: `// SINGLETON — ensure only one instance exists
// Use case: database connection pool, configuration, logger
class DatabasePool {
  private static instance: DatabasePool | null = null;
  private connections: Connection[] = [];

  private constructor() {
    // Private constructor prevents direct instantiation
    this.connections = Array(10).fill(null).map(() => new Connection());
  }

  static getInstance(): DatabasePool {
    if (!DatabasePool.instance) {
      DatabasePool.instance = new DatabasePool();
    }
    return DatabasePool.instance;
  }

  getConnection(): Connection {
    return this.connections.find(c => !c.inUse)!;
  }
}

const pool1 = DatabasePool.getInstance();
const pool2 = DatabasePool.getInstance();
console.log(pool1 === pool2);  // true — same instance

// FACTORY METHOD — delegate instantiation to subclasses
// Use case: create objects without specifying exact class
interface Logger {
  log(message: string): void;
}

class ConsoleLogger implements Logger {
  log(msg: string) { console.log(\`[CONSOLE] \${msg}\`); }
}
class FileLogger implements Logger {
  log(msg: string) { fs.appendFileSync('app.log', msg + '\\n'); }
}
class CloudLogger implements Logger {
  log(msg: string) { cloudService.send(msg); }
}

// Factory — caller doesn't need to know which class is used
function createLogger(env: string): Logger {
  if (env === 'production') return new CloudLogger();
  if (env === 'test') return new ConsoleLogger();
  return new FileLogger();
}

const logger = createLogger(process.env.NODE_ENV!);
logger.log('App started');  // works regardless of environment`,
        },
        {
          type: 'code',
          language: 'typescript',
          title: 'Structural — Decorator & Adapter',
          content: `// DECORATOR — add behavior to objects without changing their class
// Use case: middleware, logging, caching, auth

interface DataFetcher {
  fetch(url: string): Promise<any>;
}

class HttpFetcher implements DataFetcher {
  async fetch(url: string): Promise<any> {
    const res = await fetch(url);
    return res.json();
  }
}

// Decorators wrap the original, adding behavior
class CachingDecorator implements DataFetcher {
  private cache = new Map<string, any>();
  constructor(private inner: DataFetcher) {}

  async fetch(url: string): Promise<any> {
    if (this.cache.has(url)) return this.cache.get(url);  // cache hit
    const data = await this.inner.fetch(url);
    this.cache.set(url, data);
    return data;
  }
}

class LoggingDecorator implements DataFetcher {
  constructor(private inner: DataFetcher) {}

  async fetch(url: string): Promise<any> {
    console.log(\`Fetching: \${url}\`);
    const start = Date.now();
    const data = await this.inner.fetch(url);
    console.log(\`Done in \${Date.now() - start}ms\`);
    return data;
  }
}

// Stack decorators — each adds a layer of behavior
const fetcher = new LoggingDecorator(
  new CachingDecorator(
    new HttpFetcher()
  )
);

// ADAPTER — make incompatible interfaces work together
// Use case: integrate third-party APIs with your system's interface
interface OurPaymentGateway {
  charge(amount: number, currency: string): Promise<boolean>;
}

// Stripe has a different API
class StripeSDK {
  async createCharge(opts: { amount_cents: number; currency: string }): Promise<{ status: string }> {
    // ... Stripe SDK call
    return { status: 'succeeded' };
  }
}

// Adapter makes Stripe look like OurPaymentGateway
class StripeAdapter implements OurPaymentGateway {
  constructor(private stripe: StripeSDK) {}

  async charge(amount: number, currency: string): Promise<boolean> {
    const result = await this.stripe.createCharge({
      amount_cents: Math.round(amount * 100),  // convert dollars to cents
      currency,
    });
    return result.status === 'succeeded';
  }
}`,
        },
        {
          type: 'code',
          language: 'typescript',
          title: 'Behavioral — Observer & Strategy',
          content: `// OBSERVER — event-driven communication between objects
// Use case: event systems, React state updates, DOM events
interface Observer<T> {
  update(data: T): void;
}

class EventEmitter<T> {
  private observers: Observer<T>[] = [];

  subscribe(observer: Observer<T>)   { this.observers.push(observer); }
  unsubscribe(observer: Observer<T>) {
    this.observers = this.observers.filter(o => o !== observer);
  }

  emit(data: T) {
    this.observers.forEach(o => o.update(data));
  }
}

// UserService emits events; other services react
const userCreated = new EventEmitter<User>();

userCreated.subscribe({ update: (user) => emailService.sendWelcome(user) });
userCreated.subscribe({ update: (user) => analyticsService.track('signup', user) });
userCreated.subscribe({ update: (user) => slackService.notify(\`New user: \${user.name}\`) });

// When a user is created, all observers are notified automatically
await userService.create(data);
userCreated.emit(newUser);

// STRATEGY — swap algorithms at runtime
// Use case: sorting, payment methods, compression algorithms
interface SortStrategy {
  sort(arr: number[]): number[];
}

class BubbleSort implements SortStrategy {
  sort(arr: number[]): number[] {
    const a = [...arr];
    for (let i = 0; i < a.length; i++)
      for (let j = 0; j < a.length - i - 1; j++)
        if (a[j] > a[j+1]) [a[j], a[j+1]] = [a[j+1], a[j]];
    return a;
  }
}

class QuickSort implements SortStrategy {
  sort(arr: number[]): number[] {
    if (arr.length <= 1) return arr;
    const pivot = arr[Math.floor(arr.length / 2)];
    const left = arr.filter(x => x < pivot);
    const mid  = arr.filter(x => x === pivot);
    const right = arr.filter(x => x > pivot);
    return [...this.sort(left), ...mid, ...this.sort(right)];
  }
}

class Sorter {
  constructor(private strategy: SortStrategy) {}
  setStrategy(s: SortStrategy) { this.strategy = s; }
  sort(arr: number[]) { return this.strategy.sort(arr); }
}

const sorter = new Sorter(new QuickSort());
sorter.sort([3, 1, 4, 1, 5]);
// Switch strategy at runtime:
sorter.setStrategy(new BubbleSort());`,
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'Singleton: one instance per app. Use for shared resources (DB pool, config). Avoid overuse — it creates hidden global state.',
            'Factory: decouple object creation from usage. Caller doesn\'t need to know which concrete class is used.',
            'Decorator: add behavior without inheritance. Stack decorators to build feature combinations.',
            'Adapter: bridge incompatible interfaces. Wrap third-party code to match your internal interface.',
            'Observer: event-driven decoupling. Publishers don\'t know who listens. Listeners don\'t know who emits.',
            'Strategy: swap algorithms/behaviors at runtime. Avoids massive if/switch chains.',
          ],
        },
      ],
      exercises: [
        {
          id: 'se-pattern-match',
          title: 'Identify the Design Pattern',
          description: 'Given a code structure description, return the design pattern name: "Singleton", "Factory", "Observer", "Strategy", "Decorator", or "Adapter".',
          type: 'coding',
          starterCode: `function identifyPattern(description) {
  const patterns = {
    'private constructor with static getInstance': 'Singleton',
    'wraps object to add behavior without changing class': 'Decorator',
    'converts interface of one class to another': 'Adapter',
    'notifies multiple subscribers when state changes': 'Observer',
    'selects algorithm at runtime via interface': 'Strategy',
    'creates objects without specifying exact class': 'Factory',
  };
  return patterns[description] || 'Unknown';
}`,
          testCases: [
            { input: ['private constructor with static getInstance'], expected: 'Singleton' },
            { input: ['wraps object to add behavior without changing class'], expected: 'Decorator' },
            { input: ['converts interface of one class to another'], expected: 'Adapter' },
            { input: ['notifies multiple subscribers when state changes'], expected: 'Observer' },
            { input: ['selects algorithm at runtime via interface'], expected: 'Strategy' },
            { input: ['creates objects without specifying exact class'], expected: 'Factory' },
          ],
          hints: [
            'Think about what problem each pattern solves.',
            'Singleton = one instance. Factory = create without knowing class. Decorator = wrap and add.',
            'Observer = pub/sub events. Strategy = swap algorithms. Adapter = convert interfaces.',
          ],
        },
      ],
      quiz: [
        {
          question: 'You need to add logging and caching to an HTTP client without modifying its class. Which pattern is most appropriate?',
          options: ['Factory', 'Singleton', 'Decorator', 'Adapter'],
          correct: 2,
          explanation: 'Decorator wraps an object and adds behavior transparently. You can stack CachingDecorator(LoggingDecorator(HttpClient)) without changing any class. This is exactly how Express middleware and Java Spring @Cacheable work.',
        },
        {
          type: 'code_predict',
          question: 'How many instances does this Singleton create?',
          code: `const a = DatabasePool.getInstance();
const b = DatabasePool.getInstance();
const c = DatabasePool.getInstance();
console.log(a === b, b === c);`,
          expected: 'true true',
          explanation: 'Singleton always returns the same instance. All three variables point to the same object, so a===b and b===c are both true.',
        },
      ],
    },
    {
      id: 'se-testing',
      title: 'Testing — Unit, Integration & TDD',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'The Testing Pyramid describes three levels: Unit tests (fast, isolated, most numerous — test individual functions), Integration tests (test multiple components together), and End-to-End tests (test full user flows in a real browser — slowest, fewest). A healthy codebase has many unit tests, moderate integration tests, and few but critical E2E tests.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Unit Testing with Jest',
          content: `// src/utils/math.js
function add(a, b) { return a + b; }
function divide(a, b) {
  if (b === 0) throw new Error('Division by zero');
  return a / b;
}

// src/utils/math.test.js
const { add, divide } = require('./math');

describe('Math utilities', () => {
  // Arrange, Act, Assert (AAA pattern)
  test('add returns sum of two numbers', () => {
    expect(add(2, 3)).toBe(5);          // exact equality
    expect(add(-1, 1)).toBe(0);
    expect(add(0.1, 0.2)).toBeCloseTo(0.3);  // floating point
  });

  test('divide returns quotient', () => {
    expect(divide(10, 2)).toBe(5);
    expect(divide(7, 2)).toBe(3.5);
  });

  test('divide throws on division by zero', () => {
    expect(() => divide(5, 0)).toThrow('Division by zero');
  });
});

// Testing async code
test('fetchUser returns user data', async () => {
  const user = await fetchUser(1);
  expect(user).toEqual({          // deep equality
    id: 1,
    name: expect.any(String),     // flexible matchers
    email: expect.stringContaining('@'),
  });
});`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Mocking — Isolate Dependencies',
          content: `// Without mocking, tests hit real database/network → slow, flaky, side effects
// Mock = replace dependency with controlled fake

const { UserService } = require('./UserService');

// jest.mock() replaces the module with auto-mocked version
jest.mock('./UserRepository');
jest.mock('./EmailService');

const { UserRepository } = require('./UserRepository');
const { EmailService } = require('./EmailService');

describe('UserService', () => {
  let service;
  let mockRepo;
  let mockEmail;

  beforeEach(() => {
    // Reset mocks before each test
    mockRepo = { save: jest.fn(), findById: jest.fn() };
    mockEmail = { sendWelcomeEmail: jest.fn() };
    service = new UserService(mockRepo, mockEmail);
  });

  test('createUser saves user and sends welcome email', async () => {
    const userData = { name: 'Fanny', email: 'fanny@test.com' };
    const savedUser = { id: 1, ...userData };

    mockRepo.save.mockResolvedValue(savedUser);      // stub return value
    mockEmail.sendWelcomeEmail.mockResolvedValue();  // stub void return

    const result = await service.createUser(userData);

    expect(mockRepo.save).toHaveBeenCalledWith(userData);     // verify call
    expect(mockEmail.sendWelcomeEmail).toHaveBeenCalledWith(savedUser);
    expect(result).toEqual(savedUser);
  });

  test('createUser throws if email already exists', async () => {
    mockRepo.save.mockRejectedValue(new Error('Duplicate email'));
    await expect(service.createUser({ email: 'dupe@test.com' }))
      .rejects.toThrow('Duplicate email');
  });
});`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'TDD — Test-Driven Development',
          content: `// TDD Cycle: RED → GREEN → REFACTOR
// 1. RED: Write a failing test first
// 2. GREEN: Write minimal code to pass
// 3. REFACTOR: Clean up while keeping tests green

// Step 1: RED — write test before implementation
test('Stack.push adds item to top', () => {
  const stack = new Stack();
  stack.push(1);
  stack.push(2);
  expect(stack.peek()).toBe(2);
  expect(stack.size()).toBe(2);
});

test('Stack.pop removes and returns top item', () => {
  const stack = new Stack();
  stack.push(10);
  stack.push(20);
  expect(stack.pop()).toBe(20);
  expect(stack.size()).toBe(1);
});

test('Stack.pop on empty throws', () => {
  const stack = new Stack();
  expect(() => stack.pop()).toThrow('Stack is empty');
});

// Step 2: GREEN — minimal implementation
class Stack {
  #items = [];
  push(item) { this.#items.push(item); }
  pop() {
    if (this.#items.length === 0) throw new Error('Stack is empty');
    return this.#items.pop();
  }
  peek() { return this.#items.at(-1); }
  size() { return this.#items.length; }
}

// Step 3: REFACTOR — improve implementation while tests stay green
// All 3 tests should now pass — we can confidently refactor`,
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'Testing pyramid: many unit tests, fewer integration, even fewer E2E. Unit tests are fast and isolated.',
            'AAA pattern: Arrange (setup), Act (call the thing), Assert (verify result).',
            'Mocks replace dependencies. Use jest.fn() for stubs, mockResolvedValue() for async.',
            'TDD: write failing test → write minimal code to pass → refactor. Never refactor without tests.',
            'Code coverage: aim for 80%+ on business logic. 100% coverage doesn\'t mean bug-free.',
          ],
        },
      ],
      exercises: [
        {
          id: 'se-stack-tdd',
          title: 'Implement a Stack (TDD Style)',
          description: 'Implement a Stack class with push(val), pop(), peek(), isEmpty(), and size() methods. pop() on empty stack should return null (not throw for this exercise).',
          type: 'coding',
          starterCode: `function Stack() {
  this.items = [];

  this.push = function(val) {
    // add val to top of stack

  };

  this.pop = function() {
    // remove and return top item, return null if empty

  };

  this.peek = function() {
    // return top item without removing, return null if empty

  };

  this.isEmpty = function() {
    // return true if empty

  };

  this.size = function() {
    // return number of items

  };
}`,
          testCases: [
            { input: [['push',1,'push',2,'push',3,'peek']], expected: 3 },
            { input: [['push',5,'push',10,'pop','pop','pop']], expected: null },
            { input: [['isEmpty']], expected: true },
            { input: [['push',1,'push',2,'size']], expected: 2 },
          ],
          hints: [
            'Use this.items array as the backing store',
            'push → array.push, pop → array.pop (return null if empty)',
            'peek → items[items.length-1] (return null if empty)',
          ],
        },
      ],
      quiz: [
        {
          question: 'In Test-Driven Development, what is the correct order of steps?',
          options: [
            'Write code → Write test → Refactor',
            'Write test (fail) → Write code (pass) → Refactor',
            'Write test → Refactor → Write code',
            'Write code → Refactor → Write test',
          ],
          correct: 1,
          explanation: 'TDD follows Red-Green-Refactor: (1) Write a failing test first to define expected behavior, (2) Write the minimum code to make it pass, (3) Refactor with confidence that tests will catch regressions.',
        },
        {
          type: 'fill_blank',
          question: 'In testing, a [BLANK] replaces a real dependency with a controlled fake. The AAA pattern stands for [BLANK], Act, Assert.',
          blanks: ['mock', 'Arrange'],
          explanation: 'Mocks let you test code in isolation without hitting real databases or APIs. The AAA pattern keeps tests readable: Arrange (set up state and stubs), Act (call the function), Assert (verify the result).',
        },
      ],
    },
    ...softwareEngineeringExtraLessons,
  ],
};
