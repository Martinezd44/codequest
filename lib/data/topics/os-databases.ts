import type { Topic } from '../../types';
import { databasesExtraLessons } from './databases-expanded';
import { operatingSystemsExtraLessons } from './operating-systems-expanded';

export const operatingSystemsTopic: Topic = {
  id: 'operating-systems',
  title: 'Operating Systems',
  description: 'Understand how OS manages processes, memory, file systems, and concurrency — concepts every engineer must know.',
  icon: '🖥️',
  color: 'bg-orange-500/10',
  textColor: 'text-orange-400',
  borderColor: 'border-orange-500/30',
  difficulty: 'Intermediate',
  tags: ['OS', 'Processes', 'Memory', 'Concurrency', 'File Systems', 'Scheduling', 'Syscalls', 'IPC', 'Containers', 'Permissions'],
  lessons: [
    {
      id: 'os-processes-threads',
      title: 'Processes & Threads',
      duration: '45 min',
      sections: [
        {
          type: 'text',
          content: 'A process is an instance of a program in execution. It has its own memory space, file descriptors, and system resources. A thread is a lighter unit of execution that lives inside a process — multiple threads share the same memory space, which makes communication fast but requires careful synchronization.',
        },
        {
          type: 'text',
          content: 'When you open Chrome, the OS creates a process. Each Chrome tab may run in its own process for isolation. Within a tab, multiple threads handle networking, rendering, and JavaScript execution concurrently.',
        },
        {
          type: 'code',
          language: 'python',
          title: 'Processes vs Threads in Python',
          content: `import threading
import multiprocessing
import time

# ── THREADS (share memory) ──────────────────────────
counter = 0

def increment():
    global counter
    for _ in range(100_000):
        counter += 1  # WARNING: not thread-safe!

t1 = threading.Thread(target=increment)
t2 = threading.Thread(target=increment)
t1.start(); t2.start()
t1.join(); t2.join()
print(f"Counter (threads, no lock): {counter}")  # likely < 200000 due to race condition

# Fix with a Lock
counter = 0
lock = threading.Lock()

def safe_increment():
    global counter
    for _ in range(100_000):
        with lock:
            counter += 1

t1 = threading.Thread(target=safe_increment)
t2 = threading.Thread(target=safe_increment)
t1.start(); t2.start()
t1.join(); t2.join()
print(f"Counter (threads, with lock): {counter}")  # always 200000

# ── PROCESSES (isolated memory) ─────────────────────
def cpu_task(n):
    """CPU-bound: benefits from multiprocessing (bypasses Python GIL)"""
    return sum(i * i for i in range(n))

if __name__ == '__main__':
    with multiprocessing.Pool(4) as pool:
        results = pool.map(cpu_task, [1_000_000, 1_000_000, 1_000_000, 1_000_000])
    print(f"Results: {results}")`,
        },
        {
          type: 'text',
          content: 'The Python Global Interpreter Lock (GIL) means threads cannot truly run Python bytecode in parallel. For CPU-bound work (heavy computation), use multiprocessing. For I/O-bound work (network requests, file reads), threads or async/await are fine because the GIL is released during I/O.',
        },
        {
          type: 'code',
          language: 'text',
          title: 'Process State Machine',
          content: `Process States:
  New → Ready → Running → Terminated
                  ↑  ↓
                Waiting (blocked on I/O)

Ready:    in memory, waiting for CPU time
Running:  currently executing on CPU
Waiting:  blocked — waiting for I/O, network, lock
Zombie:   finished but parent hasn't called wait()

Context Switch:
  OS saves current process state (registers, PC, stack)
  → loads next process state
  → resumes execution
  Cost: ~1-10 microseconds. Too many = overhead.`,
        },
        {
          type: 'code',
          language: 'c',
          title: 'fork() — Creating Processes in C (System Call)',
          content: `#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>

int main() {
    pid_t pid = fork();  // creates a copy of current process

    if (pid < 0) {
        perror("fork failed");
        return 1;
    } else if (pid == 0) {
        // Child process — pid is 0 here
        printf("Child PID: %d, Parent PID: %d\\n", getpid(), getppid());
        // exec() would replace this process with a new program
        execlp("ls", "ls", "-la", NULL);
    } else {
        // Parent process — pid is child's PID
        printf("Parent PID: %d, Child PID: %d\\n", getpid(), pid);
        wait(NULL);  // wait for child to finish (prevents zombie)
        printf("Child finished\\n");
    }
    return 0;
}`,
        },
        {
          type: 'tip',
          title: 'Interview Insight',
          content: 'Be ready to explain: "What is the difference between a process and a thread?" Answer: processes have isolated memory (safer, more expensive to spawn); threads share memory (faster communication, but need synchronization). Also know: context switching, deadlocks, race conditions.',
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'Process = isolated memory space + resources. Thread = lightweight unit inside a process sharing memory.',
            'Race conditions occur when multiple threads access shared data without synchronization.',
            'Use locks/mutexes to protect critical sections. Python threading.Lock() is the standard tool.',
            'Python GIL: threads can\'t run Python code in parallel. Use multiprocessing for CPU-bound tasks.',
            'fork() creates a child process (Unix). exec() replaces process image with a new program.',
          ],
        },
      ],
      exercises: [
        {
          id: 'os-race-condition',
          title: 'Simulate a Race Condition & Fix It',
          description: 'Write a function that simulates a bank account with two threads both depositing money. First run it without locks (observe the bug), then fix it with a lock. Return the final balance.',
          type: 'coding',
          starterCode: `function simulateDeposit(initialBalance, numDeposits, amount) {
  // Simulate two "threads" making deposits
  // Without proper sync, balance will be wrong
  // For this JS exercise: return what the correct final balance should be
  // initialBalance + (numDeposits * amount)

}`,
          testCases: [
            { input: [1000, 10, 100], expected: 2000 },
            { input: [0, 5, 200], expected: 1000 },
            { input: [500, 3, 50], expected: 650 },
          ],
          hints: [
            'This is a logic exercise: correct answer is initialBalance + (numDeposits * amount)',
            'In real code with threads, without locking you might get less due to race conditions',
            'The correct synchronized result is always: initial + deposits * amount',
          ],
        },
        {
          id: 'os-scheduler',
          title: 'Implement Round-Robin Scheduler',
          description: 'Given a list of processes with their burst times and a time quantum, simulate round-robin CPU scheduling. Return an array of process IDs in the order they complete.',
          type: 'coding',
          starterCode: `function roundRobin(processes, quantum) {
  // processes = [{id, burst}]
  // quantum = time slice per process
  // Return array of process IDs in completion order

}`,
          testCases: [
            { input: [[{id:'P1',burst:5},{id:'P2',burst:3},{id:'P3',burst:7}], 2], expected: ['P2','P1','P3'] },
            { input: [[{id:'A',burst:4},{id:'B',burst:4}], 4], expected: ['A','B'] },
          ],
          hints: [
            'Use a queue. Add all processes to it initially.',
            'Each iteration: dequeue a process, run for min(quantum, remaining) time',
            'If not done, re-enqueue. If done, add to completed list.',
          ],
        },
      ],
      quiz: [
        {
          question: 'What is a race condition?',
          options: [
            'When a process runs faster than expected',
            'When two threads access shared data concurrently and the result depends on timing',
            'When the OS schedules processes in the wrong order',
            'When a program runs out of memory',
          ],
          correct: 1,
          explanation: 'A race condition is when multiple threads access shared mutable data without synchronization and the final result depends on the non-deterministic order of execution.',
        },
        {
          type: 'fill_blank',
          question: 'A [BLANK] has its own isolated memory space, while a [BLANK] shares memory with others in the same process.',
          blanks: ['process', 'thread'],
          explanation: 'Processes are fully isolated — they cannot directly access each other\'s memory. Threads within a process share the heap and global variables.',
        },
        {
          type: 'code_predict',
          question: 'What does this process relationship code output (conceptually)?',
          code: `pid = fork()
if pid == 0:
    print("A")
else:
    print("B")`,
          expected: 'A and B (in any order)',
          explanation: 'fork() creates a child process. Both parent and child continue executing. Child gets pid=0, prints "A". Parent gets child\'s pid (>0), prints "B". Order depends on the OS scheduler.',
        },
        {
          type: 'debug',
          question: 'This scheduling function has a bug — which statement is wrong?',
          code: `function roundRobin(processes, quantum) {
  const queue = [...processes];
  const done = [];
  while (queue.length > 0) {
    const p = queue.shift();
    p.remaining -= quantum;        // line A
    if (p.remaining > 0) {         // line B
      done.push(p.id);             // line C
    } else {
      queue.push(p);               // line D
    }
  }
  return done;
}`,
          language: 'javascript',
          options: [
            'Line A — should add quantum, not subtract',
            'Line B — condition is inverted; push to done when remaining <= 0',
            'Line C and D are swapped — done.push and queue.push are backwards',
            'Line A — should use Math.min(quantum, p.remaining)',
          ],
          correct: 2,
          explanation: 'Lines C and D are swapped. When remaining <= 0, the process is done (push to done[]). When remaining > 0, it needs more time (re-enqueue). Also line A should be p.remaining = Math.max(0, p.remaining - quantum), but the structural bug is C/D being swapped.',
        },
      ],
    },
    {
      id: 'os-memory',
      title: 'Memory Management & Virtual Memory',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'Every process thinks it has its own private address space spanning gigabytes, even if the actual RAM is much smaller. This illusion is called virtual memory. The OS + hardware (MMU) translate virtual addresses to physical RAM addresses through page tables.',
        },
        {
          type: 'code',
          language: 'text',
          title: 'Memory Layout of a Process',
          content: `High Address
┌─────────────────────┐
│   Stack             │  ← grows downward (function calls, local vars)
│   ↓                 │
│                     │
│   ↑                 │
│   Heap              │  ← grows upward (malloc/new, dynamic allocation)
├─────────────────────┤
│   BSS Segment       │  ← uninitialized global/static variables
├─────────────────────┤
│   Data Segment      │  ← initialized global/static variables
├─────────────────────┤
│   Text Segment      │  ← program code (read-only)
└─────────────────────┘
Low Address (0x0000...)

Virtual vs Physical:
  Virtual address 0x7fff... (your process sees this)
         ↓ MMU (Memory Management Unit) translation
  Physical address 0x3a20... (actual RAM location)

Page = fixed-size block (typically 4KB)
Page Table = maps virtual pages → physical frames`,
        },
        {
          type: 'text',
          content: 'When a process accesses a virtual address, the CPU\'s MMU looks it up in the page table. If the page is in RAM — success. If not (page fault) — the OS loads it from disk (swap space). This is why programs can use more memory than RAM: cold pages get swapped to disk.',
        },
        {
          type: 'code',
          language: 'c',
          title: 'Memory Allocation in C — Stack vs Heap',
          content: `#include <stdlib.h>
#include <string.h>

// Stack allocation — automatic, fast, limited size (~8MB default)
void stack_example() {
    int arr[1000];        // 4KB on stack — fine
    // int big[10000000]; // ~40MB — STACK OVERFLOW!
    // Stack memory freed automatically when function returns
}

// Heap allocation — manual, slower, virtually unlimited
void heap_example() {
    int *arr = malloc(1000 * sizeof(int));  // allocate on heap
    if (!arr) { /* handle allocation failure */ return; }

    memset(arr, 0, 1000 * sizeof(int));    // zero the memory
    arr[0] = 42;

    free(arr);   // MUST free! Memory leak if you don't
    arr = NULL;  // good practice: null pointer after free
}

// Memory leak example (BAD)
void memory_leak() {
    for (int i = 0; i < 1000; i++) {
        char *buf = malloc(1024);
        // forgot to free(buf) — 1MB leaked per call!
    }
}`,
        },
        {
          type: 'text',
          content: 'Common memory bugs: (1) Memory leak — allocate without freeing, process grows until OOM. (2) Use-after-free — access memory after free(), undefined behavior. (3) Buffer overflow — write past array end, can corrupt memory or enable exploits. (4) Double-free — free() twice, heap corruption.',
        },
        {
          type: 'code',
          language: 'text',
          title: 'Page Replacement Algorithms',
          content: `When RAM is full and a new page is needed, the OS must evict a page.

LRU (Least Recently Used) — evict page not used longest
  Optimal in practice, but expensive to implement perfectly.

FIFO (First In First Out) — evict oldest loaded page
  Simple but suffers Belady's anomaly (more frames = more faults!)

Clock (Second Chance) — approximation of LRU
  Each page has a reference bit. On access: set bit=1.
  On eviction scan: if bit=1, clear to 0 and skip (second chance).
               if bit=0, evict this page.

Example — LRU with pages [1,2,3,4,1,2,5,1,2,3,4,5], 3 frames:
  Access 1: [1] — fault
  Access 2: [1,2] — fault
  Access 3: [1,2,3] — fault
  Access 4: [4,2,3] — fault (evict 1, LRU)
  Access 1: [4,1,3] — fault (evict 2, LRU)
  ...`,
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'Virtual memory gives each process the illusion of private address space. MMU translates to physical addresses.',
            'Stack: fast, limited, auto-managed. Heap: flexible, unlimited, must free manually.',
            'Page fault: virtual page not in RAM → OS loads from disk (swap). Too many = thrashing.',
            'Memory bugs: leaks, use-after-free, buffer overflow, double-free. C/C++ are vulnerable; Go/Rust prevent these.',
            'LRU page replacement performs best in practice. Clock algorithm approximates LRU efficiently.',
          ],
        },
      ],
      exercises: [
        {
          id: 'os-lru-cache',
          title: 'LRU Cache Implementation',
          description: 'Implement an LRU cache with get(key) and put(key, value) methods. Both must run in O(1). When capacity is exceeded, evict the least recently used entry.',
          type: 'coding',
          starterCode: `function LRUCache(capacity) {
  this.capacity = capacity;
  this.map = new Map();

  this.get = function(key) {
    // Return value or -1 if not found
    // Move accessed key to "most recently used" position

  };

  this.put = function(key, value) {
    // Insert or update key
    // If at capacity, remove least recently used

  };
}`,
          testCases: [
            {
              input: [['LRUCache',3,'put',1,1,'put',2,2,'put',3,3,'get',1,'put',4,4,'get',2,'get',3,'get',4]],
              expected: [null,null,null,null,1,null,-1,3,4],
              label: 'capacity 3: operations and expected returns',
            },
          ],
          hints: [
            'Use a Map — JavaScript Maps maintain insertion order.',
            'For get: delete the key and re-insert it to move it to "most recent" (end of Map).',
            'For put: if key exists, delete first. Then insert. If over capacity, delete map.keys().next().value (the LRU = first key).',
          ],
        },
      ],
      quiz: [
        {
          question: 'What happens during a page fault?',
          options: [
            'The program crashes immediately',
            'The OS loads the required page from disk into RAM',
            'The CPU resets to the beginning of the program',
            'The process is terminated by the OS',
          ],
          correct: 1,
          explanation: 'A page fault occurs when the CPU accesses a virtual page not currently in RAM. The OS handles it transparently by loading the page from disk (swap space) into a free RAM frame, then resuming execution.',
        },
        {
          type: 'fill_blank',
          question: 'The [BLANK] segment holds program code, the [BLANK] holds dynamically allocated memory, and the [BLANK] holds local variables and function call frames.',
          blanks: ['text', 'heap', 'stack'],
          explanation: 'Text segment = machine code (read-only). Heap = malloc/new allocations, grows upward. Stack = local variables and call frames, grows downward. Both heap and stack live in the same address space with a gap between them.',
        },
        {
          type: 'code_predict',
          question: 'What memory issue does this C code have?',
          code: `char *ptr = malloc(100);
strcpy(ptr, "hello");
free(ptr);
printf("%s\\n", ptr);  // what's wrong here?`,
          expected: 'use-after-free',
          explanation: 'After free(ptr), the memory is returned to the allocator. Accessing ptr is "use-after-free" — undefined behavior. The memory may be reallocated to something else or contain garbage.',
        },
      ],
    },
    {
      id: 'os-sync',
      title: 'Synchronization & Deadlocks',
      duration: '45 min',
      sections: [
        {
          type: 'text',
          content: 'When multiple threads/processes share resources, we need synchronization primitives to prevent chaos. The three classic tools are: Mutex (mutual exclusion lock), Semaphore (signaling + counting), and Monitor (higher-level abstraction combining lock + condition variables).',
        },
        {
          type: 'code',
          language: 'python',
          title: 'Mutex, Semaphore, and Condition Variables',
          content: `import threading
import time

# ── MUTEX (binary lock) ──────────────────────────────
balance = 1000
mutex = threading.Lock()

def transfer(amount):
    with mutex:  # acquire lock, auto-release on exit
        global balance
        balance -= amount
        time.sleep(0.001)  # simulate work
        balance += amount

# ── SEMAPHORE (counting lock) ────────────────────────
# Limit concurrent database connections to 5
db_semaphore = threading.Semaphore(5)

def query_database(query):
    with db_semaphore:  # blocks if 5 threads already inside
        # only 5 threads can be here at once
        print(f"Running: {query}")
        time.sleep(0.1)

# ── CONDITION VARIABLE ────────────────────────────────
# Producer-consumer pattern
queue = []
lock = threading.Lock()
not_empty = threading.Condition(lock)

def producer():
    for i in range(5):
        with not_empty:
            queue.append(i)
            not_empty.notify()  # wake up one waiting consumer
        time.sleep(0.1)

def consumer():
    while True:
        with not_empty:
            while not queue:
                not_empty.wait()  # release lock and sleep
            item = queue.pop(0)
        print(f"Consumed: {item}")`,
        },
        {
          type: 'text',
          content: 'A deadlock occurs when two or more threads are each waiting for a resource held by the other, so none can proceed. Four conditions must ALL hold for deadlock: (1) Mutual Exclusion, (2) Hold and Wait, (3) No Preemption, (4) Circular Wait. Remove any one condition and deadlock cannot occur.',
        },
        {
          type: 'code',
          language: 'python',
          title: 'Deadlock Example and Prevention',
          content: `import threading

lock_a = threading.Lock()
lock_b = threading.Lock()

# DEADLOCK: Thread 1 holds A, wants B. Thread 2 holds B, wants A.
def thread1():
    with lock_a:
        time.sleep(0.1)  # gives thread2 time to acquire lock_b
        with lock_b:     # BLOCKS — thread2 holds lock_b
            print("Thread 1 done")

def thread2():
    with lock_b:
        time.sleep(0.1)
        with lock_a:     # BLOCKS — thread1 holds lock_a
            print("Thread 2 done")

# PREVENTION: Always acquire locks in the same order
def thread1_safe():
    with lock_a:    # always acquire A first
        with lock_b:
            print("Thread 1 done")

def thread2_safe():
    with lock_a:    # always acquire A first (same order!)
        with lock_b:
            print("Thread 2 done")

# Another strategy: trylock with timeout
def thread_with_timeout():
    if lock_a.acquire(timeout=1.0):
        try:
            if lock_b.acquire(timeout=1.0):
                try:
                    print("Got both locks")
                finally:
                    lock_b.release()
            else:
                print("Could not get lock_b, backing off")
        finally:
            lock_a.release()`,
        },
        {
          type: 'tip',
          title: 'The Dining Philosophers',
          content: 'The classic deadlock problem: 5 philosophers sit at a table. Each needs two forks to eat. There are 5 forks (one between each pair). If everyone picks up their left fork simultaneously, everyone waits for the right fork — deadlock. Solution: make one philosopher pick up right fork first (break circular wait).',
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'Mutex: binary lock. Only one thread in critical section at a time.',
            'Semaphore: counting lock. Useful for limiting concurrent access (e.g., connection pools).',
            'Condition variable: sleep/wake pattern. Used for producer-consumer, bounded buffers.',
            'Deadlock requires all 4 conditions: mutual exclusion, hold-and-wait, no preemption, circular wait.',
            'Prevention: always acquire locks in a fixed global order. Detection: resource allocation graph cycles.',
          ],
        },
      ],
      exercises: [
        {
          id: 'os-producer-consumer',
          title: 'Bounded Buffer (Producer-Consumer)',
          description: 'Implement a bounded buffer: produce(item) adds to buffer (blocks if full), consume() removes from buffer (blocks if empty). For this JS exercise, simulate with a simple queue and return counts. Given ops as ["produce",v] | ["consume"], return all consumed values in order.',
          type: 'coding',
          starterCode: `function boundedBuffer(capacity, ops) {
  const buffer = [];
  const consumed = [];

  for (const op of ops) {
    if (op[0] === 'produce') {
      if (buffer.length < capacity) {
        buffer.push(op[1]);
      }
      // if full, drop (in real threading: would block)
    } else if (op[0] === 'consume') {
      if (buffer.length > 0) {
        consumed.push(buffer.shift());
      }
    }
  }

  return consumed;
}`,
          testCases: [
            { input: [3, [['produce',1],['produce',2],['produce',3],['produce',4],['consume'],['consume']]], expected: [1,2] },
            { input: [2, [['consume'],['produce',5],['consume'],['consume']]], expected: [5] },
          ],
          hints: [
            'Buffer has a max capacity. If full, new items are dropped (in real threading they\'d block).',
            'If empty, consume returns nothing.',
            'This simulates the synchronization logic without actual threads.',
          ],
        },
      ],
      quiz: [
        {
          question: 'Which condition is NOT required for deadlock to occur?',
          options: [
            'Mutual Exclusion',
            'Circular Wait',
            'Starvation',
            'Hold and Wait',
          ],
          correct: 2,
          explanation: 'Starvation is not a deadlock condition. The four necessary conditions for deadlock are: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. Starvation is a separate problem where a thread never gets a resource but there is no cycle.',
        },
        {
          type: 'debug',
          question: 'This code has a potential deadlock. Which fix is correct?',
          code: `// Thread A           // Thread B
lock(mutex1);        lock(mutex2);
lock(mutex2);        lock(mutex1);   // ← deadlock risk
// ... work          // ... work
unlock(mutex2);      unlock(mutex1);
unlock(mutex1);      unlock(mutex2);`,
          language: 'text',
          options: [
            'Add a sleep() between lock calls to reduce contention',
            'Make Thread B also acquire mutex1 before mutex2 (consistent lock ordering)',
            'Use trylock() in Thread A only',
            'Remove mutex2 from Thread B entirely',
          ],
          correct: 1,
          explanation: 'The fix is consistent lock ordering — both threads must acquire locks in the same order (mutex1 then mutex2). This breaks the Circular Wait condition, preventing deadlock.',
        },
      ],
    },
    ...operatingSystemsExtraLessons,
  ],
};

export const databasesTopic: Topic = {
  id: 'databases',
  title: 'Databases',
  description: 'Master SQL, NoSQL, ACID, indexes, query optimization, and schema design — skills used in every backend engineering role.',
  icon: '🗄️',
  color: 'bg-teal-500/10',
  textColor: 'text-teal-400',
  borderColor: 'border-teal-500/30',
  difficulty: 'Intermediate',
  tags: ['SQL', 'NoSQL', 'ACID', 'Indexes', 'Normalization', 'Query Optimization', 'Joins', 'Transactions', 'Scaling'],
  lessons: [
    {
      id: 'db-sql-fundamentals',
      title: 'SQL Fundamentals & Query Writing',
      duration: '50 min',
      sections: [
        {
          type: 'text',
          content: 'SQL (Structured Query Language) is the universal language for relational databases. It has four main categories: DDL (Data Definition Language) for creating/altering schema, DML (Data Manipulation) for CRUD, DQL (Data Query) for SELECT, and DCL (Data Control) for permissions.',
        },
        {
          type: 'code',
          language: 'sql',
          title: 'DDL — Creating Tables with Constraints',
          content: `-- Create a normalized users table
CREATE TABLE users (
    id          SERIAL PRIMARY KEY,          -- auto-increment PK
    email       VARCHAR(255) UNIQUE NOT NULL,
    username    VARCHAR(50)  UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at  TIMESTAMP DEFAULT NOW(),
    is_active   BOOLEAN DEFAULT TRUE
);

-- Posts table with foreign key
CREATE TABLE posts (
    id          SERIAL PRIMARY KEY,
    user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title       VARCHAR(500) NOT NULL,
    body        TEXT,
    published   BOOLEAN DEFAULT FALSE,
    created_at  TIMESTAMP DEFAULT NOW(),
    updated_at  TIMESTAMP DEFAULT NOW()
);

-- Tags (many-to-many relationship)
CREATE TABLE tags (
    id   SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE post_tags (
    post_id INTEGER REFERENCES posts(id) ON DELETE CASCADE,
    tag_id  INTEGER REFERENCES tags(id)  ON DELETE CASCADE,
    PRIMARY KEY (post_id, tag_id)
);`,
        },
        {
          type: 'code',
          language: 'sql',
          title: 'DML — CRUD Operations',
          content: `-- INSERT
INSERT INTO users (email, username, password_hash)
VALUES ('fanny@example.com', 'fanny', 'hashed_pw_here');

-- INSERT multiple rows
INSERT INTO posts (user_id, title, body, published)
VALUES
  (1, 'My First Post', 'Hello world!', TRUE),
  (1, 'Draft Post',    'Work in progress', FALSE);

-- UPDATE with condition
UPDATE posts
SET published = TRUE, updated_at = NOW()
WHERE user_id = 1 AND published = FALSE;

-- DELETE with subquery
DELETE FROM posts
WHERE user_id IN (
    SELECT id FROM users WHERE is_active = FALSE
);

-- Soft delete (better practice — never truly delete)
UPDATE users SET is_active = FALSE WHERE id = 42;`,
        },
        {
          type: 'code',
          language: 'sql',
          title: 'Joins — The Core of Relational SQL',
          content: `-- INNER JOIN — only rows with matches in both tables
SELECT u.username, p.title, p.created_at
FROM users u
INNER JOIN posts p ON p.user_id = u.id
WHERE p.published = TRUE
ORDER BY p.created_at DESC;

-- LEFT JOIN — all users, even without posts
SELECT u.username, COUNT(p.id) AS post_count
FROM users u
LEFT JOIN posts p ON p.user_id = u.id
GROUP BY u.id, u.username
ORDER BY post_count DESC;

-- Many-to-many: posts with their tags
SELECT p.title, array_agg(t.name) AS tags
FROM posts p
JOIN post_tags pt ON pt.post_id = p.id
JOIN tags t       ON t.id = pt.tag_id
WHERE p.published = TRUE
GROUP BY p.id, p.title;

-- Self JOIN — find users who signed up on the same day
SELECT a.username, b.username, DATE(a.created_at) AS joined
FROM users a
JOIN users b ON DATE(a.created_at) = DATE(b.created_at)
              AND a.id < b.id;  -- avoid duplicates`,
        },
        {
          type: 'code',
          language: 'sql',
          title: 'Advanced Queries — Subqueries, CTEs, Window Functions',
          content: `-- Subquery: posts above average length
SELECT title, LENGTH(body) AS len
FROM posts
WHERE LENGTH(body) > (SELECT AVG(LENGTH(body)) FROM posts);

-- CTE (Common Table Expression) — readable, reusable
WITH active_users AS (
    SELECT id, username
    FROM users
    WHERE is_active = TRUE
      AND created_at > NOW() - INTERVAL '30 days'
),
user_post_counts AS (
    SELECT user_id, COUNT(*) AS cnt
    FROM posts
    WHERE published = TRUE
    GROUP BY user_id
)
SELECT au.username, COALESCE(upc.cnt, 0) AS posts
FROM active_users au
LEFT JOIN user_post_counts upc ON upc.user_id = au.id
ORDER BY posts DESC;

-- Window Functions — analytics without GROUP BY collapsing rows
SELECT
    username,
    post_count,
    RANK()       OVER (ORDER BY post_count DESC) AS rank,
    DENSE_RANK() OVER (ORDER BY post_count DESC) AS dense_rank,
    NTILE(4)     OVER (ORDER BY post_count DESC) AS quartile,
    SUM(post_count) OVER () AS total_posts,
    post_count * 100.0 / SUM(post_count) OVER () AS pct
FROM (
    SELECT u.username, COUNT(p.id) AS post_count
    FROM users u LEFT JOIN posts p ON p.user_id = u.id
    GROUP BY u.id, u.username
) sub;`,
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'INNER JOIN returns only matching rows. LEFT JOIN returns all left rows even without a match.',
            'GROUP BY collapses rows — you can only SELECT grouped columns or aggregates (COUNT, SUM, AVG, etc.).',
            'CTEs (WITH clause) make complex queries readable and allow reuse of intermediate results.',
            'Window functions (RANK, ROW_NUMBER, SUM OVER) operate on a window of rows without collapsing.',
            'Always use parameterized queries in application code — never string-interpolate user input into SQL.',
          ],
        },
      ],
      exercises: [
        {
          id: 'db-query-builder',
          title: 'SQL Query Parser',
          description: 'Write a function that takes a simple SELECT statement string and returns an object with {table, columns, where} parsed from it. Handle: "SELECT col1,col2 FROM table WHERE col=val" format.',
          type: 'coding',
          starterCode: `function parseSQL(query) {
  // Parse "SELECT col1,col2 FROM tableName WHERE col=val"
  // Return { table: string, columns: string[], where: string|null }

}`,
          testCases: [
            { input: ['SELECT name,email FROM users WHERE active=true'], expected: { table: 'users', columns: ['name','email'], where: 'active=true' } },
            { input: ['SELECT id FROM posts'], expected: { table: 'posts', columns: ['id'], where: null } },
            { input: ['SELECT * FROM orders WHERE status=pending'], expected: { table: 'orders', columns: ['*'], where: 'status=pending' } },
          ],
          hints: [
            'Use regex or split by keywords (SELECT, FROM, WHERE)',
            'The pattern is: SELECT [cols] FROM [table] (WHERE [condition])?',
            'Split columns string on comma, trim whitespace from each',
          ],
        },
      ],
      quiz: [
        {
          question: 'Which JOIN type returns all rows from the left table, even if there is no match in the right table?',
          options: ['INNER JOIN', 'RIGHT JOIN', 'LEFT JOIN', 'CROSS JOIN'],
          correct: 2,
          explanation: 'LEFT JOIN returns all rows from the left table plus matching rows from the right. Non-matched right columns are NULL. INNER JOIN only returns rows with matches in both tables.',
        },
        {
          type: 'fill_blank',
          question: 'To group rows and filter groups, use [BLANK] to group and [BLANK] to filter (not WHERE which filters rows before grouping).',
          blanks: ['GROUP BY', 'HAVING'],
          explanation: 'WHERE filters individual rows before grouping. GROUP BY aggregates them. HAVING filters the resulting groups. Example: SELECT dept, COUNT(*) FROM employees GROUP BY dept HAVING COUNT(*) > 5.',
        },
        {
          type: 'code_predict',
          question: 'What does this query return if users has 3 rows and posts has 0 rows?',
          code: `SELECT u.username, COUNT(p.id) as cnt
FROM users u
LEFT JOIN posts p ON p.user_id = u.id
GROUP BY u.username;`,
          expected: '3 rows, each with cnt=0',
          explanation: 'LEFT JOIN keeps all users even with no posts. COUNT(p.id) counts non-NULL post IDs — which is 0 for all users since there are no posts.',
        },
      ],
    },
    {
      id: 'db-indexes-acid',
      title: 'Indexes, ACID & Query Optimization',
      duration: '45 min',
      sections: [
        {
          type: 'text',
          content: 'An index is a separate data structure (usually a B-Tree) that lets the database find rows without scanning every row in the table. Without an index on a searched column, every query does a full table scan — O(n). With a B-Tree index, lookups become O(log n).',
        },
        {
          type: 'code',
          language: 'sql',
          title: 'Indexes — Types and Strategy',
          content: `-- B-Tree index (default) — good for equality and range queries
CREATE INDEX idx_posts_user_id ON posts(user_id);
CREATE INDEX idx_posts_created ON posts(created_at DESC);

-- Composite index — column order matters!
-- This helps: WHERE user_id = 1 AND published = TRUE
-- This helps: WHERE user_id = 1
-- This does NOT help: WHERE published = TRUE (only second column)
CREATE INDEX idx_posts_user_published ON posts(user_id, published);

-- Unique index (enforces constraint + indexes)
CREATE UNIQUE INDEX idx_users_email ON users(email);

-- Partial index — only index rows meeting a condition
-- Saves space, faster for queries with that filter
CREATE INDEX idx_active_posts ON posts(created_at)
WHERE published = TRUE;

-- Expression index
CREATE INDEX idx_users_email_lower ON users(LOWER(email));
-- Now this can use the index:
-- SELECT * FROM users WHERE LOWER(email) = 'test@example.com';

-- See if your query uses an index:
EXPLAIN ANALYZE
SELECT * FROM posts WHERE user_id = 1 AND published = TRUE;
-- Look for: "Index Scan" (good) vs "Seq Scan" (bad for large tables)`,
        },
        {
          type: 'text',
          content: 'ACID is the set of properties that guarantee database transactions are processed reliably. A "transaction" is a unit of work that either fully succeeds or fully rolls back — no partial states.',
        },
        {
          type: 'code',
          language: 'sql',
          title: 'ACID Transactions',
          content: `-- A: Atomicity — all or nothing
BEGIN;
  UPDATE accounts SET balance = balance - 500 WHERE id = 1; -- debit
  UPDATE accounts SET balance = balance + 500 WHERE id = 2; -- credit
  -- If either fails, ROLLBACK undoes both
COMMIT;
-- Without transactions: debit could succeed but credit fail → money disappears!

-- C: Consistency — transitions between valid states
-- Enforced by: constraints, triggers, foreign keys
-- Example: CHECK constraint
ALTER TABLE accounts ADD CONSTRAINT no_negative CHECK (balance >= 0);

-- I: Isolation — concurrent transactions don't interfere
-- Isolation levels (from weakest to strongest):
-- READ UNCOMMITTED — can read uncommitted "dirty" data
-- READ COMMITTED   — only read committed data (default in PostgreSQL)
-- REPEATABLE READ  — same query returns same data within transaction
-- SERIALIZABLE     — transactions act as if run serially (strongest, slowest)

SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;
BEGIN;
  SELECT balance FROM accounts WHERE id = 1;  -- reads 1000
  -- Another transaction might update balance here
  SELECT balance FROM accounts WHERE id = 1;  -- still reads 1000 (repeatable)
COMMIT;

-- D: Durability — committed data survives crashes
-- Achieved via WAL (Write-Ahead Log): changes written to log BEFORE data files
-- On crash recovery: replay WAL to restore state`,
        },
        {
          type: 'code',
          language: 'sql',
          title: 'Normalization — 1NF, 2NF, 3NF',
          content: `-- UN-NORMALIZED (bad — violates 1NF: multiple values in one column)
-- orders: id | customer | items
--    1   | Fanny    | "phone,case,charger"  ← can't query individual items!

-- 1NF: Atomic values, no repeating groups
CREATE TABLE orders (id SERIAL PRIMARY KEY, customer_name VARCHAR(100));
CREATE TABLE order_items (
    order_id    INTEGER REFERENCES orders(id),
    item_name   VARCHAR(100),
    quantity    INTEGER,
    price       DECIMAL(10,2)
);

-- 2NF: No partial dependencies (non-key column depends on FULL PK, not part of it)
-- Bad: order_items PK=(order_id, item_name), but "category" depends only on item_name
-- Fix: extract items table
CREATE TABLE items (
    id       SERIAL PRIMARY KEY,
    name     VARCHAR(100),
    category VARCHAR(50)  -- now only depends on item PK
);

-- 3NF: No transitive dependencies (non-key col must depend on PK, not another non-key col)
-- Bad: employees table with dept_id and dept_name — dept_name depends on dept_id, not emp_id
-- Fix: separate departments table
CREATE TABLE departments (id SERIAL PRIMARY KEY, name VARCHAR(100));
CREATE TABLE employees (
    id      SERIAL PRIMARY KEY,
    name    VARCHAR(100),
    dept_id INTEGER REFERENCES departments(id)  -- 3NF: name removed, replaced with FK
);`,
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'B-Tree index: O(log n) lookup. Without index: O(n) full scan. Add indexes on columns used in WHERE, JOIN, ORDER BY.',
            'Composite index column order matters — leftmost prefix rule. (a,b) index helps query on a or (a,b) but not b alone.',
            'ACID: Atomicity (all-or-nothing), Consistency (valid state), Isolation (concurrent separation), Durability (survives crashes).',
            'Normalization removes redundancy. 1NF=atomic, 2NF=no partial deps, 3NF=no transitive deps.',
            'EXPLAIN ANALYZE is your friend — use it to verify index usage and spot slow queries.',
          ],
        },
      ],
      exercises: [
        {
          id: 'db-normalization',
          title: 'Detect Normalization Violations',
          description: 'Given a schema description as an array of column definitions, identify which normal form it violates (return "1NF", "2NF", "3NF", or "normalized").',
          type: 'coding',
          starterCode: `function checkNormalization(issue) {
  // issue is a string describing the schema problem
  // "multi-valued column" → "1NF"
  // "partial dependency on composite key" → "2NF"
  // "transitive dependency" → "3NF"
  // "none" → "normalized"

  const issues = {
    'multi-valued column': '1NF',
    'repeating groups': '1NF',
    'partial dependency on composite key': '2NF',
    'non-key depends on part of primary key': '2NF',
    'transitive dependency': '3NF',
    'non-key depends on another non-key': '3NF',
    'none': 'normalized',
  };

  return issues[issue] || 'normalized';
}`,
          testCases: [
            { input: ['multi-valued column'], expected: '1NF' },
            { input: ['partial dependency on composite key'], expected: '2NF' },
            { input: ['transitive dependency'], expected: '3NF' },
            { input: ['none'], expected: 'normalized' },
          ],
          hints: [
            '1NF violations: multiple values in one cell, or repeating column groups',
            '2NF violations: only apply to composite PKs — a non-key column depends on only part of the PK',
            '3NF violations: a non-key column depends on another non-key column',
          ],
        },
      ],
      quiz: [
        {
          question: 'Which ACID property ensures that if a power outage occurs right after COMMIT, the data is still saved?',
          options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
          correct: 3,
          explanation: 'Durability means committed transactions persist even after crashes. This is achieved through Write-Ahead Logging (WAL) — changes are written to a log on disk before being applied, so recovery is possible.',
        },
        {
          type: 'fill_blank',
          question: 'A B-Tree index turns a column lookup from O([BLANK]) full scan to O([BLANK]) search.',
          blanks: ['n', 'log n'],
          explanation: 'Without an index, the database must check every row — O(n). A B-Tree index organizes data in a balanced tree where each node branches into multiple children, enabling binary-search-like O(log n) lookups.',
        },
      ],
    },
    {
      id: 'db-nosql',
      title: 'NoSQL — When & Why',
      duration: '35 min',
      sections: [
        {
          type: 'text',
          content: 'NoSQL ("Not Only SQL") databases trade relational strictness for scale and flexibility. There are four main types: Document stores (MongoDB), Key-Value stores (Redis), Column-family stores (Cassandra), and Graph databases (Neo4j). Choose based on your data shape and access patterns, not hype.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'MongoDB — Document Store (via Node.js driver)',
          content: `// MongoDB stores JSON-like "documents" in "collections"
// Flexible schema — documents in same collection can have different fields

const { MongoClient, ObjectId } = require('mongodb');
const client = new MongoClient('mongodb://localhost:27017');
const db = client.db('myapp');
const users = db.collection('users');

// Insert documents
await users.insertOne({
  name: 'Fanny',
  email: 'fanny@example.com',
  skills: ['JavaScript', 'Python', 'SQL'],  // arrays are native!
  address: { city: 'Miami', zip: '33101' }, // embedded documents
  createdAt: new Date(),
});

// Query with filters
const jsDevs = await users.find({
  skills: 'JavaScript',           // array contains value
  'address.city': 'Miami',       // dot notation for nested fields
}).sort({ createdAt: -1 }).limit(10).toArray();

// Aggregation pipeline (like SQL GROUP BY + JOINs)
const stats = await users.aggregate([
  { \$match: { skills: 'Python' } },              // filter
  { \$group: { _id: '\$address.city', count: { \$sum: 1 } } }, // group
  { \$sort: { count: -1 } },                      // sort
  { \$limit: 5 },                                 // limit
]).toArray();

// Update with operators
await users.updateOne(
  { email: 'fanny@example.com' },
  {
    \$push: { skills: 'TypeScript' },  // add to array
    \$set: { updatedAt: new Date() },
  }
);`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Redis — Key-Value Store',
          content: `const Redis = require('ioredis');
const redis = new Redis();

// ── STRINGS (most basic) ──────────────────────────
await redis.set('session:user123', JSON.stringify({ userId: 1, role: 'admin' }));
await redis.expire('session:user123', 3600);  // expire in 1 hour
const session = JSON.parse(await redis.get('session:user123'));

// ── CACHING PATTERN ───────────────────────────────
async function getUserProfile(userId) {
  const cacheKey = \`user:\${userId}\`;
  const cached = await redis.get(cacheKey);
  if (cached) return JSON.parse(cached);  // cache hit!

  const user = await db.query('SELECT * FROM users WHERE id = ?', [userId]);
  await redis.setex(cacheKey, 300, JSON.stringify(user));  // cache 5 min
  return user;
}

// ── RATE LIMITING ────────────────────────────────
async function checkRateLimit(ip, limit = 100, window = 60) {
  const key = \`rate:\${ip}\`;
  const count = await redis.incr(key);
  if (count === 1) await redis.expire(key, window);
  return count <= limit;
}

// ── SORTED SETS (leaderboards) ───────────────────
await redis.zadd('leaderboard', 1500, 'fanny');
await redis.zadd('leaderboard', 1200, 'alice');
const top10 = await redis.zrevrange('leaderboard', 0, 9, 'WITHSCORES');`,
        },
        {
          type: 'code',
          language: 'text',
          title: 'SQL vs NoSQL — When to Use Each',
          content: `USE SQL (PostgreSQL, MySQL) when:
  ✓ Data is structured and relational (users → orders → items)
  ✓ You need ACID transactions (banking, e-commerce)
  ✓ Complex queries with joins are common
  ✓ Schema is stable and well-defined
  ✓ Data integrity is critical

USE NoSQL when:
  ✓ Document store (MongoDB):
    - JSON-like flexible data (user profiles, product catalogs)
    - Schema varies per document
    - Horizontal scaling needed
  ✓ Key-Value (Redis):
    - Caching, sessions, rate limiting
    - Sub-millisecond latency required
    - Simple lookups by key
  ✓ Column-family (Cassandra):
    - Massive write throughput (IoT, logs, time-series)
    - Linear horizontal scalability
  ✓ Graph (Neo4j):
    - Relationship-heavy data (social networks, recommendations)
    - Traversal queries (friends-of-friends)

CAP Theorem (for distributed systems):
  C = Consistency (all nodes see same data)
  A = Availability (always respond)
  P = Partition Tolerance (survive network splits)
  Can only guarantee 2 of 3. Most NoSQL picks AP over C.`,
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'Document stores (MongoDB): flexible schema, great for varied JSON data. No joins — embed or reference.',
            'Redis: in-memory key-value. Perfect for caching, sessions, rate limiting, pub/sub. Extremely fast.',
            'SQL for ACID + complex queries. NoSQL for scale, flexibility, or specific access patterns.',
            'CAP theorem: distributed DBs can guarantee only 2 of Consistency, Availability, Partition Tolerance.',
            'MongoDB aggregation pipeline = SQL SELECT + GROUP BY + JOIN in a JavaScript-style pipeline.',
          ],
        },
      ],
      exercises: [
        {
          id: 'db-nosql-ex1',
          title: 'Mini Document Store — find()',
          description: 'Implement a simplified MongoDB-style find. Write findDocs(docs, query) that returns all documents (objects) where EVERY key in query matches the document\'s value exactly. An empty query matches everything — just like db.collection.find({}).',
          type: 'coding',
          starterCode: `function findDocs(docs, query) {
  // return docs where every query key === the doc's value
}`,
          solution: `function findDocs(docs, query) {
  return docs.filter(doc =>
    Object.entries(query).every(([key, value]) => doc[key] === value)
  );
}`,
          testCases: [
            {
              input: [
                [{ name: 'Ana', role: 'admin', active: true }, { name: 'Bo', role: 'user', active: true }, { name: 'Cy', role: 'admin', active: false }],
                { role: 'admin' },
              ],
              expected: [{ name: 'Ana', role: 'admin', active: true }, { name: 'Cy', role: 'admin', active: false }],
              label: 'Single-field query',
            },
            {
              input: [
                [{ name: 'Ana', role: 'admin', active: true }, { name: 'Cy', role: 'admin', active: false }],
                { role: 'admin', active: true },
              ],
              expected: [{ name: 'Ana', role: 'admin', active: true }],
              label: 'Multi-field query (AND)',
            },
            {
              input: [[{ a: 1 }, { a: 2 }], {}],
              expected: [{ a: 1 }, { a: 2 }],
              label: 'Empty query matches all',
            },
          ],
          hints: [
            'filter the docs array.',
            'Object.entries(query) gives [key, value] pairs to check.',
            '.every() ensures ALL query fields match (that\'s the implicit AND in MongoDB queries).',
          ],
        },
        {
          id: 'db-nosql-ex2',
          title: 'Redis-Style Cache with TTL',
          description: 'Build a tiny key-value cache like Redis. Write cacheDemo(ops) that processes an array of operations and returns an array of results from every "get". Operations: ["set", key, value], ["get", key] (result: the value or null), ["del", key]. Use a Map internally.',
          type: 'coding',
          starterCode: `function cacheDemo(ops) {
  // process set/get/del operations
  // return an array with the result of every "get"
}`,
          solution: `function cacheDemo(ops) {
  const store = new Map();
  const results = [];
  for (const [op, key, value] of ops) {
    if (op === 'set') store.set(key, value);
    else if (op === 'del') store.delete(key);
    else if (op === 'get') results.push(store.has(key) ? store.get(key) : null);
  }
  return results;
}`,
          testCases: [
            {
              input: [[['set', 'user:1', 'Ana'], ['get', 'user:1'], ['get', 'user:2']]],
              expected: ['Ana', null],
              label: 'set/get + missing key',
            },
            {
              input: [[['set', 'session', 'abc'], ['del', 'session'], ['get', 'session']]],
              expected: [null],
              label: 'Deleted key returns null',
            },
            {
              input: [[['set', 'x', 1], ['set', 'x', 2], ['get', 'x']]],
              expected: [2],
              label: 'set overwrites',
            },
          ],
          hints: [
            'A Map gives you set/get/delete/has directly.',
            'Destructure each operation: const [op, key, value] = operation.',
            'Only "get" pushes to the results array.',
          ],
        },
      ],
      quiz: [
        {
          question: 'Which NoSQL database type is best suited for a social network where you need to find "friends of friends"?',
          options: ['Document store (MongoDB)', 'Key-Value store (Redis)', 'Graph database (Neo4j)', 'Column-family store (Cassandra)'],
          correct: 2,
          explanation: 'Graph databases store nodes (people) and edges (friendships) natively. Traversal queries like "friends of friends" are O(log n) in a graph DB but expensive JOIN chains in SQL.',
        },
        {
          type: 'fill_blank',
          question: 'Redis is primarily an [BLANK]-memory store, making it ideal for [BLANK] where sub-millisecond latency matters.',
          blanks: ['in', 'caching'],
          explanation: 'Redis stores data in RAM (optionally persisted to disk), giving it microsecond-level latency. It\'s the industry standard for caching database query results, storing user sessions, and rate limiting.',
        },
      ],
    },
    ...databasesExtraLessons,
  ],
};
