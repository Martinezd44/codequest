import type { Lesson } from '../../types';

/**
 * Additional Operating Systems lessons, spread into operatingSystemsTopic.
 * Existing lessons cover processes/threads, memory & virtual memory, and
 * synchronization/deadlocks — these cover the rest of a systems course.
 */
export const operatingSystemsExtraLessons: Lesson[] = [
  // ── 1. SCHEDULING ──────────────────────────────────────────────────────────
  {
    id: 'os-scheduling',
    title: 'CPU Scheduling',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'A machine runs hundreds of processes on a handful of cores. The scheduler decides who runs next, and that single decision shapes whether your laptop feels instant or sluggish, and whether a server delivers low latency or high throughput. You cannot optimise both at once — scheduling is the study of that trade-off.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The algorithms, and what each one gets wrong',
        content: `Jobs: A(burst 8) B(burst 2) C(burst 4), all arriving at t=0.

FCFS — First Come First Served (non-preemptive)
  |    A     | B  |   C   |
  0          8    10      14
  Wait: A=0, B=8, C=10 -> average 6
  ✗ CONVOY EFFECT: one long job stalls everything behind it. A 2ms job
    waiting behind an 8-second job destroys interactivity.

SJF — Shortest Job First
  | B|   C   |     A     |
  0  2       6           14
  Wait: B=0, C=2, A=6 -> average 2.67   ← provably optimal average wait
  ✗ Requires knowing burst times in advance (you don't).
  ✗ STARVATION: a long job may never run if short ones keep arriving.

ROUND ROBIN — each job gets a time quantum, then goes to the back
  quantum = 2:  |A |B |C |A |C |A |A |
  ✓ Fair, responsive, no starvation. The basis of interactive systems.
  ✗ Quantum too small -> context-switch overhead dominates
    Quantum too large -> degenerates into FCFS
    Typical: 10-100ms.

PRIORITY — highest priority first
  ✗ Starvation again. Fixed by AGING: raise a job's priority the longer
    it waits, guaranteeing it eventually runs.

MLFQ — Multi-Level Feedback Queue (what real systems approximate)
  Several queues at different priorities.
    • New jobs enter the TOP queue (highest priority, short quantum).
    • Use your whole quantum -> you are CPU-bound -> demoted a level.
    • Yield early (blocked on I/O) -> you are interactive -> stay high.
    • Periodically boost everything back up to prevent starvation.
  Result: interactive jobs stay responsive without being told which
  jobs are interactive. It LEARNS behaviour from how they run.

Linux CFS (Completely Fair Scheduler) takes a different route: track
each task's virtual runtime and always run the one that has had least
CPU, weighted by nice value. Effectively "fair share" rather than queues.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Context switches, preemption, and the metrics that matter',
        content: `A CONTEXT SWITCH saves one process's registers, program counter, and
stack pointer, then loads another's — and switches the page table.

  Direct cost:   ~1-5 microseconds
  Real cost:     MUCH higher. The new process finds a cold CPU cache and
                 a cold TLB, so its first thousands of instructions run at
                 memory speed rather than cache speed. This indirect cost
                 often dominates.

  This is why "just add more threads" stops helping: past a point you
  spend more time switching than working (thrashing).

PREEMPTIVE vs COOPERATIVE
  Preemptive:   the kernel interrupts a running process on a timer.
                One buggy infinite loop cannot freeze the machine.
  Cooperative:  processes must yield voluntarily. Simpler, but one
                misbehaving program hangs everything. (Classic Mac OS,
                Windows 3.x — and why they froze so often.)

THE METRICS, AND WHY THEY CONFLICT
  Throughput      jobs completed per unit time
  Turnaround      completion - arrival  (total time in the system)
  Waiting time    time sitting in the ready queue
  Response time   arrival -> FIRST time it runs   ← what "feels" fast
  Fairness        no process starves

  Optimising throughput means long uninterrupted runs (few switches).
  Optimising response time means switching often. Directly opposed.
  A batch system picks the first; a desktop picks the second.

I/O-BOUND vs CPU-BOUND
  I/O-bound  short CPU bursts, then blocks (a text editor, a web server)
  CPU-bound  long CPU bursts (a compiler, video encoding)
  Good schedulers favour I/O-bound jobs: they run briefly, then block
  anyway, so prioritising them costs almost nothing and keeps devices busy.`,
      },
      {
        type: 'tip',
        title: 'Why your machine feels slow but the CPU is idle',
        content: 'High load average with low CPU usage means processes are blocked, not computing — usually on disk or network I/O. On Linux the load average counts uninterruptible-sleep tasks too, so a stuck NFS mount can show a load of 50 on an idle CPU. Check `iostat` before assuming you need a faster processor.',
      },
      {
        type: 'warning',
        title: 'Priority inversion',
        content: 'A low-priority task holds a lock a high-priority task needs, and a medium-priority task preempts the low one — so the high-priority task is blocked indefinitely by something less important. This nearly lost the Mars Pathfinder mission. The fix is priority inheritance: the lock holder temporarily inherits the waiter\'s priority.',
      },
      {
        type: 'keypoints',
        items: [
          'FCFS is simple but suffers the convoy effect; SJF is optimal for average wait but needs unknowable information and starves long jobs.',
          'Round robin gives fairness and responsiveness; the quantum trades switch overhead against latency.',
          'MLFQ infers which jobs are interactive from behaviour, demoting CPU hogs and boosting periodically to avoid starvation.',
          'A context switch costs far more than the register save — cold caches and TLB dominate.',
          'Preemption is what stops one bad loop freezing the machine.',
          'Throughput and response time are in direct conflict; the workload decides which to favour.',
          'Priority inversion is solved by priority inheritance.',
        ],
      },
    ],
    exercises: [
      {
        id: 'os-sched-ex1',
        title: 'Compare FCFS and SJF Average Wait',
        description: 'Implement two schedulers. averageWait(bursts, algorithm) takes CPU burst times (all jobs arrive at t=0) and either "fcfs" (run in the given order) or "sjf" (run shortest first). Return the average waiting time — a job\'s wait is the sum of all bursts that ran before it — rounded to 2 decimals. Return 0 for an empty list.',
        type: 'coding',
        starterCode: `function averageWait(bursts, algorithm) {
  // fcfs: given order. sjf: sorted ascending.
  // wait for job i = sum of bursts before it; average and round to 2dp.
}`,
        solution: `function averageWait(bursts, algorithm) {
  if (bursts.length === 0) return 0;
  const order = algorithm === 'sjf' ? [...bursts].sort((a, b) => a - b) : [...bursts];

  let elapsed = 0;
  let totalWait = 0;
  for (const burst of order) {
    totalWait += elapsed;
    elapsed += burst;
  }
  return Math.round((totalWait / order.length) * 100) / 100;
}`,
        testCases: [
          { input: [[8, 2, 4], 'fcfs'], expected: 6, label: 'FCFS: 0 + 8 + 10 = 18 / 3' },
          { input: [[8, 2, 4], 'sjf'], expected: 2.67, label: 'SJF: 0 + 2 + 6 = 8 / 3 -> 2.67, less than half of FCFS' },
          { input: [[5], 'fcfs'], expected: 0, label: 'One job never waits' },
          { input: [[], 'sjf'], expected: 0, label: 'No jobs' },
        ],
        hints: [
          'Copy before sorting so you do not mutate the caller\'s array.',
          'Add the CURRENT elapsed time as this job\'s wait, then advance elapsed.',
          'Round with Math.round(x * 100) / 100.',
        ],
      },
      {
        id: 'os-sched-ex2',
        title: 'Simulate Round Robin',
        description: 'Implement round-robin scheduling. roundRobin(jobs, quantum) takes jobs as { id, burst } (all arriving at t=0) and returns the completion time of each job as { id, completedAt }, in the order jobs actually finish. Each job runs for min(quantum, remaining) then goes to the back of the queue if it still has work left.',
        type: 'coding',
        starterCode: `function roundRobin(jobs, quantum) {
  // Cycle through a queue, running each job for up to one quantum.
  // Record completedAt when a job's remaining time hits 0.
}`,
        solution: `function roundRobin(jobs, quantum) {
  const queue = jobs.map(j => ({ id: j.id, remaining: j.burst }));
  const done = [];
  let time = 0;

  while (queue.length > 0) {
    const job = queue.shift();
    const slice = Math.min(quantum, job.remaining);
    time += slice;
    job.remaining -= slice;
    if (job.remaining === 0) {
      done.push({ id: job.id, completedAt: time });
    } else {
      queue.push(job);
    }
  }
  return done;
}`,
        testCases: [
          {
            input: [[{ id: 'A', burst: 4 }, { id: 'B', burst: 2 }], 2],
            expected: [{ id: 'B', completedAt: 4 }, { id: 'A', completedAt: 6 }],
            label: 'B finishes first despite starting second',
          },
          {
            input: [[{ id: 'A', burst: 3 }], 5],
            expected: [{ id: 'A', completedAt: 3 }],
            label: 'Quantum larger than the burst',
          },
          {
            input: [[{ id: 'A', burst: 2 }, { id: 'B', burst: 2 }], 1],
            expected: [{ id: 'A', completedAt: 3 }, { id: 'B', completedAt: 4 }],
            label: 'Small quantum interleaves them',
          },
          { input: [[], 2], expected: [], label: 'No jobs' },
        ],
        hints: [
          'shift() takes from the front, push() returns it to the back.',
          'A job runs for min(quantum, remaining) — never overshoot.',
          'Only record completedAt when remaining reaches exactly 0.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why does Shortest Job First produce the optimal average waiting time but see little real-world use?',
        options: [
          'It requires special hardware',
          'It needs each job\'s CPU burst known in advance, which is generally impossible, and it starves long jobs',
          'It only works on a single core',
          'It causes deadlocks',
        ],
        correct: 1,
        explanation: 'Running short jobs first provably minimises average wait, but the scheduler cannot know burst times ahead of time — it can only estimate from history. And a steady arrival of short jobs means a long job may never run. Real schedulers approximate the benefit through MLFQ instead.',
      },
      {
        question: 'What is the dominant cost of a context switch?',
        options: [
          'Saving and restoring registers',
          'The indirect cost — the incoming process starts with a cold CPU cache and TLB, so its early instructions run at memory speed',
          'Writing to the swap file',
          'Reloading the executable from disk',
        ],
        correct: 1,
        explanation: 'Saving registers takes a microsecond or so. The real damage is that the new process evicts the old one\'s cache lines and TLB entries, so both run slowly for a while afterwards. This is why oversubscribing threads eventually reduces throughput.',
      },
      {
        type: 'fill_blank',
        question: 'A [BLANK] queue scheduler demotes jobs that use their full quantum and keeps I/O-bound jobs at high priority. Priority [BLANK] fixes the inversion where a low-priority lock holder blocks a high-priority task.',
        blanks: ['multi-level feedback', 'inheritance'],
        explanation: 'MLFQ infers behaviour rather than being told it: a job that blocks early is interactive and stays high, while a CPU hog sinks. Priority inheritance temporarily raises the lock holder to the waiter\'s priority so it can finish and release the lock.',
      },
      {
        question: 'Your server shows a load average of 40 but CPU usage near 0%. What does this indicate?',
        options: [
          'The CPU is failing',
          'Processes are blocked waiting on I/O — on Linux, load average counts uninterruptible-sleep tasks, so slow disk or a stuck mount inflates it',
          'There is a memory leak',
          'The scheduler is misconfigured',
        ],
        correct: 1,
        explanation: 'Load average measures runnable PLUS uninterruptible tasks, not CPU utilisation. High load with idle CPUs is the classic signature of I/O saturation — a slow disk, a hung NFS mount, or network waits. A faster CPU would change nothing; check iostat.',
      },
    ],
  },

  // ── 2. FILE SYSTEMS ────────────────────────────────────────────────────────
  {
    id: 'os-filesystems',
    title: 'File Systems — Inodes, Journaling & Durability',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'A file system turns a flat array of numbered blocks into named, nested, permissioned files that survive a power cut mid-write. The durability part is where most engineers have a dangerous gap: "I wrote the file and the function returned" does not mean the data is actually on disk.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Inodes — a filename is not a file',
        content: `An INODE holds everything about a file EXCEPT its name and contents:
  size, owner, group, permission bits, timestamps, link count,
  and pointers to the data blocks.

DIRECTORIES are just files whose contents map names -> inode numbers.

  /home/fanny/notes.txt
    directory "fanny" contains:  ["notes.txt" -> inode 8342]
    inode 8342 contains:         size, perms, and block pointers
    blocks 402, 403, 404:        the actual bytes

CONSEQUENCES THAT SURPRISE PEOPLE:

  HARD LINK — a second directory entry pointing at the SAME inode.
    ln notes.txt backup.txt
    Both names are equally "the file". Deleting one just decrements the
    link count; the data survives until the count hits 0. No extra space.
    Cannot cross file systems, and (normally) cannot link a directory.

  SYMLINK — a tiny file whose contents are a PATH string.
    ln -s /home/fanny/notes.txt link.txt
    Can cross file systems and point at directories, but breaks if the
    target moves (a "dangling" symlink).

  RENAME IS CHEAP. mv within a file system only rewrites a directory
    entry — the inode and data blocks never move, regardless of size.
    Moving ACROSS file systems is a real copy + delete.

  DELETING A FILE DOES NOT FREE SPACE IF A PROCESS STILL HAS IT OPEN.
    The name is removed but the inode's link count includes open handles.
    This is why deleting a huge log while the app holds it open frees
    nothing — and why df and du disagree. Restart the process (or
    truncate the file: > logfile) to actually reclaim it.

  Running out of INODES is possible while disk space remains: millions
    of tiny files exhaust the inode table. df -i shows this; the error
    "No space left on device" with free space is the classic symptom.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Journaling and crash consistency',
        content: `THE PROBLEM: appending to a file requires several separate updates —
allocate a block, write the data, update the inode size, update the free
block bitmap. A power cut between any two leaves the file system
inconsistent: blocks marked used but belonging to nothing, or an inode
claiming data it never received.

Old systems ran fsck at boot to scan the ENTIRE disk and repair it.
On a large volume that is hours.

JOURNALING: write your intent to a log first, then do the work.

  1. Write "I am about to update inode 8342 and block 402" to the journal
  2. Wait for that to actually reach disk
  3. Perform the real updates
  4. Mark the journal entry complete

  After a crash, replay the journal instead of scanning the disk —
  seconds instead of hours.

  MODES (ext4):
    journal=writeback  metadata only, may be reordered. Fastest, and file
                       contents can be garbage after a crash.
    journal=ordered    metadata journaled, but data is forced to disk
                       BEFORE its metadata. The default. Good balance.
    journal=journal    data AND metadata journaled. Safest, ~2x writes.

COPY-ON-WRITE (ZFS, btrfs) takes a different approach: never overwrite
in place. Write new blocks, then atomically switch a pointer. The old
version stays consistent until the switch, which makes snapshots nearly
free and removes the need for a journal.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'The page cache and why write() is a lie',
        content: `THE PAGE CACHE holds recently used file blocks in RAM.
  Reads hit RAM instead of disk (often 100,000x faster).
  Writes go to RAM and are flushed LATER — "write-back" caching.
  Free memory being "used" by cache is a good thing; Linux reports it
  separately for this reason.

⚠ write() RETURNING SUCCESS MEANS "IT IS IN THE PAGE CACHE".
  It does NOT mean it is on the disk. A power cut here loses the data
  even though your code saw success. Typically up to 30 seconds of
  writes are in flight.

  fsync(fd)      force this file's data and metadata to durable storage.
                 Blocks until the device confirms. This is what databases
                 call before reporting a transaction committed.
  fdatasync(fd)  same, but skips metadata that does not affect reads —
                 slightly faster.

  THE ATOMIC-REPLACE PATTERN — how to update a file safely:
    1. write the new content to tmpfile
    2. fsync(tmpfile)              <- data is durable
    3. rename(tmpfile, realfile)   <- rename is atomic within a filesystem
    4. fsync(the directory)        <- make the rename itself durable
  A crash at any point leaves either the complete old file or the
  complete new one. Never a half-written file.

  Skipping step 2 is the classic bug: the rename is durable but points
  at a file whose contents never reached disk. You end up with a
  correctly-named empty file.`,
      },
      {
        type: 'warning',
        title: 'df and du disagreeing usually means a deleted-but-open file',
        content: 'du walks directory entries; df asks the file system for free space. A large file deleted while a process still holds it open has no name (invisible to du) but still occupies blocks (visible to df). `lsof +L1` lists them. Restart the holder or truncate with `> file` to reclaim.',
      },
      {
        type: 'tip',
        title: 'Interview answer: "how do you safely write a config file?"',
        content: '"Write to a temp file in the same directory, fsync it, then rename over the original — rename is atomic within a file system, so a reader sees either the old file or the new one, never a partial write. Then fsync the directory so the rename itself survives a crash."',
      },
      {
        type: 'keypoints',
        items: [
          'An inode holds metadata and block pointers; directories map names to inode numbers.',
          'Hard links share an inode and cost no space; symlinks store a path and can dangle.',
          'Deleting a file open in a process frees no space — hence df and du disagreeing.',
          'You can exhaust inodes while disk space remains (df -i).',
          'Journaling records intent before acting, so recovery replays a log instead of scanning the disk.',
          'write() only reaches the page cache — fsync() is what makes data durable.',
          'Safe update = write temp, fsync, atomic rename, fsync the directory.',
        ],
      },
    ],
    exercises: [
      {
        id: 'os-fs-ex1',
        title: 'Resolve a Path Through Inodes',
        description: 'Implement path resolution. resolvePath(dirs, path) takes dirs, a map of inode number -> { name -> inode }, and an absolute path like "/home/fanny/notes.txt". Start at inode 2 (the root) and walk each component. Return the final inode number, or null if any component is missing. "/" alone resolves to 2.',
        type: 'coding',
        starterCode: `function resolvePath(dirs, path) {
  // Split on "/", ignore empty parts, walk from inode 2.
  // Missing component -> null.
}`,
        solution: `function resolvePath(dirs, path) {
  let inode = 2;
  const parts = path.split('/').filter(p => p !== '');
  for (const part of parts) {
    const dir = dirs[inode];
    if (!dir || !(part in dir)) return null;
    inode = dir[part];
  }
  return inode;
}`,
        testCases: [
          {
            input: [{ 2: { home: 5 }, 5: { fanny: 9 }, 9: { 'notes.txt': 8342 } }, '/home/fanny/notes.txt'],
            expected: 8342,
            label: 'Full path resolves',
          },
          {
            input: [{ 2: { home: 5 } }, '/'],
            expected: 2,
            label: 'Root is inode 2',
          },
          {
            input: [{ 2: { home: 5 }, 5: {} }, '/home/missing.txt'],
            expected: null,
            label: 'Missing component',
          },
          {
            input: [{ 2: { home: 5 } }, '/home'],
            expected: 5,
            label: 'Directory itself',
          },
        ],
        hints: [
          'filter out empty strings so leading/trailing slashes are harmless.',
          'At each step, look up the current inode in dirs and index by the component name.',
          'Return null the moment a lookup fails.',
        ],
      },
      {
        id: 'os-fs-ex2',
        title: 'Hard Links and the Link Count',
        description: 'Model inode link counts. applyFileOps(ops) processes operations on a single file starting with link count 1 and 0 open handles: ["link"] increments the link count; ["unlink"] decrements it; ["open"] increments open handles; ["close"] decrements them. Return { links, open, freed } where freed is true only when BOTH the link count and open handles have reached 0 — the condition for actually reclaiming the blocks.',
        type: 'coding',
        starterCode: `function applyFileOps(ops) {
  let links = 1;
  let open = 0;
  // freed is true only when links === 0 AND open === 0
}`,
        solution: `function applyFileOps(ops) {
  let links = 1;
  let open = 0;
  for (const [op] of ops) {
    if (op === 'link') links++;
    else if (op === 'unlink') links--;
    else if (op === 'open') open++;
    else if (op === 'close') open--;
  }
  return { links, open, freed: links === 0 && open === 0 };
}`,
        testCases: [
          {
            input: [[['unlink']]],
            expected: { links: 0, open: 0, freed: true },
            label: 'Last name removed with nothing open — space reclaimed',
          },
          {
            input: [[['open'], ['unlink']]],
            expected: { links: 0, open: 1, freed: false },
            label: 'Deleted while open — df and du now disagree',
          },
          {
            input: [[['open'], ['unlink'], ['close']]],
            expected: { links: 0, open: 0, freed: true },
            label: 'Closing the handle finally frees it',
          },
          {
            input: [[['link'], ['unlink']]],
            expected: { links: 1, open: 0, freed: false },
            label: 'Hard link means one unlink is not enough',
          },
        ],
        hints: [
          'Destructure each op: const [op] = operation.',
          'Blocks are reclaimed only when NO name and NO handle refers to the inode.',
          'Test 2 is exactly the "deleted the log but disk is still full" situation.',
        ],
      },
    ],
    quiz: [
      {
        question: 'You delete a 40GB log file but `df` still shows the disk full. Why?',
        options: [
          'The file system needs a reboot to update',
          'A process still has the file open — the name is gone but the inode\'s blocks are held until every handle is closed',
          'The file was moved to a hidden trash directory',
          'Journaling delays the deletion',
        ],
        correct: 1,
        explanation: 'Unlink removes a directory entry and decrements the link count, but open file descriptors also count as references. Until the holding process closes it or exits, the blocks stay allocated — and because the file has no name, du cannot see it while df still counts it. `lsof +L1` finds these.',
      },
      {
        question: 'Your program calls write() and it returns successfully. Is the data safe from a power cut?',
        options: [
          'Yes — a successful write means it is on disk',
          'No — it is only in the page cache; fsync() is required to force it to durable storage',
          'Yes, if the file was opened in write mode',
          'Only on SSDs',
        ],
        correct: 1,
        explanation: 'Linux uses write-back caching: write() copies into the page cache and returns immediately, with the flush happening up to ~30 seconds later. Databases call fsync() before reporting a commit for exactly this reason.',
      },
      {
        type: 'fill_blank',
        question: 'A [BLANK] file system records its intent in a log before performing an update, so recovery replays the log instead of scanning the whole disk. To update a file safely, write a temp file, fsync it, then [BLANK] it over the original — that operation is atomic.',
        blanks: ['journaling', 'rename'],
        explanation: 'Replaying a small journal takes seconds where a full fsck takes hours. rename() within a file system atomically swaps a directory entry, so a concurrent reader sees either the complete old file or the complete new one — never a partial write.',
      },
      {
        question: 'What is the practical difference between a hard link and a symlink?',
        options: [
          'Hard links are faster to read',
          'A hard link is another name for the same inode (no extra space, cannot cross file systems); a symlink is a small file containing a path, which can cross file systems but breaks if the target moves',
          'Symlinks cannot point at directories',
          'Hard links are automatically deleted with the original',
        ],
        correct: 1,
        explanation: 'Hard links are peers — nothing marks one as "the original", and the data survives until every link and open handle is gone. A symlink stores a path string, so it can span file systems and target directories, but becomes dangling if the target is moved or deleted.',
      },
    ],
  },

  // ── 3. SYSTEM CALLS & I/O ──────────────────────────────────────────────────
  {
    id: 'os-syscalls-io',
    title: 'System Calls & I/O Models',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Your program cannot touch the disk, the network, or another process\'s memory directly. Every one of those goes through the kernel via a system call. Understanding that boundary — and the different ways to wait for I/O across it — explains how a single-threaded server handles ten thousand connections, and why some code is mysteriously slow.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The user/kernel boundary',
        content: `USER MODE                          KERNEL MODE
  your code                          the OS
  restricted instructions            full hardware access
  cannot touch hardware directly     manages memory, devices, processes

A SYSTEM CALL is the controlled doorway between them:

  1. Your code puts a syscall number and arguments in registers
  2. Executes a trap instruction (syscall on x86-64)
  3. CPU switches to kernel mode, jumps to the kernel's handler
  4. Kernel VALIDATES every argument (never trust user pointers)
  5. Kernel performs the work
  6. Returns, switching back to user mode

  Cost: ~100ns-1μs. Small, but not free — and it adds up. Reading a file
  one byte at a time means one syscall per byte; buffered I/O reads 4KB
  at a time and makes 4096x fewer crossings. That is the entire reason
  buffered readers exist.

THE ONES WORTH KNOWING:
  open/read/write/close    files and sockets — everything is a file
  socket/bind/listen/accept  networking
  fork/execve/wait         process creation
  mmap                     map a file or anonymous memory into your space
  ioctl                    device-specific catch-all
  select/poll/epoll        wait on many descriptors at once

  strace ./myprogram       shows every syscall a process makes. When
                           something mysteriously fails, this usually
                           answers it in seconds ("it opened the wrong
                           path" / "it got EACCES").

FILE DESCRIPTORS are just small integers indexing a per-process table.
  0 = stdin, 1 = stdout, 2 = stderr.
  Sockets, pipes, files, and devices are all fds — which is why the same
  read()/write() calls work on all of them.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'The four I/O models',
        content: `1. BLOCKING (the default)
     read(fd, buf, n);   // the thread sleeps until data arrives
   Simple to reason about. To serve N clients you need N threads,
   and thread stacks (~1-8MB each) plus context switching cap you
   in the low thousands.

2. NON-BLOCKING POLLING
     fcntl(fd, F_SETFL, O_NONBLOCK);
     while (read(fd, buf, n) == EAGAIN) { /* try again */ }
   Never sleeps, but burns CPU spinning. Almost never the right answer
   on its own.

3. I/O MULTIPLEXING — one thread waits on MANY descriptors
     select()  portable, limited to 1024 fds, O(n) scan each call
     poll()    no fd limit, still O(n)
     epoll()   Linux, O(1), only returns fds that are actually ready
     kqueue()  the BSD/macOS equivalent

     This is how nginx, Redis, and Node.js serve tens of thousands of
     connections from a handful of threads. The event loop is exactly
     this: block in epoll_wait until something is ready, dispatch the
     callback, repeat.

4. ASYNCHRONOUS I/O — start the operation, get notified on completion
     io_uring (modern Linux), IOCP (Windows)
     The kernel performs the whole operation and signals you when done,
     rather than telling you "you may now read without blocking".

THE C10K PROBLEM was exactly this: serving 10,000 concurrent connections
is impossible with thread-per-connection, and routine with epoll.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Buffering, zero-copy, and mmap',
        content: `WHY A NORMAL FILE READ COPIES DATA FOUR TIMES:

  disk -> kernel page cache          (DMA)
       -> your user-space buffer     (copy 1: kernel -> user)
       -> kernel socket buffer       (copy 2: user -> kernel)
       -> network card               (DMA)

  Two of those copies exist only because the data detoured through your
  process — which never even looked at it.

ZERO-COPY: sendfile(out_fd, in_fd, ...) tells the kernel to move the
  data directly from the page cache to the socket. The bytes never enter
  user space. This is how a static file server saturates a 10Gbps link;
  nginx and Kafka both depend on it.

mmap(): map a file into your address space and access it as memory.
  + No read() syscalls; the page cache IS your memory
  + Random access across a huge file without seeking
  + Multiple processes mapping the same file share physical pages
  - A page fault on an unmapped page blocks invisibly (no syscall to see)
  - SIGBUS if the file is truncated underneath you
  - Poor fit for sequential streaming; plain read() is usually faster

BUFFERING LAYERS, which people forget stack:
  your language's buffer  (e.g. a BufferedWriter)
    -> the kernel page cache
      -> the drive's own write cache
  "Flushed" at one layer says nothing about the layers below. Only
  fsync() pushes through the kernel, and only a drive honouring barriers
  makes that meaningful.`,
      },
      {
        type: 'tip',
        title: 'strace is the fastest debugging tool most people never use',
        content: '`strace -f -e trace=file ./app` shows every file the program touches. "Why can\'t it find the config?" and "why is this permission denied?" usually resolve in one run, because you see the exact path it tried and the exact errno it got.',
      },
      {
        type: 'warning',
        title: 'Every syscall can fail — including close()',
        content: 'read() can return fewer bytes than you asked for (a short read) and that is not an error. write() can be partial. Both can fail with EINTR when a signal arrives and must be retried. Ignoring return values is the source of a whole family of intermittent, load-dependent bugs.',
      },
      {
        type: 'keypoints',
        items: [
          'A syscall traps into the kernel, which validates arguments and does the work — around 100ns-1μs each.',
          'Buffered I/O exists to reduce syscall count; per-byte reads are thousands of times slower.',
          'File descriptors are integers indexing a per-process table; files, sockets, and pipes share one API.',
          'Blocking I/O needs a thread per connection; multiplexing (epoll) serves thousands from one thread.',
          'An event loop is epoll_wait plus a dispatch loop — that is all.',
          'sendfile avoids two copies by keeping data out of user space entirely.',
          'Buffers stack: language buffer, page cache, drive cache — only fsync pushes through the kernel.',
        ],
      },
    ],
    exercises: [
      {
        id: 'os-io-ex1',
        title: 'Count Syscalls: Buffered vs Unbuffered',
        description: 'Show why buffering matters. syscallCount(totalBytes, bufferSize) returns the number of read() syscalls needed to read totalBytes when each call fills at most bufferSize bytes. A bufferSize of 0 or less is invalid — return -1. Reading 1,000,000 bytes one at a time versus in 4KB chunks is the whole lesson.',
        type: 'coding',
        starterCode: `function syscallCount(totalBytes, bufferSize) {
  // ceil(totalBytes / bufferSize); invalid bufferSize -> -1
}`,
        solution: `function syscallCount(totalBytes, bufferSize) {
  if (bufferSize <= 0) return -1;
  return Math.ceil(totalBytes / bufferSize);
}`,
        testCases: [
          { input: [1000000, 1], expected: 1000000, label: 'One byte at a time — a million crossings' },
          { input: [1000000, 4096], expected: 245, label: '4KB buffer — 4000x fewer' },
          { input: [100, 4096], expected: 1, label: 'Smaller than the buffer' },
          { input: [100, 0], expected: -1, label: 'Invalid buffer size' },
          { input: [0, 4096], expected: 0, label: 'Nothing to read' },
        ],
        hints: [
          'Math.ceil handles the partial final read.',
          'Guard the invalid bufferSize before dividing.',
          'Compare the first two results — that ratio is why BufferedReader exists.',
        ],
      },
      {
        id: 'os-io-ex2',
        title: 'Implement an epoll-Style Ready Loop',
        description: 'Model I/O multiplexing. epollWait(fds, events) takes registered fds (numbers) and events as [fd, isReady] pairs in arrival order, and returns only the registered fds that became ready, each listed once, in the order they first became ready. Unregistered fds are ignored — this is what makes epoll O(ready) instead of O(all).',
        type: 'coding',
        starterCode: `function epollWait(fds, events) {
  // Return registered fds that became ready, deduplicated, in first-ready order.
}`,
        solution: `function epollWait(fds, events) {
  const registered = new Set(fds);
  const seen = new Set();
  const ready = [];
  for (const [fd, isReady] of events) {
    if (!isReady) continue;
    if (!registered.has(fd)) continue;
    if (seen.has(fd)) continue;
    seen.add(fd);
    ready.push(fd);
  }
  return ready;
}`,
        testCases: [
          {
            input: [[3, 4, 5], [[4, true], [3, false], [5, true]]],
            expected: [4, 5],
            label: 'Only ready fds returned',
          },
          {
            input: [[3], [[3, true], [3, true]]],
            expected: [3],
            label: 'Deduplicated',
          },
          {
            input: [[3], [[99, true]]],
            expected: [],
            label: 'Unregistered fd ignored',
          },
          { input: [[3, 4], []], expected: [], label: 'Nothing ready — the loop would block here' },
        ],
        hints: [
          'A Set of registered fds makes the membership check O(1).',
          'Track which fds you have already emitted to deduplicate.',
          'Returning only ready fds is exactly why epoll beats select for large fd sets.',
        ],
      },
    ],
    quiz: [
      {
        question: 'How does a single-threaded server like nginx or Node handle 10,000 concurrent connections?',
        options: [
          'It creates 10,000 lightweight threads',
          'I/O multiplexing — one thread blocks in epoll_wait until some descriptors are ready, then handles only those',
          'It processes connections in strict sequence',
          'It uses one process per connection',
        ],
        correct: 1,
        explanation: 'Most connections are idle at any instant, so a thread each is enormous waste. epoll lets one thread wait on all of them and wake only for the ones with data. That loop — wait, dispatch, repeat — is precisely what an event loop is.',
      },
      {
        question: 'Why is reading a file one byte at a time so much slower than in 4KB chunks?',
        options: [
          'Disks can only read 4KB at a time',
          'Each read() is a syscall costing a user/kernel transition; a 4KB buffer makes ~4000x fewer of them',
          'One-byte reads bypass the page cache',
          'The compiler cannot optimise single-byte reads',
        ],
        correct: 1,
        explanation: 'The data is usually already in the page cache, so the disk is not the bottleneck — the mode transitions are. Amortising one syscall across 4096 bytes is the entire purpose of buffered I/O.',
      },
      {
        type: 'fill_blank',
        question: 'A [BLANK] call traps from user mode into the kernel, which validates the arguments before acting. [BLANK] avoids two memory copies by sending file data straight from the page cache to a socket without entering user space.',
        blanks: ['system', 'sendfile'],
        explanation: 'The kernel can never trust a user-supplied pointer or length, so validation is part of every syscall\'s cost. sendfile keeps bytes the process never inspects out of user space entirely — the basis of high-throughput static file serving.',
      },
      {
        question: 'read() returns 40 when you asked for 100 bytes. What should your code do?',
        options: [
          'Treat it as an error and abort',
          'Accept it — short reads are normal; loop until you have what you need or hit EOF',
          'Retry with a larger buffer',
          'Close and reopen the file descriptor',
        ],
        correct: 1,
        explanation: 'A short read is legal and common, especially on sockets and pipes where only part of the data has arrived. Correct code loops on the returned count. The same applies to partial writes, and both can fail with EINTR and need retrying.',
      },
    ],
  },

  // ── 4. IPC ─────────────────────────────────────────────────────────────────
  {
    id: 'os-ipc',
    title: 'Inter-Process Communication',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Processes have separate address spaces — that isolation is the whole point, and it means they cannot simply share a variable. Every mechanism for getting data between them trades speed against safety and convenience. Choosing the wrong one is how you end up with a system that is either needlessly slow or subtly corrupt.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The mechanisms, ranked by what they cost',
        content: `PIPES — a unidirectional byte stream between related processes
  ls -l | grep ".txt"
  The shell creates a pipe, wires ls's stdout to the write end and
  grep's stdin to the read end. Both are just file descriptors.
  + Trivial, and the basis of all Unix composition
  - One direction, byte-oriented (no message boundaries), related
    processes only
  NAMED PIPES (FIFOs) live in the filesystem, so unrelated processes
  can use them: mkfifo /tmp/mypipe

SIGNALS — asynchronous notifications, essentially a 1-bit message
  SIGTERM  please shut down (catchable — this is what you handle)
  SIGKILL  die now (cannot be caught, blocked, or ignored)
  SIGINT   Ctrl-C
  SIGSEGV  invalid memory access
  SIGCHLD  a child changed state
  + Perfect for "stop", "reload config", "a child exited"
  - Carry almost no data, can interrupt syscalls (EINTR), and the
    handler may only call async-signal-safe functions. Calling printf
    or malloc from a handler is a real (and common) bug.

MESSAGE QUEUES — the kernel holds discrete, ordered messages
  + Message boundaries preserved, can have priorities, decoupled
  - Kernel-mediated, so a copy in each direction

SHARED MEMORY — the same physical pages mapped into both processes
  + FASTEST possible: no copying, no syscall per access
  - No synchronization of any kind. You MUST add a mutex or semaphore
    yourself, or you get torn reads and data races.

SOCKETS — the general answer
  Unix domain sockets  same machine, no network stack, fast, bidirectional
  TCP/UDP sockets      across machines
  + Bidirectional, works locally and remotely, unrelated processes
  - More overhead than shared memory

ROUGH COSTS (same machine, order of magnitude):
  shared memory     ~10-100 ns   (just a memory access)
  Unix socket       ~5-10 μs
  pipe              ~5-10 μs
  TCP loopback      ~20-50 μs
  TCP over network  ~100 μs - ms`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'fork, exec, and zombies',
        content: `fork() creates a near-identical copy of the calling process.
  It returns TWICE: 0 in the child, the child's PID in the parent.

    pid_t pid = fork();
    if (pid == 0)      { /* child  */ execve("/bin/ls", args, env); }
    else if (pid > 0)  { /* parent */ waitpid(pid, &status, 0); }
    else               { /* fork failed */ }

  COPY-ON-WRITE makes this cheap: parent and child initially share the
  same physical pages, marked read-only. A page is only duplicated when
  one of them writes to it. Forking a 4GB process does not copy 4GB.

execve() REPLACES the current process image with a new program.
  Same PID, same file descriptors (unless marked close-on-exec),
  completely different code and memory. fork + exec is how every
  program you have ever launched from a shell was started.

ZOMBIE PROCESSES
  When a child exits, the kernel keeps its exit status until the parent
  calls wait(). Until then the child is a <defunct> entry — no memory,
  but it holds a PID.
  A parent that never waits leaks PIDs; enough of them exhausts the
  process table and nothing new can start.
  This is why a container's PID 1 must reap children — the classic
  "my container accumulates zombies" bug, solved with a proper init
  (tini, dumb-init) or handling SIGCHLD.

ORPHAN PROCESSES
  If the parent exits first, the child is re-parented to PID 1, which
  reaps it correctly. Orphans are harmless; zombies are the problem.`,
      },
      {
        type: 'warning',
        title: 'Shared memory without synchronization is a data race',
        content: 'Two processes writing the same shared region will interleave at arbitrary points — you can read half of an old value and half of a new one. Shared memory buys you speed by removing the kernel from the path, and the kernel was the thing providing atomicity. You must supply a mutex, semaphore, or atomic operations yourself.',
      },
      {
        type: 'tip',
        title: 'Default to sockets unless you have measured a reason not to',
        content: 'Unix domain sockets are fast, bidirectional, work between unrelated processes, and extend to the network by changing one line. Shared memory is meaningfully faster, but only matters when you are moving enough data for microseconds to count — and it costs you all the synchronization you now have to write.',
      },
      {
        type: 'keypoints',
        items: [
          'Pipes are unidirectional byte streams between related processes; FIFOs give them a filesystem name.',
          'Signals carry almost no data and may only call async-signal-safe functions in the handler.',
          'Shared memory is the fastest option and provides zero synchronization — you must add it.',
          'Unix domain sockets are the sensible default: bidirectional, unrelated processes, easy to extend over the network.',
          'fork returns twice and is cheap thanks to copy-on-write; execve replaces the process image.',
          'A child that exited but has not been waited for is a zombie holding a PID.',
          'Container PID 1 must reap children or zombies accumulate.',
        ],
      },
    ],
    exercises: [
      {
        id: 'os-ipc-ex1',
        title: 'Track Zombie Processes',
        description: 'Model process reaping. trackProcesses(events) handles ["spawn", pid], ["exit", pid] (the process finished but has not been waited for), and ["wait", pid] (the parent collects its status). Return { running, zombies } — sorted-ascending arrays of pids currently running and currently zombie. A wait on a pid that is not a zombie is ignored.',
        type: 'coding',
        starterCode: `function trackProcesses(events) {
  // spawn -> running; exit -> moves running to zombie; wait -> reaps a zombie
  // return { running, zombies } both sorted ascending
}`,
        solution: `function trackProcesses(events) {
  const running = new Set();
  const zombies = new Set();

  for (const [op, pid] of events) {
    if (op === 'spawn') {
      running.add(pid);
    } else if (op === 'exit') {
      if (running.delete(pid)) zombies.add(pid);
    } else if (op === 'wait') {
      zombies.delete(pid);
    }
  }
  const sort = (s) => [...s].sort((a, b) => a - b);
  return { running: sort(running), zombies: sort(zombies) };
}`,
        testCases: [
          {
            input: [[['spawn', 10], ['exit', 10]]],
            expected: { running: [], zombies: [10] },
            label: 'Exited but not reaped — a zombie',
          },
          {
            input: [[['spawn', 10], ['exit', 10], ['wait', 10]]],
            expected: { running: [], zombies: [] },
            label: 'Reaped correctly',
          },
          {
            input: [[['spawn', 3], ['spawn', 1], ['exit', 1]]],
            expected: { running: [3], zombies: [1] },
            label: 'Mixed states, sorted output',
          },
          {
            input: [[['wait', 99]]],
            expected: { running: [], zombies: [] },
            label: 'Waiting on an unknown pid is a no-op',
          },
        ],
        hints: [
          'Set.delete returns true if the item was present — useful for the exit case.',
          'A process only becomes a zombie if it was actually running.',
          'Sort numerically with (a, b) => a - b, not the default string sort.',
        ],
      },
      {
        id: 'os-ipc-ex2',
        title: 'Pipe Buffer and Blocking',
        description: 'A pipe has a fixed buffer; a writer blocks when it is full. simulatePipe(ops, capacity) processes ["write", n] and ["read", n]. A write adds n bytes but only if it fits entirely — otherwise the writer BLOCKS and the write is skipped (count it). A read removes up to n bytes (never below 0). Return { buffered, blockedWrites }.',
        type: 'coding',
        starterCode: `function simulatePipe(ops, capacity) {
  let buffered = 0;
  let blockedWrites = 0;
  // write fits entirely -> add it; otherwise block (skip and count)
  // read removes up to n bytes, floored at 0
}`,
        solution: `function simulatePipe(ops, capacity) {
  let buffered = 0;
  let blockedWrites = 0;

  for (const [op, n] of ops) {
    if (op === 'write') {
      if (buffered + n <= capacity) buffered += n;
      else blockedWrites++;
    } else if (op === 'read') {
      buffered = Math.max(0, buffered - n);
    }
  }
  return { buffered, blockedWrites };
}`,
        testCases: [
          {
            input: [[['write', 50], ['write', 60]], 100],
            expected: { buffered: 50, blockedWrites: 1 },
            label: 'Second write does not fit — writer blocks',
          },
          {
            input: [[['write', 50], ['read', 50], ['write', 60]], 100],
            expected: { buffered: 60, blockedWrites: 0 },
            label: 'Reading drains the pipe so the write succeeds',
          },
          {
            input: [[['read', 100]], 100],
            expected: { buffered: 0, blockedWrites: 0 },
            label: 'Reading an empty pipe',
          },
          { input: [[], 100], expected: { buffered: 0, blockedWrites: 0 }, label: 'No operations' },
        ],
        hints: [
          'A write is all-or-nothing here: check buffered + n <= capacity.',
          'Math.max(0, ...) stops reads driving the buffer negative.',
          'This is backpressure again — the same idea as streams.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why is shared memory the fastest IPC mechanism, and what does it cost you?',
        options: [
          'It compresses data; it costs CPU time',
          'Both processes map the same physical pages, so there is no copy and no syscall per access — but it provides no synchronization, so you must add locking yourself',
          'It uses the network stack; it costs latency',
          'The kernel prioritises it; it costs memory',
        ],
        correct: 1,
        explanation: 'Every other mechanism copies data through the kernel, which also serialises access. Shared memory removes the kernel from the path — and with it, any guarantee of atomicity. Concurrent writers will produce torn values unless you add a mutex or semaphore.',
      },
      {
        question: 'A long-running container slowly accumulates <defunct> processes until it can no longer start new ones. What is happening?',
        options: [
          'A memory leak',
          'Children exit but PID 1 never calls wait(), so their exit statuses are never collected and each zombie holds a PID until the table fills',
          'The container is out of disk space',
          'Signals are being blocked',
        ],
        correct: 1,
        explanation: 'The kernel retains a child\'s exit status until the parent waits for it. In a container, PID 1 is often the application rather than a real init, and application processes rarely reap. The fix is a minimal init like tini or dumb-init, or handling SIGCHLD.',
      },
      {
        type: 'fill_blank',
        question: 'fork() is cheap because pages are shared until written, an optimisation called copy-on-[BLANK]. SIG[BLANK] cannot be caught, blocked, or ignored, which is why graceful shutdown handlers listen for SIGTERM instead.',
        blanks: ['write', 'KILL'],
        explanation: 'Copy-on-write marks the shared pages read-only and duplicates one only when either side writes, so forking a large process costs almost nothing. SIGKILL is handled entirely by the kernel and never reaches the process, so cleanup must be triggered by the catchable SIGTERM that precedes it.',
      },
      {
        question: 'Why must a signal handler only call async-signal-safe functions?',
        options: [
          'Other functions are too slow',
          'A signal can interrupt the process anywhere — including inside malloc or printf — so calling those again from the handler can re-enter a non-reentrant function and corrupt state or deadlock',
          'The kernel blocks other function calls',
          'Signal handlers run in kernel mode',
        ],
        correct: 1,
        explanation: 'Signals arrive asynchronously, so the handler may run while the interrupted code holds an internal lock (for example, malloc\'s heap lock). Calling malloc or printf from the handler can deadlock or corrupt the heap. Handlers should typically set a flag and return, with the real work happening in the main loop.',
      },
    ],
  },

  // ── 5. VIRTUALIZATION & CONTAINERS ─────────────────────────────────────────
  {
    id: 'os-containers',
    title: 'Virtual Machines & Containers',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Containers feel like lightweight virtual machines, but they are something quite different: ordinary Linux processes with restricted visibility. Understanding that distinction explains why containers start in milliseconds, why they share the host kernel, and why "it works in Docker" is a weaker guarantee than people assume.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'VMs vs containers',
        content: `VIRTUAL MACHINES                    CONTAINERS
┌──────────┬──────────┐             ┌──────────┬──────────┐
│  App A   │  App B   │             │  App A   │  App B   │
├──────────┼──────────┤             ├──────────┼──────────┤
│ Guest OS │ Guest OS │  ← a whole  │   libs   │   libs   │
│ + kernel │ + kernel │    kernel   ├──────────┴──────────┤
├──────────┴──────────┤    each     │   Host Kernel       │ ← ONE kernel
│     Hypervisor      │             ├─────────────────────┤   shared
├─────────────────────┤             │      Hardware       │
│      Hardware       │             └─────────────────────┘
└─────────────────────┘

VM                                  CONTAINER
  boots in ~30s                       starts in ~50ms
  GBs of memory overhead              MBs
  full kernel isolation               shares the host kernel
  can run a different OS              must match the host kernel
  a kernel exploit stays contained     a kernel exploit escapes to the host

A CONTAINER IS JUST A PROCESS. Run "ps aux" on the host and you see it.
There is no "container" object in the kernel — only a process with
namespaces, cgroups, and a different root filesystem.

WHEN TO USE WHICH:
  containers  same-OS workloads, density, fast start, dev/prod parity
  VMs         untrusted or multi-tenant code, different OS, stronger
              isolation boundary
  Both        VMs for the trust boundary, containers inside for density.
              This is how essentially every cloud provider runs.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'The three primitives that make a container',
        content: `1. NAMESPACES — control what a process can SEE
     pid      its own process tree; the container's app is PID 1 and
              cannot see host processes
     net      its own interfaces, routes, ports. Two containers can
              both bind port 80.
     mnt      its own filesystem mounts
     uts      its own hostname
     ipc      its own shared memory and message queues
     user     map container root (uid 0) to an unprivileged host uid —
              the single most important one for security
     cgroup   its own view of the cgroup hierarchy

2. CGROUPS — control what a process can USE
     memory.max     hard cap; exceeding it triggers the OOM killer
     cpu.max        CPU quota per period
     io.max         disk throughput limits
     pids.max       cap process count (fork-bomb protection)

     ⚠ A JVM or Node process that reads the HOST's CPU/memory count
       instead of its cgroup limit will size its thread pools and heap
       completely wrong. Modern runtimes are cgroup-aware; older ones
       need explicit flags.

3. UNION FILESYSTEM (overlayfs) — layered, copy-on-write images
     Each Dockerfile instruction adds a read-only layer. The running
     container gets a thin writable layer on top.
     • Layers are shared between images — 50 containers from one image
       store the base once.
     • Writing a file copies it up into the writable layer first.
     • ⚠ Anything written to that layer is LOST when the container is
       removed. Persistent data needs a volume.
     • ⚠ A secret in an early layer stays in the image even if a later
       layer deletes it. Use multi-stage builds or build secrets.

  Together: a process that sees only its own filesystem and processes,
  is capped in what it can consume, and starts from a shared image.`,
      },
      {
        type: 'warning',
        title: 'Containers are not a security boundary against untrusted code',
        content: 'Every container shares the host kernel, so a kernel vulnerability is a container escape. Running as root inside a container without user namespaces is close to root on the host. For genuinely untrusted workloads use a VM boundary (or gVisor/Firecracker) — and always run as a non-root user with a read-only root filesystem where you can.',
      },
      {
        type: 'tip',
        title: 'Why your image is 1.2GB',
        content: 'Each instruction is a layer, and deleting a file in a later layer does not shrink earlier ones. Use a multi-stage build so only the final artefact is copied into a slim runtime image, combine RUN steps that install-then-clean, and order instructions so rarely-changing layers come first for cache reuse.',
      },
      {
        type: 'keypoints',
        items: [
          'A container is a process with namespaces, cgroups, and its own root filesystem — not a small VM.',
          'VMs virtualize hardware and run their own kernel; containers share the host kernel.',
          'Namespaces control visibility (pid, net, mnt, user); cgroups control resource consumption.',
          'User namespaces mapping container root to an unprivileged host uid are the key security control.',
          'Runtimes that read host CPU/memory instead of cgroup limits mis-size their pools.',
          'Union filesystems share read-only layers; the writable layer is lost when the container is removed.',
          'A secret in any layer persists in the image even if a later layer deletes it.',
        ],
      },
    ],
    exercises: [
      {
        id: 'os-container-ex1',
        title: 'Calculate Layered Image Size',
        description: 'Union filesystems share layers between images. totalStorage(images) takes images as arrays of layer ids (base first) and returns the total unique layers stored, plus how many would be stored without sharing. Return { shared, naive }. Three images sharing a 5-layer base is the whole point of layering.',
        type: 'coding',
        starterCode: `function totalStorage(images) {
  // shared = count of DISTINCT layer ids across all images
  // naive  = total layer entries if nothing were shared
}`,
        solution: `function totalStorage(images) {
  const unique = new Set();
  let naive = 0;
  for (const layers of images) {
    naive += layers.length;
    for (const l of layers) unique.add(l);
  }
  return { shared: unique.size, naive };
}`,
        testCases: [
          {
            input: [[['base', 'node', 'app1'], ['base', 'node', 'app2']]],
            expected: { shared: 4, naive: 6 },
            label: 'Two images sharing base + node',
          },
          {
            input: [[['a'], ['b'], ['c']]],
            expected: { shared: 3, naive: 3 },
            label: 'Nothing shared',
          },
          {
            input: [[['base'], ['base'], ['base']]],
            expected: { shared: 1, naive: 3 },
            label: 'Identical images stored once',
          },
          { input: [[]], expected: { shared: 0, naive: 0 }, label: 'No images' },
        ],
        hints: [
          'A Set naturally deduplicates the layer ids.',
          'naive is just the sum of all array lengths.',
          'The gap between the two numbers is the storage layering saves you.',
        ],
      },
      {
        id: 'os-container-ex2',
        title: 'Enforce cgroup Memory Limits',
        description: 'cgroups cap what a process may use. enforceMemory(allocations, limitMb) processes allocation sizes in MB in order. Adding an allocation that would exceed limitMb triggers the OOM killer: the process is killed and usage resets to 0, and that allocation does NOT succeed. Return { finalUsage, oomKills }.',
        type: 'coding',
        starterCode: `function enforceMemory(allocations, limitMb) {
  let usage = 0;
  let oomKills = 0;
  // exceeding the limit -> kill (usage = 0), count it, allocation fails
}`,
        solution: `function enforceMemory(allocations, limitMb) {
  let usage = 0;
  let oomKills = 0;

  for (const size of allocations) {
    if (usage + size > limitMb) {
      oomKills++;
      usage = 0;
    } else {
      usage += size;
    }
  }
  return { finalUsage: usage, oomKills };
}`,
        testCases: [
          {
            input: [[100, 200, 300], 512],
            expected: { finalUsage: 0, oomKills: 1 },
            label: '100+200 fits, +300 exceeds 512 -> killed',
          },
          {
            input: [[100, 100], 512],
            expected: { finalUsage: 200, oomKills: 0 },
            label: 'Comfortably within the limit',
          },
          {
            input: [[600], 512],
            expected: { finalUsage: 0, oomKills: 1 },
            label: 'Single allocation over the limit',
          },
          { input: [[], 512], expected: { finalUsage: 0, oomKills: 0 }, label: 'No allocations' },
        ],
        hints: [
          'Check usage + size > limitMb BEFORE adding.',
          'An OOM kill resets usage to 0 and the allocation does not land.',
          'This is why a container with too low a memory limit restart-loops.',
        ],
      },
    ],
    quiz: [
      {
        question: 'What is the fundamental difference between a container and a VM?',
        options: [
          'Containers are written in Go',
          'A VM virtualizes hardware and runs its own kernel; a container is a host process with restricted visibility (namespaces) and capped resources (cgroups), sharing the host kernel',
          'Containers cannot run databases',
          'VMs cannot be automated',
        ],
        correct: 1,
        explanation: 'This one distinction explains everything else: containers start in milliseconds because there is no kernel to boot, they cannot run a different OS because there is only one kernel, and a kernel exploit escapes a container while a hypervisor still contains a VM.',
      },
      {
        question: 'A Java service in a container with a 512MB limit keeps getting OOM-killed despite -Xmx256m. What is a likely cause?',
        options: [
          'The container limit is being ignored',
          'JVM memory extends well beyond the heap — metaspace, thread stacks, code cache, and direct buffers — and an older JVM may also size pools from HOST CPU/memory rather than the cgroup limit',
          'Java cannot run in containers',
          'The image is too large',
        ],
        correct: 1,
        explanation: '-Xmx caps only the heap. Total RSS includes metaspace, per-thread stacks, JIT code cache, and off-heap buffers, and pre-cgroup-aware JVMs sized thread pools from the host CPU count. Use a cgroup-aware JVM with -XX:MaxRAMPercentage rather than assuming heap equals total memory.',
      },
      {
        type: 'fill_blank',
        question: '[BLANK] control what a process can SEE (its own pid tree, network, mounts); [BLANK] control what it can USE (memory, CPU, pids).',
        blanks: ['Namespaces', 'cgroups'],
        explanation: 'Namespaces provide isolation of visibility — a container\'s app is PID 1 in its own pid namespace and cannot see host processes. cgroups provide resource accounting and limits, which is what makes the OOM killer and CPU throttling container-aware.',
      },
      {
        question: 'A Dockerfile copies a secret in one layer and deletes it in a later one. Is the secret safe?',
        options: [
          'Yes — the delete removes it',
          'No — each layer is stored independently, so the secret remains in the earlier layer and anyone with the image can extract it. Rotate it and use multi-stage builds or build secrets',
          'Yes, if the image is private',
          'Only if the file was encrypted at rest',
        ],
        correct: 1,
        explanation: 'Layers are immutable and stacked; a deletion in a later layer merely hides the file in the union view. `docker history` and unpacking the image both recover it. Treat any secret that ever entered a layer as compromised.',
      },
    ],
  },

  // ── 6. PERMISSIONS & SECURITY ──────────────────────────────────────────────
  {
    id: 'os-permissions',
    title: 'Users, Permissions & OS Security',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Unix permissions are a small, old, and remarkably durable model: every file has an owner, a group, and nine permission bits. Most production security incidents involving a server trace back to something in this lesson — a world-writable file, an unnecessary setuid binary, or a service running as root that had no need to.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The permission bits',
        content: `$ ls -l
-rwxr-xr--  1 fanny devs  4096 Aug  2 10:00 script.sh
 │└┬┘└┬┘└┬┘   └─┬─┘└─┬┘
 │ │  │  │      │    └── group
 │ │  │  │      └─────── owner
 │ │  │  └── other:  r--  (4)
 │ │  └───── group:  r-x  (5)
 │ └──────── owner:  rwx  (7)
 └────────── type: - file, d directory, l symlink

  read=4  write=2  execute=1   ->  rwxr-xr-- = 754

  chmod 755 file      rwxr-xr-x  typical for executables
  chmod 644 file      rw-r--r--  typical for data files
  chmod 600 file      rw-------  private (ssh keys MUST be this)
  chmod +x file       add execute for everyone

ON DIRECTORIES THE BITS MEAN SOMETHING DIFFERENT — this trips people up:
  r  list the entries (ls)
  w  create/delete/rename entries INSIDE it
     ⚠ Deleting a file needs write on the DIRECTORY, not the file.
       You can delete a read-only file you do not own if you can write
       to its directory.
  x  traverse it (cd, or access anything beneath it)
     A directory with r but no x lets you list names but read nothing.

SPECIAL BITS
  setuid (4000)  run with the FILE OWNER's privileges, not the caller's
                 e.g. /usr/bin/passwd runs as root so you can edit
                 /etc/shadow — the classic controlled privilege escalation
  setgid (2000)  same for group; on a directory, new files inherit its group
  sticky (1000)  on a directory, only the OWNER of a file may delete it
                 (this is what makes /tmp safe: chmod 1777 /tmp)

umask  the bits MASKED OFF from defaults for new files.
  umask 022 -> new files 644, new dirs 755  (the common default)
  umask 077 -> new files 600, new dirs 700  (private)`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Least privilege in practice',
        content: `THE PRINCIPLE: every process gets the minimum it needs, and nothing more.

RUN SERVICES AS A DEDICATED NON-ROOT USER.
  If your web server runs as root, a remote code execution bug gives the
  attacker the entire machine. As an unprivileged user it gives them one
  application's data — still bad, but recoverable.

  "But I need port 80, which requires root."
    ✓ bind as root, then drop privileges immediately (setuid to the
      service user before handling any request), or
    ✓ grant just the one capability:
        setcap 'cap_net_bind_service=+ep' /usr/bin/myserver
      This is the modern answer — root is coarse; capabilities split it
      into ~40 separate privileges you can grant individually.

CAPABILITIES worth knowing:
  CAP_NET_BIND_SERVICE  bind ports below 1024
  CAP_NET_RAW           raw sockets (ping)
  CAP_SYS_ADMIN         enormous and vague — effectively root, avoid
  CAP_DAC_OVERRIDE      bypass all file permission checks

DEFENCE IN DEPTH — the kernel-level mitigations
  ASLR    randomizes memory layout each run, so an attacker cannot
          predict addresses for an exploit
  DEP/NX  memory pages are writable OR executable, never both, so
          injected data cannot be executed as code
  Stack canaries  a known value before the return address; if a buffer
          overflow overwrites it, the program aborts before returning
  seccomp  restrict a process to a whitelist of syscalls — a compromised
          process cannot call execve or socket at all
  SELinux/AppArmor  mandatory access control: even root is confined to
          a policy

  None of these prevent bugs. They each raise the cost of turning a bug
  into a working exploit, and together that cost gets very high.

CHECK YOUR SSH KEYS: chmod 600 ~/.ssh/id_rsa
  ssh refuses to use a private key that is group- or world-readable.`,
      },
      {
        type: 'warning',
        title: 'setuid binaries are a standing attack surface',
        content: 'A setuid-root program runs as root no matter who launches it, so any bug in it — a buffer overflow, an unsanitised environment variable, a shell-out — is a privilege escalation. Audit them with `find / -perm -4000 -type f 2>/dev/null` and remove any you do not need. Prefer fine-grained capabilities.',
      },
      {
        type: 'tip',
        title: 'The permissions question interviewers actually ask',
        content: '"Why can a user delete a file they do not own?" — because deletion modifies the DIRECTORY, so it needs write permission on the directory rather than on the file. The sticky bit exists precisely to restrict that in shared directories like /tmp.',
      },
      {
        type: 'keypoints',
        items: [
          'Nine bits: read(4)/write(2)/execute(1) for owner, group, and other.',
          'On directories: r lists, w creates/deletes entries, x traverses — deletion needs write on the directory, not the file.',
          'setuid runs a program as its owner; the sticky bit restricts deletion to file owners (as on /tmp).',
          'umask masks off default bits for new files; 077 gives private defaults.',
          'Never run a service as root — bind privileged ports by dropping privileges or granting CAP_NET_BIND_SERVICE.',
          'Capabilities split root into fine-grained privileges; CAP_SYS_ADMIN is effectively root.',
          'ASLR, NX, stack canaries, and seccomp do not fix bugs — they make bugs much harder to exploit.',
        ],
      },
    ],
    exercises: [
      {
        id: 'os-perm-ex1',
        title: 'Convert Permission Bits',
        description: 'Translate between notations. permsToOctal(symbolic) takes a 9-character string like "rwxr-xr--" and returns the octal number (754). Each triple contributes read=4, write=2, execute=1, with "-" meaning absent. Return -1 if the string is not exactly 9 characters or contains a character other than r, w, x, or -.',
        type: 'coding',
        starterCode: `function permsToOctal(symbolic) {
  // "rwxr-xr--" -> 754 ; invalid input -> -1
}`,
        solution: `function permsToOctal(symbolic) {
  if (typeof symbolic !== 'string' || symbolic.length !== 9) return -1;
  if (!/^[rwx-]{9}$/.test(symbolic)) return -1;

  const VALUES = { r: 4, w: 2, x: 1, '-': 0 };
  let result = 0;
  for (let i = 0; i < 9; i += 3) {
    const digit = VALUES[symbolic[i]] + VALUES[symbolic[i + 1]] + VALUES[symbolic[i + 2]];
    result = result * 10 + digit;
  }
  return result;
}`,
        testCases: [
          { input: ['rwxr-xr--'], expected: 754, label: 'Mixed permissions' },
          { input: ['rwxrwxrwx'], expected: 777, label: 'Everything for everyone' },
          { input: ['rw-------'], expected: 600, label: 'Private — correct for an ssh key' },
          { input: ['---------'], expected: 0, label: 'No permissions' },
          { input: ['rwxr-xr'], expected: -1, label: 'Wrong length' },
          { input: ['rwzr-xr--'], expected: -1, label: 'Invalid character' },
        ],
        hints: [
          'Validate length and characters before parsing.',
          'Process three characters at a time and sum their values.',
          'Build the result as decimal digits: result * 10 + digit.',
        ],
      },
      {
        id: 'os-perm-ex2',
        title: 'Can This User Delete That File?',
        description: 'Deletion permission is counter-intuitive. canDelete(user, file, dir) returns true only if the user may remove the file. Rules, in order: if dir.sticky is true, only the file owner (file.owner === user) may delete it; otherwise the user needs write permission on the DIRECTORY — true when dir.owner === user and dir.ownerWrite, or dir.otherWrite is true. The file\'s own permissions are irrelevant.',
        type: 'coding',
        starterCode: `function canDelete(user, file, dir) {
  // sticky dir -> only the file owner
  // otherwise -> needs write on the DIRECTORY
}`,
        solution: `function canDelete(user, file, dir) {
  if (dir.sticky) return file.owner === user;
  if (dir.owner === user && dir.ownerWrite) return true;
  return dir.otherWrite === true;
}`,
        testCases: [
          {
            input: ['ana', { owner: 'bob' }, { owner: 'ana', ownerWrite: true, otherWrite: false, sticky: false }],
            expected: true,
            label: 'Can delete a file you do not own — you own the directory',
          },
          {
            input: ['ana', { owner: 'bob' }, { owner: 'ana', ownerWrite: true, otherWrite: false, sticky: true }],
            expected: false,
            label: 'Sticky bit blocks it (this is /tmp)',
          },
          {
            input: ['ana', { owner: 'ana' }, { owner: 'root', ownerWrite: true, otherWrite: false, sticky: true }],
            expected: true,
            label: 'Sticky, but you own the file',
          },
          {
            input: ['ana', { owner: 'ana' }, { owner: 'root', ownerWrite: true, otherWrite: false, sticky: false }],
            expected: false,
            label: 'Own the file but cannot write the directory',
          },
        ],
        hints: [
          'Check the sticky bit first — it overrides the directory-write rule.',
          'Directory write comes from owning it with ownerWrite, or from otherWrite.',
          'The last test is the surprise: owning a file is not enough to delete it.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why can a user delete a read-only file they do not own?',
        options: [
          'Because read-only only prevents editing the contents',
          'Deletion modifies the DIRECTORY entry, so it requires write permission on the directory — the file\'s own permissions are irrelevant',
          'Because they are in the same group',
          'They cannot — this is impossible',
        ],
        correct: 1,
        explanation: 'Removing a file means removing its name from the directory, which is a write to the directory. The sticky bit exists to restrict this in shared directories: with it set (as on /tmp), only the file\'s owner can remove it.',
      },
      {
        question: 'Your web server needs port 80. What is the best approach?',
        options: [
          'Run the whole server as root',
          'Grant CAP_NET_BIND_SERVICE to the binary, or bind as root and immediately drop privileges to a service user',
          'Disable the port restriction system-wide',
          'Run it with sudo from a cron job',
        ],
        correct: 1,
        explanation: 'Running as root means a single RCE bug hands over the machine. Capabilities split root into fine-grained privileges, so the process gets exactly the one thing it needs (binding a low port) and nothing else. Dropping privileges after binding achieves the same result.',
      },
      {
        type: 'fill_blank',
        question: 'The [BLANK] bit makes a program run with its owner\'s privileges regardless of who launched it. The [BLANK] bit on a directory restricts deletion to each file\'s owner, which is what protects /tmp.',
        blanks: ['setuid', 'sticky'],
        explanation: 'setuid enables controlled privilege escalation (passwd needs root to write /etc/shadow) but any bug in such a binary is a privilege escalation, so they should be audited and minimised. The sticky bit stops users deleting each other\'s files in a world-writable directory.',
      },
      {
        question: 'What does ASLR actually protect against?',
        options: [
          'It prevents buffer overflows from occurring',
          'It randomizes memory layout per run, so an attacker cannot reliably predict the addresses an exploit needs to jump to',
          'It encrypts memory contents',
          'It blocks unauthorised users from logging in',
        ],
        correct: 1,
        explanation: 'ASLR does not fix the underlying bug — the overflow still happens. It removes the attacker\'s ability to hardcode addresses, turning a reliable exploit into one that usually crashes the process instead. Combined with NX and stack canaries, it raises exploitation cost substantially.',
      },
    ],
  },

  // ── 7. OBSERVABILITY ───────────────────────────────────────────────────────
  {
    id: 'os-performance',
    title: 'System Performance & Observability',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: '"The server is slow" is the least useful sentence in operations. Slow because of CPU, memory, disk, or network? Turning that vague complaint into a specific, measured bottleneck in a few minutes is a genuinely valuable skill — and it follows a fixed checklist rather than intuition.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The 60-second triage',
        content: `Brendan Gregg's checklist. Run these in order; each rules something out.

  uptime            load average — 1, 5, 15 minute trend
                    RISING = getting worse. Compare against core count.
  dmesg | tail      recent kernel messages — OOM kills, disk errors,
                    dropped packets. Often answers it outright.
  vmstat 1          r = runnable (>cores means CPU saturation)
                    b = blocked on I/O
                    si/so = swapping — ANY sustained value is bad
                    us/sy/id/wa = user/system/idle/IO-wait time
  mpstat -P ALL 1   per-CPU breakdown. One core at 100% while others
                    idle = a single-threaded bottleneck.
  pidstat 1         per-process CPU over time. Better than top: it shows
                    a rolling view instead of one instant.
  iostat -xz 1      await = average I/O wait in ms (>10ms on SSD is bad)
                    %util near 100 = the device is saturated
  free -m           available is the number that matters, NOT free.
                    Cache counts as available — it is reclaimable.
  sar -n DEV 1      network throughput per interface
  top               the overall picture, last

THE USE METHOD, for any resource:
  Utilization  how busy is it?
  Saturation   how much work is queued waiting for it?
  Errors       any failures?

  Applied to CPU, memory, disk, and network, this covers essentially
  every system bottleneck. Saturation usually matters more than
  utilization — 100% utilization with no queue is fine; 70% with a deep
  queue is not.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Reading the symptoms',
        content: `HIGH LOAD, LOW CPU
  -> processes blocked on I/O. Linux load counts uninterruptible sleep.
     Check iostat (%util, await) and look for a stuck NFS/network mount.

HIGH SYSTEM (sy) TIME
  -> excessive syscalls or context switching. strace -c to count them.
     Often unbuffered I/O or a pathological thread count.

HIGH IO-WAIT (wa)
  -> the CPU is idle waiting for disk. Faster CPU changes nothing.
     Add caching, better indexes, or faster storage.

SWAPPING (si/so nonzero and sustained)
  -> memory is genuinely exhausted. Disk is ~100,000x slower than RAM,
     so even light swapping destroys performance. Fix the memory use;
     do not "tune" swappiness and call it solved.

ONE CORE PINNED, OTHERS IDLE
  -> single-threaded bottleneck, or all interrupts landing on one CPU.

MEMORY "FULL" BUT THE SYSTEM IS FINE
  -> that is the page cache doing its job. Look at "available", not "free".
     Unused RAM is wasted RAM.

TOOLS FOR GOING DEEPER
  strace -c -p PID     count syscalls by type — where is the kernel time?
  perf top             which functions are burning CPU, system-wide
  perf record/report   profile a specific process
  lsof -p PID          what files and sockets does it hold?
  ss -tunp             sockets and connection states. Many CLOSE_WAIT
                       means the app is not closing sockets — a leak.
  flame graphs         visualise a whole profile at a glance; the single
                       best tool for "where is the time going?"

ALWAYS MEASURE BEFORE AND AFTER. A change you did not measure is a
guess you now have to maintain.`,
      },
      {
        type: 'warning',
        title: 'Averages hide the problem',
        content: 'An average response time of 100ms can mean everyone gets 100ms, or that 95% get 10ms and 5% get 2 seconds. Users notice the tail. Always look at p95 and p99 — the mean is the least informative statistic in performance work.',
      },
      {
        type: 'tip',
        title: 'Little\'s Law, the one formula worth memorising',
        content: 'L = λW: concurrent requests = arrival rate × average latency. At 1000 req/s with 200ms latency you have ~200 requests in flight, so a connection pool of 50 is a hard bottleneck no matter what else you tune. It also tells you that halving latency halves concurrency requirements.',
      },
      {
        type: 'keypoints',
        items: [
          'Run the 60-second checklist in order — uptime, dmesg, vmstat, mpstat, pidstat, iostat, free, sar, top.',
          'USE method: check utilization, saturation, and errors for CPU, memory, disk, and network.',
          'High load with idle CPU means I/O blocking, not a CPU shortage.',
          'Sustained swapping means real memory exhaustion; disk is ~100,000x slower than RAM.',
          'Look at `available` memory, not `free` — page cache is reclaimable.',
          'Averages hide tail latency; measure p95 and p99.',
          'Little\'s Law: concurrency = arrival rate × latency — it sizes your pools.',
        ],
      },
    ],
    exercises: [
      {
        id: 'os-perf-ex1',
        title: 'Apply Little\'s Law',
        description: 'Size a connection pool. concurrencyNeeded(requestsPerSecond, avgLatencyMs, poolSize) uses Little\'s Law (L = arrival rate × latency in SECONDS) to compute required concurrency, rounded UP. Return { required, sufficient } where sufficient is true when poolSize >= required. Return { required: 0, sufficient: true } if requestsPerSecond or avgLatencyMs is 0.',
        type: 'coding',
        starterCode: `function concurrencyNeeded(requestsPerSecond, avgLatencyMs, poolSize) {
  // L = rate * (latencyMs / 1000), rounded up
}`,
        solution: `function concurrencyNeeded(requestsPerSecond, avgLatencyMs, poolSize) {
  if (requestsPerSecond === 0 || avgLatencyMs === 0) {
    return { required: 0, sufficient: true };
  }
  const required = Math.ceil(requestsPerSecond * (avgLatencyMs / 1000));
  return { required, sufficient: poolSize >= required };
}`,
        testCases: [
          {
            input: [1000, 200, 50],
            expected: { required: 200, sufficient: false },
            label: 'Pool of 50 is a hard bottleneck at 1000 req/s',
          },
          {
            input: [1000, 200, 250],
            expected: { required: 200, sufficient: true },
            label: 'Adequate pool',
          },
          {
            input: [100, 50, 5],
            expected: { required: 5, sufficient: true },
            label: 'Exactly enough',
          },
          { input: [0, 200, 10], expected: { required: 0, sufficient: true }, label: 'No traffic' },
        ],
        hints: [
          'Convert milliseconds to seconds before multiplying.',
          'Math.ceil — you cannot have a fraction of a connection.',
          'Test 1 shows why halving latency also halves the pool you need.',
        ],
      },
      {
        id: 'os-perf-ex2',
        title: 'Diagnose From vmstat',
        description: 'Turn metrics into a diagnosis. diagnose(stats) takes { runnable, blocked, swapIn, swapOut, ioWait, cores } and returns the FIRST matching diagnosis, checked in this order: "swapping" if swapIn > 0 or swapOut > 0; "io_bound" if ioWait > 20; "cpu_saturated" if runnable > cores; "blocked_on_io" if blocked > 0; otherwise "healthy".',
        type: 'coding',
        starterCode: `function diagnose(stats) {
  // swapping -> io_bound -> cpu_saturated -> blocked_on_io -> healthy
}`,
        solution: `function diagnose(stats) {
  if (stats.swapIn > 0 || stats.swapOut > 0) return 'swapping';
  if (stats.ioWait > 20) return 'io_bound';
  if (stats.runnable > stats.cores) return 'cpu_saturated';
  if (stats.blocked > 0) return 'blocked_on_io';
  return 'healthy';
}`,
        testCases: [
          {
            input: [{ runnable: 2, blocked: 0, swapIn: 100, swapOut: 50, ioWait: 5, cores: 4 }],
            expected: 'swapping',
            label: 'Swapping outranks everything',
          },
          {
            input: [{ runnable: 1, blocked: 3, swapIn: 0, swapOut: 0, ioWait: 45, cores: 4 }],
            expected: 'io_bound',
            label: 'High IO wait',
          },
          {
            input: [{ runnable: 12, blocked: 0, swapIn: 0, swapOut: 0, ioWait: 2, cores: 4 }],
            expected: 'cpu_saturated',
            label: 'Run queue exceeds core count',
          },
          {
            input: [{ runnable: 1, blocked: 2, swapIn: 0, swapOut: 0, ioWait: 3, cores: 4 }],
            expected: 'blocked_on_io',
            label: 'Some blocked processes',
          },
          {
            input: [{ runnable: 1, blocked: 0, swapIn: 0, swapOut: 0, ioWait: 1, cores: 4 }],
            expected: 'healthy',
            label: 'Nothing wrong',
          },
        ],
        hints: [
          'Return immediately on the first match — order matters.',
          'Swapping is checked first because it dwarfs every other problem.',
          'runnable > cores means more work ready than CPUs to run it.',
        ],
      },
    ],
    quiz: [
      {
        question: 'vmstat shows sustained nonzero si/so values. What does that mean and why does it matter so much?',
        options: [
          'Normal caching behaviour — ignore it',
          'The system is swapping to disk, meaning memory is genuinely exhausted; disk is roughly 100,000x slower than RAM, so performance collapses',
          'The CPU is saturated',
          'The network is dropping packets',
        ],
        correct: 1,
        explanation: 'si/so are pages swapped in and out. Any sustained swapping means the working set does not fit in RAM, and every swapped access hits disk. This is one of the few metrics where a small nonzero number is a serious problem — fix the memory usage rather than tuning swappiness.',
      },
      {
        question: '`free -m` reports very little free memory but the system is responsive. Should you worry?',
        options: [
          'Yes — add RAM immediately',
          'No — most of it is page cache, which is reclaimable. Look at the `available` column, which accounts for that',
          'Yes — a memory leak is certain',
          'Only if swap is also full',
        ],
        correct: 1,
        explanation: 'Linux uses otherwise-idle RAM for the page cache because unused memory is wasted memory, and it releases that instantly when a process needs it. `available` is the honest figure for how much a new process could obtain.',
      },
      {
        type: 'fill_blank',
        question: 'The USE method checks utilization, [BLANK], and errors for each resource. Little\'s Law says concurrency = arrival rate × [BLANK], which is how you size a connection pool.',
        blanks: ['saturation', 'latency'],
        explanation: 'Saturation — the queue depth waiting for a resource — is often more diagnostic than utilization, since 100% utilization with no queue is fine. Little\'s Law converts throughput and latency into the number of simultaneous requests you must support.',
      },
      {
        question: 'A service reports an average response time of 100ms, but users complain it is slow. What are you likely missing?',
        options: [
          'The average is being computed incorrectly',
          'Tail latency — p95 and p99 may be seconds while the mean stays low, and users notice their slowest requests',
          'The users are on slow connections',
          'The metric needs a longer window',
        ],
        correct: 1,
        explanation: 'A mean of 100ms is consistent with 95% of requests at 10ms and 5% at 2 seconds. Every user hits the tail eventually, and a page making 20 backend calls almost certainly hits it on every load. Track p95/p99, not averages.',
      },
    ],
  },
];
