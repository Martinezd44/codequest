import type { Lesson } from '../../types';

/**
 * Additional Job Preparation lessons, spread into jobprepTopic in other.ts.
 * Existing lessons cover interview patterns, system design fundamentals,
 * resume/portfolio, and behavioural interviews. These cover EXECUTION —
 * what to actually do in the room — plus the parts nobody teaches.
 */
export const jobprepExtraLessons: Lesson[] = [
  // ── 1. LIVE CODING ─────────────────────────────────────────────────────────
  {
    id: 'job-5',
    title: 'The Coding Interview, Live',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Knowing the algorithms is necessary and not sufficient. Interviewers are evaluating how you think under mild pressure with someone watching — and candidates who can solve a problem alone at home regularly fail the same problem live. The good news is that the failure modes are predictable and entirely fixable.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The structure that keeps you out of trouble',
        content: `1. CLARIFY BEFORE YOU CODE (2-3 minutes, always)
     • What are the input types and ranges? Can the array be empty?
     • Can it contain duplicates? Negatives? Null?
     • What should happen on invalid input — return null, or throw?
     • Is it sorted? Can I modify it in place?
     • Roughly how large is n? That decides which complexity is
       acceptable.
   Interviewers frequently leave the problem underspecified ON PURPOSE.
   Asking is part of the assessment, not an interruption of it.

2. STATE AN APPROACH BEFORE WRITING ANYTHING
     "The brute force is checking every pair, O(n squared). I think I can
      use a hash map to remember what I have seen and get it to O(n).
      Shall I go with that?"
   This is the single highest-value habit. It lets the interviewer
   redirect you before you spend fifteen minutes down a dead end, and it
   demonstrates the reasoning they are actually grading.

3. WORK A SMALL EXAMPLE BY HAND
   Concrete input, concrete output. It exposes ambiguity, and it often
   reveals the algorithm.

4. CODE, NARRATING AS YOU GO
   Silence is the most common failure. If you go quiet for four minutes,
   the interviewer cannot tell whether you are thinking or lost, and
   they cannot give you the hint that would have saved you.
   Say things like "I will handle the empty case first", or "I am
   assuming ids are unique here — is that fair?"

5. TEST IT YOURSELF, OUT LOUD
   Walk through: the happy path, an empty input, a single element, and
   duplicates. Finding your own bug is a strong positive signal.
   Being TOLD about your bug is a much weaker one.

6. STATE THE COMPLEXITY AND WHAT YOU WOULD IMPROVE
     "O(n) time and O(n) space. If memory were constrained I would sort
      first and use two pointers, trading to O(n log n) time and O(1)
      space."`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'What is actually being scored, and how to recover',
        content: `THE RUBRIC, roughly, at most companies:
  PROBLEM SOLVING   did you get to a working approach, and how?
  CODING            is it clean, correct, and does it compile in your head?
  COMMUNICATION     could the interviewer follow your reasoning?
  TESTING           did you check your own work?
  Culture/collaboration is usually assessed alongside all of it.

  ⚠ A candidate who solves it silently and perfectly often scores WORSE
    than one who reasons out loud, hits a snag, takes a hint well, and
    finishes. They are hiring a colleague, and most of the job is
    thinking with other people.

WHEN YOU ARE STUCK — this is expected, and it is a scored moment
  ✓ Say so: "I am stuck on how to handle overlapping intervals. Let me
    think about what the brute force does and work backwards."
  ✓ Go back to a concrete example and trace it by hand.
  ✓ Solve a simpler version first — sorted input, no duplicates, n = 2.
  ✓ State a brute force and then optimise it. A working O(n squared)
    beats an unfinished O(n).
  ✗ Do not go silent for five minutes.
  ✗ Do not guess at syntax and hope.
  ✗ Do not insist your approach works when the interviewer is signalling
    otherwise — take the hint. Hints are offered, not deducted.

PRACTICAL MECHANICS
  • Ask which language you may use, then use the one you know best.
  • You can usually assume a helper exists: "let me assume a function
    that returns the neighbours, and write it after."
  • Write real code, not pseudocode, unless told otherwise — but do not
    obsess over a semicolon.
  • Manage the clock. At the halfway point with no approach, take the
    brute force and get it working.
  • In a virtual interview, share your screen deliberately, close
    everything else, and check your setup beforehand.

THE QUESTIONS YOU ASK AT THE END are also scored. Have three ready:
  "What does success look like in the first six months?"
  "What is the team's biggest technical challenge right now?"
  "How does code review and mentorship work here?"`,
      },
      {
        type: 'warning',
        title: 'Silence is the most damaging habit',
        content: 'You are being evaluated on reasoning, and the interviewer can only assess what you say. Long silences read as being lost even when you are thinking productively, and they make it impossible to offer a hint at the right moment. Narrate continuously — even "I am considering two options and weighing them" is far better than nothing.',
      },
      {
        type: 'tip',
        title: 'Practise out loud, with a timer, on a whiteboard or plain editor',
        content: 'Solving problems in an IDE with autocomplete and instant feedback trains a different skill than the one being tested. Practise speaking the whole time in a plain text editor with a 35-minute timer. Recording yourself once is uncomfortable and unusually informative — most people discover they go silent far more than they realised.',
      },
      {
        type: 'keypoints',
        items: [
          'Clarify inputs, edge cases, and scale before writing anything — the ambiguity is deliberate.',
          'State your approach and its complexity before coding, so you can be redirected early.',
          'Narrate continuously; silence is the most common and most damaging failure.',
          'Test your own code out loud — finding your own bug scores far better than being told.',
          'Being stuck is expected: say so, simplify, and take hints gracefully.',
          'A working brute force beats an unfinished optimal solution.',
          'Prepare three questions to ask — they are part of the assessment.',
        ],
      },
    ],
    exercises: [
      {
        id: 'job-5-ex1',
        title: 'Choose an Algorithm From the Constraints',
        description: 'Constraints tell you the intended complexity. pickApproach(n, timeLimitSeconds) returns the most demanding complexity that fits, assuming roughly 100 million operations per second: return "O(n!)" if n <= 10, "O(2^n)" if n <= 22, "O(n^3)" if n <= 400, "O(n^2)" if n <= 10000, "O(n log n)" if n <= 5000000, otherwise "O(n)". Ignore timeLimitSeconds unless it is 0 or less, in which case return "invalid".',
        type: 'coding',
        starterCode: `function pickApproach(n, timeLimitSeconds) {
  // map the input size to the largest complexity that still fits
}`,
        solution: `function pickApproach(n, timeLimitSeconds) {
  if (timeLimitSeconds <= 0) return 'invalid';
  if (n <= 10) return 'O(n!)';
  if (n <= 22) return 'O(2^n)';
  if (n <= 400) return 'O(n^3)';
  if (n <= 10000) return 'O(n^2)';
  if (n <= 5000000) return 'O(n log n)';
  return 'O(n)';
}`,
        testCases: [
          { input: [8, 1], expected: 'O(n!)', label: 'Tiny n allows permutations' },
          { input: [20, 1], expected: 'O(2^n)', label: 'Subset enumeration territory' },
          { input: [5000, 1], expected: 'O(n^2)', label: 'Nested loops are fine here' },
          { input: [1000000, 1], expected: 'O(n log n)', label: 'Sorting is affordable' },
          { input: [100000000, 1], expected: 'O(n)', label: 'Only a linear pass will do' },
          { input: [100, 0], expected: 'invalid', label: 'No time limit given' },
        ],
        hints: [
          'Check the thresholds from smallest n upward.',
          'A stated constraint of n <= 20 is a strong hint that exponential is intended.',
          'This reasoning belongs in the interview out loud, not just in your head.',
        ],
      },
      {
        id: 'job-5-ex2',
        title: 'Score an Interview Performance',
        description: 'Understand the rubric. scoreInterview(performance) takes booleans { clarifiedRequirements, statedApproach, narrated, testedOwnCode, statedComplexity, solvedOptimally } and returns { score, feedback }. Each true item adds 1 except solvedOptimally which adds 2 (maximum 7). Push feedback for each MISSING item in this order: "ask clarifying questions", "state your approach first", "think out loud", "test your own code", "state the complexity", "aim for the optimal solution".',
        type: 'coding',
        starterCode: `function scoreInterview(performance) {
  // 1 point each, 2 for solvedOptimally; feedback for what is missing
}`,
        solution: `function scoreInterview(performance) {
  const ITEMS = [
    ['clarifiedRequirements', 'ask clarifying questions', 1],
    ['statedApproach', 'state your approach first', 1],
    ['narrated', 'think out loud', 1],
    ['testedOwnCode', 'test your own code', 1],
    ['statedComplexity', 'state the complexity', 1],
    ['solvedOptimally', 'aim for the optimal solution', 2],
  ];

  let score = 0;
  const feedback = [];
  for (const [key, advice, points] of ITEMS) {
    if (performance[key]) score += points;
    else feedback.push(advice);
  }
  return { score, feedback };
}`,
        testCases: [
          {
            input: [{
              clarifiedRequirements: true, statedApproach: true, narrated: true,
              testedOwnCode: true, statedComplexity: true, solvedOptimally: true,
            }],
            expected: { score: 7, feedback: [] },
            label: 'A strong performance',
          },
          {
            input: [{
              clarifiedRequirements: false, statedApproach: false, narrated: false,
              testedOwnCode: false, statedComplexity: false, solvedOptimally: true,
            }],
            expected: {
              score: 2,
              feedback: ['ask clarifying questions', 'state your approach first', 'think out loud', 'test your own code', 'state the complexity'],
            },
            label: 'Solved it silently — a weak signal despite the right answer',
          },
          {
            input: [{
              clarifiedRequirements: true, statedApproach: true, narrated: true,
              testedOwnCode: true, statedComplexity: true, solvedOptimally: false,
            }],
            expected: { score: 5, feedback: ['aim for the optimal solution'] },
            label: 'Excellent process, suboptimal solution — often still a pass',
          },
        ],
        hints: [
          'A fixed list keeps the scoring and feedback order deterministic.',
          'Only solvedOptimally is worth two points.',
          'Compare tests 2 and 3 — process is worth more than most candidates assume.',
        ],
      },
    ],
    quiz: [
      {
        question: 'You solve the problem correctly but say almost nothing throughout. How does that usually score?',
        options: [
          'Perfectly — the solution is what matters',
          'Poorly relative to the outcome — communication is explicitly assessed, and the interviewer cannot evaluate reasoning they could not hear',
          'It depends entirely on the company',
          'Better, since it shows independence',
        ],
        correct: 1,
        explanation: 'Interviewers grade problem solving, coding, communication, and testing. Silence removes their evidence for most of that, and prevents them offering a hint at the right moment. They are also assessing whether working with you would be productive.',
      },
      {
        question: 'Twenty minutes in you have no optimal approach. What is the best move?',
        options: [
          'Keep searching for the optimal solution',
          'State the brute force, get it working, then discuss how you would optimise — a working suboptimal solution beats an unfinished optimal one',
          'Ask to change the question',
          'Admit you cannot solve it',
        ],
        correct: 1,
        explanation: 'Working code demonstrates you can deliver, and articulating the improvement shows you understand why it is suboptimal. Running out of time with nothing that executes leaves the interviewer very little to score positively.',
      },
      {
        type: 'fill_blank',
        question: 'A stated constraint of n <= 20 is a strong hint that an [BLANK] solution is intended. Always [BLANK] the requirements before coding — the ambiguity in the problem is usually deliberate.',
        blanks: ['exponential', 'clarify'],
        explanation: 'Around 2^20 is about a million operations, which is trivially fast — so a small bound signals that subset or permutation enumeration is acceptable. Underspecified problems test whether you identify the gaps rather than assume your way past them.',
      },
      {
        question: 'The interviewer offers a hint. What should you do?',
        options: [
          'Decline it to demonstrate independence',
          'Take it, say what it makes you think, and continue — hints are offered as part of the collaboration and refusing one wastes time you do not have',
          'Ignore it and continue with your approach',
          'Ask for the full solution instead',
        ],
        correct: 1,
        explanation: 'Hints are a normal part of a well-run interview, and how you receive one is itself informative — it mirrors receiving feedback from a colleague. Refusing help while running out of time reads as poor collaboration, not as strength.',
      },
    ],
  },

  // ── 2. STUDY PLAN ──────────────────────────────────────────────────────────
  {
    id: 'job-6',
    title: 'A Study Plan That Actually Works',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Most interview preparation fails not from lack of effort but from grinding problems in a way that does not build retrievable knowledge. Solving three hundred problems and remembering none of them is a real and common outcome. A smaller number studied deliberately beats a larger number rushed.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'How to practise so it sticks',
        content: `THE MISTAKE: read a problem, struggle for five minutes, look at the
solution, think "that makes sense", and move on. You have now watched
someone else solve it. Recognition is not recall, and the interview
requires recall.

WHAT ACTUALLY BUILDS THE SKILL

  1. STRUGGLE FIRST, WITH A LIMIT
     Give it a genuine 25-30 minutes before looking anything up. The
     productive struggle is where the learning happens — but grinding
     for three hours on one problem is not efficient either.

  2. AFTER READING A SOLUTION, CLOSE IT AND REIMPLEMENT FROM SCRATCH
     This is the step almost everyone skips, and it is the one that
     converts "I understood it" into "I can produce it".

  3. WRITE DOWN THE PATTERN, NOT THE PROBLEM
     Not "Two Sum uses a hash map" but "when you need to find a pair
     summing to a target, remember what you have already seen".
     Patterns transfer; individual problems do not.

  4. REVISIT ON A SCHEDULE (spaced repetition)
     Day 1, day 3, day 7, day 21. If you can still solve it cleanly,
     push the interval out. If you cannot, reset it. Twenty minutes of
     review beats an hour of new problems once you have a backlog.

  5. TRACK WHAT YOU GOT WRONG AND WHY
     "Off-by-one in the binary search bound" is actionable.
     "Got it wrong" is not. A short log of failure REASONS reveals your
     actual weak spots within a couple of weeks.

THE PATTERNS THAT COVER MOST INTERVIEW QUESTIONS
  two pointers · sliding window · fast and slow pointers · binary search
  (including on the answer) · BFS and DFS · backtracking · topological
  sort · heap / top-K · prefix sums · intervals · hash map counting ·
  dynamic programming (1D, 2D, and knapsack shapes) · union-find ·
  monotonic stack

  Roughly fifteen patterns. If you can recognise which one applies from
  the problem statement, you are most of the way there — recognition of
  the pattern is the actual skill being tested.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'A realistic plan, and how to know it is working',
        content: `AN 8-WEEK PLAN, assuming 1-2 focused hours on most days

  WEEKS 1-2   FOUNDATIONS
    Arrays, strings, hash maps, two pointers, sliding window.
    Target: 4-5 problems a week, each fully understood and reimplemented.
    Re-derive Big O for every one out loud.

  WEEKS 3-4   STRUCTURES
    Linked lists, stacks, queues, trees, BFS/DFS, binary search.
    Start the spaced-repetition review of weeks 1-2.

  WEEKS 5-6   THE HARDER PATTERNS
    Graphs, backtracking, heaps, intervals, dynamic programming.
    DP is where most people stall — take it slowly and do many small
    ones rather than a few large ones.

  WEEKS 7-8   SIMULATION
    Timed mock interviews out loud. System design if the role requires
    it. Behavioural stories written out. Review your failure log.

  ⚠ QUALITY OVER COUNT. Fifty problems you can reproduce beats three
    hundred you have seen. Curated lists (Blind 75, Grind 75, NeetCode
    150) exist because they cover the patterns with minimal redundancy.

MOCK INTERVIEWS ARE THE HIGHEST-VALUE PRACTICE
  Nothing else reproduces the pressure of an audience. Use a peer,
  interviewing.io, or Pramp. Doing three of these changes your
  performance more than another fifty solo problems.

SIGNS IT IS WORKING
  ✓ you recognise the pattern within two minutes of reading a problem
  ✓ you can explain your approach before writing code
  ✓ you find your own bugs while testing
  ✓ problems you solved three weeks ago are still solvable today

SIGNS IT IS NOT
  ✗ you can only solve problems you have seen before
  ✗ you look at the solution within ten minutes
  ✗ you cannot explain WHY the approach works
  ✗ your count is rising but your success rate on fresh problems is not

SUSTAINABILITY: a consistent hour a day beats an eight-hour Saturday.
  Burning out at week three is the most common way preparation ends,
  and it is worse than a slower pace maintained to the interview.`,
      },
      {
        type: 'warning',
        title: 'Reading solutions is not practice',
        content: 'Understanding an explanation produces a strong and misleading feeling of competence. The only reliable test is closing the page and producing the code yourself, and then again a week later. If you have never failed to reproduce something you "understood", you have probably not been testing yourself.',
      },
      {
        type: 'tip',
        title: 'Keep a one-line failure log',
        content: 'After every problem you get wrong, write one line: the problem, and specifically why. Within two weeks the pattern is obvious — usually two or three recurring causes rather than random gaps. Fixing those is far more efficient than doing more problems and hoping.',
      },
      {
        type: 'keypoints',
        items: [
          'Struggle for 25-30 minutes before looking at a solution, then reimplement it from scratch.',
          'Record the transferable pattern, not the individual problem.',
          'Review on a spaced schedule — day 1, 3, 7, 21 — and reset the interval when you fail.',
          'Roughly fifteen patterns cover most interview questions; recognition is the real skill.',
          'Fifty problems you can reproduce beats three hundred you have seen.',
          'Mock interviews out loud are the highest-value practice available.',
          'A consistent hour daily beats an occasional long session — burnout ends more preparations than difficulty does.',
        ],
      },
    ],
    exercises: [
      {
        id: 'job-6-ex1',
        title: 'Build a Spaced Repetition Schedule',
        description: 'Implement the review algorithm. nextReview(problem) takes { lastInterval, solvedCleanly } and returns the next interval in days: if solvedCleanly is false, reset to 1; otherwise advance through 1, 3, 7, 21, 60, staying at 60 once reached. An unrecognised lastInterval that is not in the sequence should be treated as 1 before advancing.',
        type: 'coding',
        starterCode: `function nextReview(problem) {
  // failed -> 1; otherwise advance through 1, 3, 7, 21, 60 and cap at 60
}`,
        solution: `function nextReview(problem) {
  const LADDER = [1, 3, 7, 21, 60];
  if (!problem.solvedCleanly) return 1;

  const idx = LADDER.indexOf(problem.lastInterval);
  if (idx === -1) return LADDER[1];          // unknown interval: treat as 1
  return LADDER[Math.min(idx + 1, LADDER.length - 1)];
}`,
        testCases: [
          { input: [{ lastInterval: 1, solvedCleanly: true }], expected: 3, label: 'First success advances' },
          { input: [{ lastInterval: 7, solvedCleanly: true }], expected: 21, label: 'Mid-ladder' },
          { input: [{ lastInterval: 60, solvedCleanly: true }], expected: 60, label: 'Capped at the top' },
          { input: [{ lastInterval: 21, solvedCleanly: false }], expected: 1, label: 'A failure resets to tomorrow' },
          { input: [{ lastInterval: 5, solvedCleanly: true }], expected: 3, label: 'Unknown interval treated as 1' },
        ],
        hints: [
          'Handle the failure case before touching the ladder.',
          'indexOf gives the current position; Math.min caps the advance.',
          'Resetting on failure is what makes spaced repetition work.',
        ],
      },
      {
        id: 'job-6-ex2',
        title: 'Find Your Weakest Pattern',
        description: 'Turn a failure log into a plan. weakestPatterns(attempts, threshold) takes { pattern, solved } records and returns the patterns whose success rate is BELOW threshold (a fraction between 0 and 1), sorted by success rate ascending, ties broken alphabetically. Only include patterns with at least 3 attempts, since fewer is not enough signal.',
        type: 'coding',
        starterCode: `function weakestPatterns(attempts, threshold) {
  // group by pattern, need 3+ attempts, keep those below threshold
}`,
        solution: `function weakestPatterns(attempts, threshold) {
  const stats = new Map();
  for (const a of attempts) {
    if (!stats.has(a.pattern)) stats.set(a.pattern, { total: 0, solved: 0 });
    const s = stats.get(a.pattern);
    s.total++;
    if (a.solved) s.solved++;
  }

  return [...stats.entries()]
    .filter(([, s]) => s.total >= 3 && s.solved / s.total < threshold)
    .map(([pattern, s]) => ({ pattern, rate: s.solved / s.total }))
    .sort((a, b) => a.rate - b.rate || a.pattern.localeCompare(b.pattern))
    .map(x => x.pattern);
}`,
        testCases: [
          {
            input: [[
              { pattern: 'dp', solved: false },
              { pattern: 'dp', solved: false },
              { pattern: 'dp', solved: true },
              { pattern: 'twoPointers', solved: true },
              { pattern: 'twoPointers', solved: true },
              { pattern: 'twoPointers', solved: true },
            ], 0.5],
            expected: ['dp'],
            label: 'DP at 33% is below the threshold',
          },
          {
            input: [[
              { pattern: 'graphs', solved: false },
              { pattern: 'graphs', solved: false },
            ], 0.5],
            expected: [],
            label: 'Only two attempts — not enough signal',
          },
          {
            input: [[
              { pattern: 'b', solved: false }, { pattern: 'b', solved: false }, { pattern: 'b', solved: false },
              { pattern: 'a', solved: false }, { pattern: 'a', solved: false }, { pattern: 'a', solved: false },
            ], 0.5],
            expected: ['a', 'b'],
            label: 'Equal rates broken alphabetically',
          },
          { input: [[], 0.5], expected: [], label: 'No attempts logged' },
        ],
        hints: [
          'Tally total and solved per pattern in one pass.',
          'The minimum of 3 attempts avoids reacting to noise.',
          'Sort ascending — the worst pattern is the one to study first.',
        ],
      },
    ],
    quiz: [
      {
        question: 'You read a solution and it makes complete sense. What should you do next?',
        options: [
          'Move on to the next problem',
          'Close the solution and reimplement it from scratch — understanding an explanation is recognition, and the interview requires recall',
          'Bookmark it for later review',
          'Read two more solutions to the same problem',
        ],
        correct: 1,
        explanation: 'Following someone else\'s reasoning produces a strong feeling of competence that does not survive a blank editor. Reproducing it yourself, and again a week later, is the only reliable check — and it is the step most people skip.',
      },
      {
        question: 'Which is better preparation?',
        options: [
          '300 problems attempted once each',
          '50 problems you can reproduce from scratch, reviewed on a spaced schedule',
          '500 problems read without coding',
          'Memorising solutions to the most common questions',
        ],
        correct: 1,
        explanation: 'Interviews test whether you can produce a solution to something you have not seen, which comes from internalised patterns rather than coverage. Curated lists exist precisely because roughly fifty well-chosen problems cover the patterns with little redundancy.',
      },
      {
        type: 'fill_blank',
        question: 'Reviewing at expanding intervals — day 1, 3, 7, 21 — is called [BLANK] repetition. Record the transferable [BLANK] rather than the individual problem, because that is what generalises to questions you have not seen.',
        blanks: ['spaced', 'pattern'],
        explanation: 'Expanding intervals exploit the spacing effect, and resetting on failure concentrates effort where retention is weakest. Recording "when finding a pair summing to a target, remember what you have seen" transfers; recording "Two Sum uses a hash map" does not.',
      },
      {
        question: 'What is the highest-value form of interview practice?',
        options: [
          'Solving more problems alone',
          'Timed mock interviews out loud with another person — nothing else reproduces performing under observation',
          'Reading editorial solutions',
          'Watching recorded interviews',
        ],
        correct: 1,
        explanation: 'The specific skill that fails under pressure is explaining your reasoning while solving, and that can only be practised with an audience. Three mock interviews typically change performance more than another fifty solo problems.',
      },
    ],
  },

  // ── 3. SYSTEM DESIGN INTERVIEW ─────────────────────────────────────────────
  {
    id: 'job-7',
    title: 'The System Design Interview',
    duration: '55 min',
    sections: [
      {
        type: 'text',
        content: 'System design interviews are deliberately open-ended, which is exactly what makes them uncomfortable. There is no correct answer — you are being assessed on whether you can scope an ambiguous problem, make trade-offs explicitly, and justify them. A repeatable framework removes most of the anxiety.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The framework, with timings for a 45-minute interview',
        content: `1. REQUIREMENTS (5 minutes) — do not skip this
     FUNCTIONAL: what must it do? Write 3-5 bullets and confirm them.
       "Users can shorten a URL, and visiting a short URL redirects."
     NON-FUNCTIONAL: the numbers that drive every later decision.
       scale, read/write ratio, latency target, availability,
       consistency requirements, retention
     EXPLICITLY OUT OF SCOPE: "I will not cover analytics or auth
       unless you want me to." This is scoping, and it is scored.

2. ESTIMATION (5 minutes) — order of magnitude only
     100M daily active users, 10 reads each  -> 1B reads/day
     1B / 86,400s ≈ 11,500 QPS average, so plan for ~3x peak ≈ 35,000
     1KB per record x 100M records/day ≈ 100GB/day ≈ 36TB/year
   Round aggressively and say your assumptions out loud. Nobody wants
   precision; they want to see that you can tell whether this fits on
   one machine or needs a hundred.

3. API (5 minutes)
     POST /urls        { longUrl }        -> { shortCode }
     GET  /{shortCode}                    -> 302 redirect
   Keep it small. It anchors everything that follows.

4. DATA MODEL (5 minutes)
     urls(short_code PK, long_url, user_id, created_at, expires_at)
   Say which database type and WHY, and what you would index.

5. HIGH-LEVEL DESIGN (10 minutes) — draw the boxes
     client -> CDN -> load balancer -> app servers -> cache -> database
   Walk one request through end to end, out loud.

6. SCALE AND DEEPEN (10 minutes) — where senior candidates separate
     Where is the bottleneck? Usually the database.
     Add: caching (and an eviction policy), read replicas, partitioning
     or sharding (and state the shard key), a queue for async work,
     a CDN for static content.
     Then: what happens when a component FAILS?

7. WRAP UP (5 minutes)
     Summarise, name the trade-offs you made, and say what you would
     revisit with more time.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Numbers to know, and how the trade-offs are graded',
        content: `LATENCY, ROUGH ORDERS OF MAGNITUDE
  L1 cache reference                    ~1 ns
  main memory reference                ~100 ns
  SSD random read                      ~100 microseconds
  network round trip within a datacenter ~0.5 ms
  disk seek (spinning)                 ~10 ms
  network round trip across continents ~150 ms

  The useful conclusions: memory is roughly a thousand times faster
  than SSD, and a cross-continent round trip dominates everything else
  — which is why CDNs and regional deployment exist.

CAPACITY RULES OF THUMB
  a single well-tuned SQL database: thousands of writes/second
  a single Redis instance: 100,000+ operations/second
  a single app server: a few thousand requests/second
  1 million seconds ≈ 11.5 days; 86,400 seconds in a day

TRADE-OFFS YOU SHOULD NAME EXPLICITLY
  CONSISTENCY vs AVAILABILITY  during a network partition you must pick.
    A bank balance wants consistency; a like count does not.
  LATENCY vs FRESHNESS         caching is faster and can be stale.
  NORMALISED vs DENORMALISED   fewer anomalies vs fewer joins.
  SQL vs NoSQL                 transactions and joins vs horizontal
    scale and flexible schema. "Postgres until it hurts" is a
    defensible and often correct answer.
  SYNC vs ASYNC                a queue absorbs spikes and adds
    eventual consistency plus operational complexity.

⚠ THE MOST COMMON MISTAKES
  • jumping straight to a solution without gathering requirements
  • designing for a billion users when they said ten thousand
  • naming technologies without justifying them ("I'd use Kafka" — why?)
  • ignoring failure entirely: what happens when the cache dies?
  • silence while thinking — narrate, exactly as in a coding interview

WHAT THEY ARE ACTUALLY SCORING
  Can you scope an ambiguous problem, reason quantitatively, make a
  decision and defend it, and change your mind when given new
  information? Not whether you produced the same architecture they
  had in mind.`,
      },
      {
        type: 'warning',
        title: 'Do not design for a scale nobody asked for',
        content: 'Proposing global multi-region sharding for a system serving ten thousand users signals poor judgement rather than expertise. Ask for the numbers first, design for those, and then say how the design would evolve if traffic grew a hundredfold. Knowing when NOT to add complexity is part of what is being assessed.',
      },
      {
        type: 'tip',
        title: 'Say the trade-off out loud, every time',
        content: '"I will add a cache here. That gives us much lower read latency and reduces database load, at the cost of possible staleness — which is acceptable for this data because it changes rarely." That single sentence pattern, repeated for each decision, is most of what distinguishes a strong performance.',
      },
      {
        type: 'keypoints',
        items: [
          'Follow the framework: requirements, estimation, API, data model, high-level design, scale, wrap up.',
          'Gather functional and non-functional requirements first, and state what is out of scope.',
          'Estimate to an order of magnitude and say your assumptions aloud.',
          'Memory is roughly a thousand times faster than SSD; cross-continent round trips dominate.',
          'Name every trade-off explicitly — that sentence pattern is what is being scored.',
          'Do not design for a scale nobody asked for, and always address component failure.',
          'There is no single correct answer; defensible reasoning is the deliverable.',
        ],
      },
    ],
    exercises: [
      {
        id: 'job-7-ex1',
        title: 'Do the Back-of-Envelope Estimation',
        description: 'Estimate capacity out loud. estimateCapacity(dauMillions, actionsPerUser, bytesPerAction, peakMultiplier) returns { avgQps, peakQps, dailyStorageGb } where avgQps is daily actions divided by 86400 rounded to the nearest integer, peakQps is avgQps times peakMultiplier rounded, and dailyStorageGb is total daily bytes divided by 1e9 rounded to 1 decimal. Treat dauMillions as millions of users.',
        type: 'coding',
        starterCode: `function estimateCapacity(dauMillions, actionsPerUser, bytesPerAction, peakMultiplier) {
  // dailyActions = dauMillions * 1e6 * actionsPerUser
  // avgQps = dailyActions / 86400 ; storage in GB = bytes / 1e9
}`,
        solution: `function estimateCapacity(dauMillions, actionsPerUser, bytesPerAction, peakMultiplier) {
  const dailyActions = dauMillions * 1e6 * actionsPerUser;
  const avgQps = Math.round(dailyActions / 86400);
  const peakQps = Math.round(avgQps * peakMultiplier);
  const dailyStorageGb = Math.round((dailyActions * bytesPerAction / 1e9) * 10) / 10;
  return { avgQps, peakQps, dailyStorageGb };
}`,
        testCases: [
          {
            input: [100, 10, 1000, 3],
            expected: { avgQps: 11574, peakQps: 34722, dailyStorageGb: 1000 },
            label: '100M users, 10 actions each',
          },
          {
            input: [1, 5, 500, 2],
            expected: { avgQps: 58, peakQps: 116, dailyStorageGb: 2.5 },
            label: 'A much smaller service',
          },
          {
            input: [0, 10, 1000, 3],
            expected: { avgQps: 0, peakQps: 0, dailyStorageGb: 0 },
            label: 'No users yet',
          },
        ],
        hints: [
          '86,400 seconds in a day is worth memorising.',
          'Round QPS to whole numbers and storage to one decimal.',
          'In the interview, say the assumptions aloud as you go.',
        ],
      },
      {
        id: 'job-7-ex2',
        title: 'Recommend a Datastore From Requirements',
        description: 'Justify the choice, do not name-drop. recommendStore(requirements) takes { needsTransactions, needsComplexQueries, writeQps, needsSubMillisecond, dataStructured } and returns the first match: "redis" if needsSubMillisecond; "postgres" if needsTransactions or needsComplexQueries; "cassandra" if writeQps > 50000; "mongodb" if dataStructured is false; otherwise "postgres".',
        type: 'coding',
        starterCode: `function recommendStore(requirements) {
  // sub-millisecond -> transactions/queries -> huge writes -> unstructured
}`,
        solution: `function recommendStore(requirements) {
  if (requirements.needsSubMillisecond) return 'redis';
  if (requirements.needsTransactions || requirements.needsComplexQueries) return 'postgres';
  if (requirements.writeQps > 50000) return 'cassandra';
  if (!requirements.dataStructured) return 'mongodb';
  return 'postgres';
}`,
        testCases: [
          {
            input: [{ needsTransactions: true, needsComplexQueries: true, writeQps: 100, needsSubMillisecond: false, dataStructured: true }],
            expected: 'postgres',
            label: 'Transactions and joins point at a relational database',
          },
          {
            input: [{ needsTransactions: false, needsComplexQueries: false, writeQps: 100, needsSubMillisecond: true, dataStructured: true }],
            expected: 'redis',
            label: 'Sub-millisecond means in-memory',
          },
          {
            input: [{ needsTransactions: false, needsComplexQueries: false, writeQps: 200000, needsSubMillisecond: false, dataStructured: true }],
            expected: 'cassandra',
            label: 'Extreme write throughput',
          },
          {
            input: [{ needsTransactions: false, needsComplexQueries: false, writeQps: 100, needsSubMillisecond: false, dataStructured: true }],
            expected: 'postgres',
            label: 'Nothing exotic required — the boring answer is correct',
          },
        ],
        hints: [
          'Return on the first match; the order encodes which constraint is hardest.',
          'The default is deliberately Postgres — most systems never outgrow it.',
          'In the interview, state the reason alongside the choice.',
        ],
      },
    ],
    quiz: [
      {
        question: 'What should you do FIRST in a system design interview?',
        options: [
          'Draw the architecture diagram',
          'Gather functional and non-functional requirements, and state what is out of scope — the problem is deliberately ambiguous',
          'Choose the database',
          'Estimate the storage needs',
        ],
        correct: 1,
        explanation: 'The question is intentionally underspecified because scoping is being assessed. Jumping to a design means solving a problem nobody asked for. Five minutes establishing scale, read/write ratio, and consistency needs determines every decision that follows.',
      },
      {
        question: 'The interviewer says the system serves 10,000 users. You propose multi-region sharding. What does this signal?',
        options: [
          'Strong scalability expertise',
          'Poor judgement — designing for a scale nobody asked for adds complexity and cost without benefit, and knowing when not to is part of the assessment',
          'Appropriate forward planning',
          'Nothing either way',
        ],
        correct: 1,
        explanation: 'Ten thousand users fit comfortably on a single database. Proposing global sharding suggests you reach for complexity by default. The stronger answer designs for the stated scale and then explains how it would evolve if traffic grew a hundredfold.',
      },
      {
        type: 'fill_blank',
        question: 'There are [BLANK] seconds in a day, which is the number you divide by to turn daily volume into QPS. Every design decision should be paired with an explicit [BLANK] — what you gain and what you give up.',
        blanks: ['86400', 'trade-off'],
        explanation: 'Converting daily actions into a per-second rate is the core estimation step, and 86,400 is worth memorising. Naming the trade-off for each choice — lower latency at the cost of staleness, say — is the single clearest marker of a strong system design performance.',
      },
      {
        question: 'Roughly how much faster is a main memory reference than an SSD random read?',
        options: ['About 10 times', 'About 1,000 times', 'About the same', 'About 10 million times'],
        correct: 1,
        explanation: 'Main memory is around 100 nanoseconds and an SSD random read around 100 microseconds — a factor of roughly a thousand. That gap is the entire justification for caching, and knowing the order of magnitude lets you reason about where a latency budget is actually going.',
      },
    ],
  },

  // ── 4. TAKE-HOMES & PAIRING ────────────────────────────────────────────────
  {
    id: 'job-8',
    title: 'Take-Home Projects & Pair Programming Rounds',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Many companies have replaced or supplemented whiteboard interviews with a take-home project or a live pairing session. These reward different things than an algorithm round — the code you would actually ship, and whether working with you is pleasant. Both are more forgiving of interview nerves, and both have specific failure modes.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Take-home assignments',
        content: `WHAT THEY ARE ACTUALLY EVALUATING
  Not "did it work" — almost everyone gets it working. They are reading
  for: code you would be comfortable maintaining, tests that mean
  something, clear naming, sensible structure, and a README that shows
  you can communicate.

RESPECT THE TIME BOX, AND SAY WHAT YOU CUT
  If it says four hours, spend about four hours. Going far beyond is
  not rewarded — it disadvantages candidates with less free time and
  signals poor prioritisation. Instead, write it down:
    "Given the four-hour box I prioritised correctness and tests over
     the UI. With more time I would add pagination, a proper error
     boundary, and integration tests for the checkout path."
  That paragraph often scores better than the extra features would have.

THE README IS PART OF THE SUBMISSION
  ## Running it
  npm install && npm test && npm start
  ## Decisions
  Used SQLite so it runs with no setup; the schema would move to
  Postgres in production.
  ## Trade-offs
  Chose polling over websockets for simplicity given the time box.
  ## What I would do next
  Rate limiting, structured logging, and a CI workflow.

  Reviewers frequently read the README first. A submission with no
  explanation forces them to infer your reasoning from the diff.

WHAT SEPARATES A STRONG SUBMISSION
  ✓ tests that would FAIL if the logic broke — not just assertions
    that something is defined
  ✓ meaningful commit history rather than one "initial commit"
  ✓ errors handled deliberately, including the unhappy paths
  ✓ no dead code, no commented-out blocks, no stray console.log
  ✓ dependencies you can justify
  ✓ it runs from a clean clone with the documented commands

  ⚠ Test that last one. A submission that fails on the reviewer's
    machine because you forgot a file or an env var is a common and
    entirely avoidable rejection.

⚠ ON UNPAID TAKE-HOMES: a reasonable one is 2-6 hours. If a company
  asks for twenty hours of unpaid work, or the task looks suspiciously
  like production work they need done, it is legitimate to ask about
  scope or decline. That is information about them, too.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Pair programming and debugging rounds',
        content: `PAIRING ROUNDS assess collaboration as much as ability. The
interviewer is often a future colleague deciding whether working with
you would be productive.

  ✓ THINK OUT LOUD, constantly. Same as a coding round.
  ✓ Ask before large changes: "I would restructure this into two
    functions — does that fit how you would approach it?"
  ✓ Use their conventions, not your preferences. If the codebase uses
    tabs and named exports, do that.
  ✓ Accept suggestions gracefully, and say what changed your mind.
  ✓ Ask about the codebase — curiosity reads well and is genuinely useful.
  ✗ Do not take the keyboard and go silent.
  ✗ Do not criticise the existing code. "This is a mess" lands badly
    when you are talking to the person who wrote it.

DEBUGGING ROUNDS — you are given a broken repository
  1. REPRODUCE IT FIRST. Never start changing code before you have seen
     the failure yourself.
  2. READ THE ERROR AND THE STACK TRACE COMPLETELY, out loud.
  3. FORM ONE HYPOTHESIS and design the check that proves or kills it.
  4. BISECT rather than scanning: is the value correct halfway through
     the pipeline? Each check halves the search space.
  5. FIX THE CAUSE, not the symptom, and say why the fix is correct.
  6. ADD A TEST that would have caught it.

  They are watching your method, not your speed. A candidate who
  narrates a systematic search and finds it in fifteen minutes beats
  one who guesses correctly in three.

CODE REVIEW ROUNDS — you are asked to review a pull request
  Comment in priority order: correctness, then security, then design,
  then tests, then readability. Style belongs to a linter.
  Label severity (blocking / suggestion / nit) and phrase as questions.
  Finding the security bug matters more than the naming nit — and
  saying which ones would block the merge shows judgement.

⚠ FOR ANY OF THESE: set up beforehand. Have your editor, a terminal,
  and a working environment ready. Losing ten minutes of a
  forty-five-minute round to a broken setup is avoidable and costly.`,
      },
      {
        type: 'warning',
        title: 'Verify your take-home runs from a clean clone',
        content: 'Clone your own repository into a fresh directory, follow your own README exactly, and confirm it works. Missing files, uncommitted config, undocumented environment variables, and a required database nobody mentioned are extremely common — and a reviewer who cannot run your project will not spend long trying.',
      },
      {
        type: 'tip',
        title: 'The README earns disproportionate credit',
        content: 'Twenty minutes writing up your decisions, trade-offs, and what you would do next often scores better than two more hours of features. It demonstrates judgement and communication — the two things hardest to assess from code alone, and the two things most valued in a colleague.',
      },
      {
        type: 'keypoints',
        items: [
          'Take-homes assess maintainable code and communication, not just whether it works.',
          'Respect the time box and document explicitly what you cut and why.',
          'The README is part of the submission — decisions, trade-offs, and next steps.',
          'Write tests that would fail if the logic broke, and keep a meaningful commit history.',
          'Always verify it runs from a clean clone using your own instructions.',
          'In pairing, narrate, use their conventions, and never criticise the existing code.',
          'In debugging rounds, reproduce first and bisect — method is what is being scored.',
        ],
      },
    ],
    exercises: [
      {
        id: 'job-8-ex1',
        title: 'Review a Take-Home Submission',
        description: 'Score a submission the way a reviewer would. reviewSubmission(s) takes booleans { runsFromCleanClone, hasReadme, hasMeaningfulTests, handlesErrors, singleCommit, hasDeadCode } and returns { score, issues }. Start at 5 and: subtract 3 and add "does not run from a clean clone" if runsFromCleanClone is false; subtract 1 and add "no README" if hasReadme is false; subtract 1 and add "no meaningful tests" if hasMeaningfulTests is false; subtract 1 and add "errors unhandled" if handlesErrors is false; subtract 1 and add "single commit" if singleCommit is true; subtract 1 and add "dead code left in" if hasDeadCode is true. Clamp the score at 0.',
        type: 'coding',
        starterCode: `function reviewSubmission(s) {
  let score = 5;
  const issues = [];
  // apply the deductions in the order listed, then clamp at 0
}`,
        solution: `function reviewSubmission(s) {
  let score = 5;
  const issues = [];

  if (!s.runsFromCleanClone) { score -= 3; issues.push('does not run from a clean clone'); }
  if (!s.hasReadme) { score -= 1; issues.push('no README'); }
  if (!s.hasMeaningfulTests) { score -= 1; issues.push('no meaningful tests'); }
  if (!s.handlesErrors) { score -= 1; issues.push('errors unhandled'); }
  if (s.singleCommit) { score -= 1; issues.push('single commit'); }
  if (s.hasDeadCode) { score -= 1; issues.push('dead code left in'); }

  return { score: Math.max(0, score), issues };
}`,
        testCases: [
          {
            input: [{
              runsFromCleanClone: true, hasReadme: true, hasMeaningfulTests: true,
              handlesErrors: true, singleCommit: false, hasDeadCode: false,
            }],
            expected: { score: 5, issues: [] },
            label: 'A strong submission',
          },
          {
            input: [{
              runsFromCleanClone: false, hasReadme: true, hasMeaningfulTests: true,
              handlesErrors: true, singleCommit: false, hasDeadCode: false,
            }],
            expected: { score: 2, issues: ['does not run from a clean clone'] },
            label: 'The single most costly failure',
          },
          {
            input: [{
              runsFromCleanClone: false, hasReadme: false, hasMeaningfulTests: false,
              handlesErrors: false, singleCommit: true, hasDeadCode: true,
            }],
            expected: {
              score: 0,
              issues: ['does not run from a clean clone', 'no README', 'no meaningful tests', 'errors unhandled', 'single commit', 'dead code left in'],
            },
            label: 'Everything wrong, clamped at zero',
          },
        ],
        hints: [
          'Apply deductions in the stated order so issues are deterministic.',
          'Not running is weighted heaviest for a reason.',
          'Math.max(0, score) applies the clamp at the end.',
        ],
      },
      {
        id: 'job-8-ex2',
        title: 'Prioritise Code Review Comments',
        description: 'Reviewers comment in priority order. orderComments(comments) takes { text, category } where category is one of "correctness", "security", "design", "tests", "readability", or "style", and returns the texts sorted by that priority order (security first, then correctness, design, tests, readability, style), preserving input order within a category. Drop any comment whose category is "style" entirely — that belongs to a linter.',
        type: 'coding',
        starterCode: `function orderComments(comments) {
  // security > correctness > design > tests > readability; drop style
}`,
        solution: `function orderComments(comments) {
  const ORDER = ['security', 'correctness', 'design', 'tests', 'readability'];

  return comments
    .map((c, i) => ({ ...c, rank: ORDER.indexOf(c.category), i }))
    .filter(c => c.rank !== -1)
    .sort((a, b) => a.rank - b.rank || a.i - b.i)
    .map(c => c.text);
}`,
        testCases: [
          {
            input: [[
              { text: 'rename this variable', category: 'readability' },
              { text: 'SQL injection here', category: 'security' },
              { text: 'off-by-one in the loop', category: 'correctness' },
            ]],
            expected: ['SQL injection here', 'off-by-one in the loop', 'rename this variable'],
            label: 'Security first, readability last',
          },
          {
            input: [[{ text: 'use single quotes', category: 'style' }]],
            expected: [],
            label: 'Style comments dropped — that is the linter\'s job',
          },
          {
            input: [[
              { text: 'first design note', category: 'design' },
              { text: 'second design note', category: 'design' },
            ]],
            expected: ['first design note', 'second design note'],
            label: 'Input order preserved within a category',
          },
          { input: [[]], expected: [], label: 'Nothing to review' },
        ],
        hints: [
          'indexOf against the priority array gives the rank.',
          'A rank of -1 means the category is not in the list, which drops style.',
          'Keep the original index so ties are stable.',
        ],
      },
    ],
    quiz: [
      {
        question: 'A take-home says four hours. You spend twenty and submit something polished. How is that received?',
        options: [
          'Very well — extra effort always helps',
          'Often poorly — it signals difficulty prioritising, disadvantages candidates with less free time, and some companies explicitly check. Stay in the box and document what you cut',
          'It makes no difference',
          'Only a problem if the code is bad',
        ],
        correct: 1,
        explanation: 'The time box is part of the exercise: they want to see what you prioritise under constraint. A README section listing what you deliberately left out and why demonstrates exactly the judgement they are looking for, and does it in twenty minutes rather than sixteen hours.',
      },
      {
        question: 'In a pairing round, you think the existing code is badly structured. What do you say?',
        options: [
          '"This is a mess, let me rewrite it"',
          'Nothing critical — ask about the context and suggest a focused change if it helps: "Would it be worth pulling this into its own function, or is that out of scope here?"',
          'Silently refactor it',
          'Point out every problem you notice',
        ],
        correct: 1,
        explanation: 'You are usually pairing with someone who worked on that code, and they are assessing whether collaborating with you is pleasant. Criticism of unfamiliar code also frequently misses context you do not have. Curiosity and focused, scoped suggestions read far better.',
      },
      {
        type: 'fill_blank',
        question: 'Before submitting a take-home, clone it into a fresh directory and verify it runs from a [BLANK] clone using your own instructions. In a debugging round, always [BLANK] the failure before changing any code.',
        blanks: ['clean', 'reproduce'],
        explanation: 'Missing files, undocumented environment variables, and uncommitted config are common and avoidable rejections — a reviewer who cannot run it will not persevere. Reproducing first means you can verify your fix actually worked rather than assuming it.',
      },
      {
        question: 'What do reviewers most often read first in a take-home submission?',
        options: [
          'The test suite',
          'The README — your decisions, trade-offs, and what you would do next demonstrate judgement that code alone cannot show',
          'The commit history',
          'The main entry point',
        ],
        correct: 1,
        explanation: 'It frames everything they read afterwards and answers the questions they would otherwise have to infer from the diff. A thoughtful README converts choices that might look like omissions into visible, deliberate prioritisation.',
      },
    ],
  },

  // ── 5. NEGOTIATION ─────────────────────────────────────────────────────────
  {
    id: 'job-9',
    title: 'Offers, Negotiation & Choosing',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Salary negotiation is a short conversation with a disproportionately large effect — the difference compounds across every future raise and every subsequent job, since offers are often anchored to what you earned before. Almost nobody is taught how to do it, and the mechanics are learnable in an afternoon.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Before the offer, and what compensation actually consists of',
        content: `RESEARCH FIRST — negotiating without data is guessing
  levels.fyi, Glassdoor, Blind, and salary transparency laws in many
  places now put ranges in the posting itself. Find the range for that
  LEVEL at that COMPANY in that LOCATION. Ask people in your network.

DEFER THE NUMBER FOR AS LONG AS YOU REASONABLY CAN
  Whoever names a figure first anchors the discussion, and early in the
  process you have the least information and the least leverage.
    "I would rather understand the role and level first — what range
     have you budgeted for this position?"
  In many US states and several other jurisdictions it is now unlawful
  to ask your salary HISTORY, and you never have to volunteer it.
  If pressed for a number, give a researched RANGE with its basis:
    "Based on what I have seen for this level in this market, I have
     been looking in the region of X to Y."

TOTAL COMPENSATION IS NOT THE BASE SALARY
  base            the predictable part; drives raises and often bonuses
  bonus           target percentage, and how reliably it actually pays
  equity          RSUs (real value, taxed as income on vest) or options
                  (a right to buy — potentially worthless if the strike
                  price exceeds the eventual value)
  vesting         typically four years with a one-year cliff: leave
                  before twelve months and you get nothing
  signing bonus   often the easiest thing for them to move on, and
                  frequently has a clawback if you leave within a year
  pension/401k    the match is real money
  benefits        health cover, leave, learning budget, equipment
  ⚠ PRIVATE COMPANY EQUITY IS NOT CASH. The valuation is a number
    someone negotiated in a funding round. It may be worth a great deal
    or nothing, you usually cannot sell it, and exercising options can
    create a tax bill on paper gains. Value the offer on what you can
    actually rely on, and treat equity as upside.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'The negotiation itself, and how to decide',
        content: `ALWAYS NEGOTIATE — politely, once, with a reason.
  Recruiters expect it and the first offer is rarely the maximum.
  Withdrawing an offer because someone asked respectfully is
  vanishingly rare, and a company that would is telling you something
  useful.

A SCRIPT THAT WORKS
  "Thank you — I am genuinely excited about the role and the team.
   Based on my research for this level and the [specific skill or
   experience] I would bring, I was hoping we could get the base closer
   to X. Is there flexibility there?"

  Then STOP TALKING. Silence is uncomfortable and it is doing work.

  • Be specific about the number, and give a reason.
  • Negotiate the whole package: if base is capped, ask about the
    signing bonus, equity, start date, learning budget, or title.
  • A competing offer is the strongest lever — never invent one.
  • Get every agreed change IN WRITING before resigning anywhere.
  • Do not accept on the call. "Could I have a few days to consider?"
    is entirely normal and always granted.

EXPLODING OFFERS ("we need an answer by tomorrow") are a pressure
  tactic. It is reasonable to say you need a few days, and how they
  respond is informative about how they treat people generally.

WHAT TO WEIGH BESIDES MONEY — especially for a first role
  ⭐ WHO YOU WILL LEARN FROM. Early on, a strong team and a manager who
     invests in you compounds far faster than a salary difference.
  the work itself, and whether you will ship things
  growth: is there a path, and do people actually get promoted?
  stability: funding, runway, profitability
  flexibility: remote policy, hours, and whether it is genuine
  commute and location
  the people you met — did they seem to enjoy working there?

QUESTIONS THAT REVEAL A LOT
  "What does the first six months look like for this role?"
  "How do people get promoted here, and who was promoted recently?"
  "What does on-call look like?"
  "Why is this position open?"
  "What would you change about working here?"

⚠ THE COST OF NOT NEGOTIATING COMPOUNDS. A difference of a few thousand
  at the start propagates through every percentage raise and anchors
  your next offer. It is one uncomfortable conversation.`,
      },
      {
        type: 'warning',
        title: 'Never accept on the call, and never invent a competing offer',
        content: 'Taking a few days is standard and lets you compare properly rather than deciding on adrenaline. Fabricating a competing offer is the one move that genuinely backfires — recruiters talk to each other, it is sometimes verifiable, and being caught ends the process and can follow you.',
      },
      {
        type: 'tip',
        title: 'Ask for the range before you give a number',
        content: '"What range have you budgeted for this level?" is a completely normal question, and increasingly a legally required disclosure. It costs nothing to ask, and it means you negotiate with information rather than anchoring yourself low against a figure you guessed.',
      },
      {
        type: 'keypoints',
        items: [
          'Research the range for the level, company, and location before any conversation.',
          'Defer naming a number; ask for their budgeted range instead.',
          'Total compensation includes bonus, equity, vesting terms, pension match, and benefits.',
          'Private company equity is not cash — value the offer on what you can rely on.',
          'Always negotiate once, politely, with a specific number and a reason, then stop talking.',
          'Get changes in writing, never accept on the call, and never invent a competing offer.',
          'For a first role, who you learn from usually compounds faster than the salary difference.',
        ],
      },
    ],
    exercises: [
      {
        id: 'job-9-ex1',
        title: 'Compare Total Compensation',
        description: 'Compare offers properly. compareOffers(offers) takes { name, base, bonusPercent, equityTotal, vestYears, signingBonus } and returns the offers sorted by first-year total descending, as { name, firstYear }. First-year total is base + (base × bonusPercent / 100) + (equityTotal / vestYears) + signingBonus, rounded to the nearest whole number. Ties are broken by input order.',
        type: 'coding',
        starterCode: `function compareOffers(offers) {
  // firstYear = base + bonus + annual equity + signing bonus
}`,
        solution: `function compareOffers(offers) {
  return offers
    .map((o, i) => ({
      name: o.name,
      firstYear: Math.round(
        o.base + (o.base * o.bonusPercent) / 100 + o.equityTotal / o.vestYears + o.signingBonus
      ),
      i,
    }))
    .sort((a, b) => b.firstYear - a.firstYear || a.i - b.i)
    .map(({ name, firstYear }) => ({ name, firstYear }));
}`,
        testCases: [
          {
            input: [[
              { name: 'A', base: 100000, bonusPercent: 10, equityTotal: 80000, vestYears: 4, signingBonus: 10000 },
              { name: 'B', base: 120000, bonusPercent: 0, equityTotal: 0, vestYears: 4, signingBonus: 0 },
            ]],
            expected: [{ name: 'A', firstYear: 140000 }, { name: 'B', firstYear: 120000 }],
            label: 'The lower base is the better offer once equity counts',
          },
          {
            input: [[
              { name: 'X', base: 100000, bonusPercent: 0, equityTotal: 0, vestYears: 4, signingBonus: 0 },
              { name: 'Y', base: 100000, bonusPercent: 0, equityTotal: 0, vestYears: 4, signingBonus: 0 },
            ]],
            expected: [{ name: 'X', firstYear: 100000 }, { name: 'Y', firstYear: 100000 }],
            label: 'Tie broken by input order',
          },
          { input: [[]], expected: [], label: 'No offers yet' },
        ],
        hints: [
          'Equity is divided across the vesting years for an annual figure.',
          'Keep the original index so ties are stable.',
          'Remember a signing bonus only applies to the first year — a real comparison also looks at year two.',
        ],
      },
      {
        id: 'job-9-ex2',
        title: 'Calculate Vested Equity',
        description: 'Vesting schedules have a cliff. vestedShares(totalShares, monthsWorked, cliffMonths, vestMonths) returns how many shares have vested, rounded DOWN: nothing before the cliff, then a proportional amount (totalShares × monthsWorked / vestMonths), capped at totalShares. Return 0 for negative monthsWorked.',
        type: 'coding',
        starterCode: `function vestedShares(totalShares, monthsWorked, cliffMonths, vestMonths) {
  // nothing before the cliff; then proportional, capped at the total
}`,
        solution: `function vestedShares(totalShares, monthsWorked, cliffMonths, vestMonths) {
  if (monthsWorked < 0) return 0;
  if (monthsWorked < cliffMonths) return 0;
  const proportion = Math.min(monthsWorked / vestMonths, 1);
  return Math.floor(totalShares * proportion);
}`,
        testCases: [
          { input: [4800, 11, 12, 48], expected: 0, label: 'One month before the cliff — you get nothing' },
          { input: [4800, 12, 12, 48], expected: 1200, label: 'At the cliff, a full quarter vests at once' },
          { input: [4800, 24, 12, 48], expected: 2400, label: 'Halfway through' },
          { input: [4800, 60, 12, 48], expected: 4800, label: 'Fully vested and capped' },
          { input: [4800, -1, 12, 48], expected: 0, label: 'Invalid input' },
        ],
        hints: [
          'The cliff check comes before any proportional calculation.',
          'Math.min caps the proportion at 1 so staying longer does not over-vest.',
          'Test 1 versus test 2 is why leaving at eleven months is expensive.',
        ],
      },
    ],
    quiz: [
      {
        question: 'A recruiter asks for your salary expectations early in the process. What is the best response?',
        options: [
          'Give your current salary',
          'Ask what range they have budgeted for the level — you have the least information at this point, and whoever names a number first anchors the discussion',
          'Name the highest number you can justify',
          'Refuse to discuss compensation',
        ],
        correct: 1,
        explanation: 'Anchoring genuinely shapes the outcome, and early on you know least about the level and scope. Asking for their range is normal and increasingly a legal disclosure requirement. Salary history in particular is now unlawful to ask in many jurisdictions and should never be volunteered.',
      },
      {
        question: 'You leave a company after 11 months with a four-year vest and a one-year cliff. How much equity do you keep?',
        options: [
          'About a quarter',
          'None — the cliff means no shares vest at all before the twelve-month mark',
          'Eleven forty-eighths',
          'All of it, prorated at exit',
        ],
        correct: 1,
        explanation: 'A cliff is all-or-nothing: reach it and a full year vests at once, leave a day before and you receive nothing. This is precisely why the twelve-month mark matters when considering an early move, and why it is worth checking the exact date.',
      },
      {
        type: 'fill_blank',
        question: 'Always negotiate once, politely, with a specific number and a reason — then [BLANK] talking. Never accept on the call; asking for a few days to [BLANK] is entirely standard.',
        blanks: ['stop', 'consider'],
        explanation: 'Silence after your ask puts the next move on them, and candidates routinely undermine themselves by immediately softening it. Taking a few days lets you compare offers with a clear head rather than deciding under the pressure of the moment.',
      },
      {
        question: 'For a first engineering role, what should weigh most heavily besides compensation?',
        options: [
          'The company\'s brand recognition',
          'Who you will learn from — an engaged manager and a strong team compound faster early on than a modest salary difference',
          'The office location',
          'The size of the equity grant',
        ],
        correct: 1,
        explanation: 'Early career growth is driven mostly by feedback quality, code review, and the people around you. A slightly lower offer with genuine mentorship typically produces a stronger engineer within two years — and stronger subsequent offers.',
      },
    ],
  },

  // ── 6. FIRST 90 DAYS ───────────────────────────────────────────────────────
  {
    id: 'job-10',
    title: 'Your First 90 Days & Growing From There',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Getting hired is the beginning. The first three months set expectations that are hard to reset afterwards, and the behaviours that earn a promotion are different from the ones that got you the offer. Most of this is learnable and almost none of it is technical.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The first 90 days',
        content: `WEEKS 1-2 — LEARN, AND SHIP SOMETHING SMALL
  ✓ Get the development environment working and WRITE DOWN every step
    that was missing. Fixing the onboarding docs is the ideal first
    pull request: genuinely useful, low risk, and it shows you notice
    things.
  ✓ Ship a tiny change to production early — a typo fix, a log message.
    It teaches you the whole path from branch to deploy while the
    stakes are nothing.
  ✓ Ask a great many questions and take notes so you ask each once.
  ✓ Read code more than you write it. Follow one request end to end.
  ✓ Meet people. Ask what they work on and what frustrates them.

WEEKS 3-6 — CONTRIBUTE
  ✓ Take small well-defined tickets and finish them completely.
  ✓ Review other people's pull requests — the fastest way to learn a
    codebase, and it makes you useful immediately.
  ✓ Start noticing patterns: how the team decides, who knows what.

WEEKS 7-12 — OWN SOMETHING
  ✓ Take a feature end to end, including the parts nobody enjoys.
  ✓ Ask your manager directly: "What would a strong first six months
    look like for me?" and write the answer down.

⚠ ASKING FOR HELP IS EXPECTED, AND THERE IS A GOOD WAY TO DO IT
  Timebox yourself to about 45 minutes, then ask — and make the ask
  cheap to answer:
    "The staging deploy fails at the migration step with error X. I have
     checked the credentials and it works locally. I suspect a
     permissions difference — where would you look?"
  That shows what you tried and what you concluded. New engineers who
  stay silent for three days lose far more credibility than those who
  ask on day one.

⚠ IMPOSTER SYNDROME IS NEARLY UNIVERSAL AT THIS STAGE. You were hired
  knowing you would need to learn. Confusion in month one is the
  expected state, not evidence of a mistake. It genuinely does fade.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'What actually earns growth afterwards',
        content: `THE SHIFT: junior engineers are judged on the tasks they complete.
Senior engineers are judged on the problems that stop existing.

WHAT PROMOTIONS ACTUALLY REWARD
  ✓ RELIABILITY. Doing what you said, by when you said, and raising it
    early when you cannot. This is valued more than raw brilliance and
    is entirely within your control.
  ✓ OWNERSHIP. Following through past the code: the deploy, the
    monitoring, the documentation, the follow-up bug.
  ✓ MULTIPLYING OTHERS. Reviewing promptly, writing the doc, answering
    questions, improving the tooling. This is the clearest marker of
    scope beyond yourself.
  ✓ JUDGEMENT. Knowing what not to build, and when good enough is.
  ✓ COMMUNICATION. Writing a clear design doc or incident summary is
    disproportionately valuable and unusually rare.

  ⚠ Working longer hours is not on this list. Sustained overwork
    produces worse code and burnout, and it is not what gets people
    promoted.

MAKE YOUR WORK VISIBLE — this is not self-promotion, it is information
  • keep a brag document: a running list of what you shipped, what
    broke and how you fixed it, and what you learned. Update it weekly.
  • at review time you will otherwise remember only the last month
  • your manager cannot advocate for work they never heard about

USE YOUR ONE-TO-ONES DELIBERATELY. They are your meeting, not a status
  report. Bring: what you are blocked on, what you want to work on
  next, and how you are tracking against expectations. Ask for feedback
  explicitly and specifically — "what is one thing I could do better in
  code review?" gets a real answer where "any feedback?" does not.

KEEP LEARNING, WITHOUT CHASING EVERYTHING
  Depth in your stack plus breadth in fundamentals ages far better than
  a list of frameworks. Read code from projects you admire. Write about
  what you learn — it forces clarity and compounds.

WHEN TO MOVE ON
  You have stopped learning and asking has not changed it; the role has
  drifted from what you agreed; the team is unhealthy in ways that do
  not improve; or your compensation has fallen well behind the market
  and a raise conversation went nowhere. Leaving well matters — the
  industry is small and references follow you.`,
      },
      {
        type: 'warning',
        title: 'Do not stay silent when you are stuck',
        content: 'The most common early-career mistake is struggling alone for days to avoid looking incapable. It has the opposite effect: your team loses days of progress and cannot help you learn. Timebox to about 45 minutes, then ask with what you have already tried — that reads as competent, not helpless.',
      },
      {
        type: 'tip',
        title: 'Start the brag document on day one',
        content: 'A weekly line about what you shipped, fixed, or learned takes two minutes and is invaluable at review time — when you will otherwise recall only the last few weeks. It is also the raw material for your next CV, and for a promotion case your manager can actually argue.',
      },
      {
        type: 'keypoints',
        items: [
          'Ship something tiny in week one to learn the whole path to production.',
          'Fixing the onboarding documentation is an ideal first contribution.',
          'Timebox being stuck to about 45 minutes, then ask showing what you tried.',
          'Read more code than you write, and review other people\'s pull requests early.',
          'Promotions reward reliability, ownership, multiplying others, judgement, and communication — not hours.',
          'Keep a brag document; your manager cannot advocate for invisible work.',
          'Use one-to-ones for blockers, direction, and specific feedback requests.',
        ],
      },
    ],
    exercises: [
      {
        id: 'job-10-ex1',
        title: 'Decide When to Ask for Help',
        description: 'Implement the timeboxing rule. shouldAskForHelp(state) takes { minutesStuck, madeProgressRecently, blocksOthers, hasTriedDocumenting } and returns "ask now" if blocksOthers is true and minutesStuck >= 15; "ask now" if minutesStuck >= 45 and not madeProgressRecently; "write up what you tried first" if minutesStuck >= 45 and not hasTriedDocumenting; otherwise "keep going".',
        type: 'coding',
        starterCode: `function shouldAskForHelp(state) {
  // blocking others is urgent; otherwise 45 minutes without progress
}`,
        solution: `function shouldAskForHelp(state) {
  if (state.blocksOthers && state.minutesStuck >= 15) return 'ask now';
  if (state.minutesStuck >= 45 && !state.madeProgressRecently) return 'ask now';
  if (state.minutesStuck >= 45 && !state.hasTriedDocumenting) {
    return 'write up what you tried first';
  }
  return 'keep going';
}`,
        testCases: [
          {
            input: [{ minutesStuck: 20, madeProgressRecently: true, blocksOthers: true, hasTriedDocumenting: false }],
            expected: 'ask now',
            label: 'Blocking someone else changes the calculus',
          },
          {
            input: [{ minutesStuck: 60, madeProgressRecently: false, blocksOthers: false, hasTriedDocumenting: true }],
            expected: 'ask now',
            label: 'An hour with no progress',
          },
          {
            input: [{ minutesStuck: 50, madeProgressRecently: true, blocksOthers: false, hasTriedDocumenting: false }],
            expected: 'write up what you tried first',
            label: 'Still progressing — but prepare the ask',
          },
          {
            input: [{ minutesStuck: 10, madeProgressRecently: true, blocksOthers: false, hasTriedDocumenting: false }],
            expected: 'keep going',
            label: 'Productive struggle is where learning happens',
          },
        ],
        hints: [
          'Blocking others is the highest-priority condition.',
          'Return on the first match.',
          'Writing up what you tried is what makes the eventual ask cheap to answer.',
        ],
      },
      {
        id: 'job-10-ex2',
        title: 'Assemble a Promotion Case',
        description: 'Turn a brag document into evidence. promotionCase(entries, requiredCategories) takes { description, category, impact } and returns { covered, gaps, strongest } — the required categories that have at least one entry (in requiredCategories order), those with none (same order), and the description of the entry with the highest impact number across all entries (ties broken by input order, null if there are no entries).',
        type: 'coding',
        starterCode: `function promotionCase(entries, requiredCategories) {
  // which required categories have evidence, which do not, and the
  // single highest-impact item
}`,
        solution: `function promotionCase(entries, requiredCategories) {
  const present = new Set(entries.map(e => e.category));
  const covered = requiredCategories.filter(c => present.has(c));
  const gaps = requiredCategories.filter(c => !present.has(c));

  let strongest = null;
  let best = -Infinity;
  for (const e of entries) {
    if (e.impact > best) {
      best = e.impact;
      strongest = e.description;
    }
  }
  return { covered, gaps, strongest };
}`,
        testCases: [
          {
            input: [[
              { description: 'Cut deploy time 40%', category: 'ownership', impact: 8 },
              { description: 'Mentored two interns', category: 'multiplying', impact: 6 },
            ], ['ownership', 'multiplying', 'judgement']],
            expected: {
              covered: ['ownership', 'multiplying'],
              gaps: ['judgement'],
              strongest: 'Cut deploy time 40%',
            },
            label: 'One category still needs evidence',
          },
          {
            input: [[], ['ownership']],
            expected: { covered: [], gaps: ['ownership'], strongest: null },
            label: 'Nothing recorded — start the brag document',
          },
          {
            input: [[{ description: 'Shipped auth', category: 'ownership', impact: 5 }], ['ownership']],
            expected: { covered: ['ownership'], gaps: [], strongest: 'Shipped auth' },
            label: 'Fully covered',
          },
        ],
        hints: [
          'A Set of present categories makes both filters simple.',
          'Preserve requiredCategories order in both outputs.',
          'Strict > keeps the earliest entry on an impact tie.',
        ],
      },
    ],
    quiz: [
      {
        question: 'You have been stuck on a problem for three hours and have not asked anyone. Why is that a mistake?',
        options: [
          'It is not — independence is valued',
          'Your team loses hours of progress and cannot help you learn; timeboxing to about 45 minutes and then asking with what you tried reads as competent, not helpless',
          'It only matters if it is urgent',
          'You should ask immediately with any question',
        ],
        correct: 1,
        explanation: 'The instinct to avoid looking incapable produces exactly that impression. Some productive struggle is valuable, which is why the timebox exists — but a well-framed question showing your attempts is one of the clearest positive early signals.',
      },
      {
        question: 'What is the best first pull request at a new job?',
        options: [
          'A large refactor showing your skills',
          'Something small and low-risk — fixing the onboarding docs you just found to be wrong, or a typo — so you learn the whole path to production while the stakes are nothing',
          'A new feature you proposed',
          'Rewriting the test suite',
        ],
        correct: 1,
        explanation: 'The goal in week one is learning the pipeline — branch, review, CI, deploy — not demonstrating range. Fixing onboarding documentation is ideal: you have just experienced the gaps, it helps the next hire, and it signals that you notice things.',
      },
        {
        type: 'fill_blank',
        question: 'Keep a [BLANK] document — a running weekly record of what you shipped and learned — because at review time you will otherwise remember only the last month. Promotions reward reliability, ownership, and [BLANK] others, not hours worked.',
        blanks: ['brag', 'multiplying'],
        explanation: 'Managers advocate using evidence, and they cannot cite work they never heard about. Multiplying others — prompt reviews, documentation, tooling, answering questions — is the clearest signal of scope beyond your own tasks, which is what distinguishes the next level.',
      },
      {
        question: 'How should you use a one-to-one with your manager?',
        options: [
          'As a status update on your tickets',
          'For blockers, what you want to work on next, and specific feedback requests — it is your meeting, and status belongs in the tracker',
          'To raise complaints about colleagues',
          'Cancel it when you have nothing to report',
        ],
        correct: 1,
        explanation: 'Status is visible in the tracker and wastes the one recurring slot you have. Asking something specific — "what is one thing I could do better in code review?" — produces a real answer, whereas "any feedback?" almost always produces "you are doing fine".',
      },
    ],
  },
];
