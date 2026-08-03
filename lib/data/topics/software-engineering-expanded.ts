import type { Lesson } from '../../types';

/**
 * Additional Software Engineering lessons, spread into softwareEngineeringTopic.
 * Existing lessons cover SOLID, Design Patterns, and Testing — these cover the
 * day-to-day craft that actually fills a working engineer's week.
 */
export const softwareEngineeringExtraLessons: Lesson[] = [
  // ── 1. GIT ─────────────────────────────────────────────────────────────────
  {
    id: 'se-git-workflows',
    title: 'Git In Practice — Branching, Rebasing & Recovery',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Every team uses git, and almost everyone learns just enough to get by: add, commit, push, panic. The engineers people rely on are the ones who understand what a commit actually is, can rewrite messy history into something reviewable, and can recover work that looks lost. That last skill will make you the person others come to.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The mental model — three trees and a DAG',
        content: `Git tracks THREE areas:

  Working Directory  ->  Staging Area (index)  ->  Repository (.git)
       your edits           git add                  git commit

A COMMIT is a snapshot plus a pointer to its parent(s). Commits form a
directed acyclic graph — history is a graph, not a line.

  A --- B --- C          <- main
         \\
          D --- E        <- feature   (D's parent is B)

A BRANCH is just a movable label pointing at one commit. Creating a branch
writes a 41-byte file. That is why branching in git is instant.

HEAD is a pointer to "where you are now" — usually to a branch label.

  git log --oneline --graph --all     # SEE the graph. Do this often.
  git cat-file -p HEAD                # a commit is really just this text`,
      },
      {
        type: 'code',
        language: 'bash',
        title: 'Merge vs rebase — the decision that confuses everyone',
        content: `# Starting point: main moved forward while you worked on feature
#   A --- B --- C           main
#          \\
#           D --- E         feature

# MERGE — preserves exactly what happened, adds a merge commit
git checkout feature && git merge main
#   A --- B --- C           main
#          \\        \\
#           D --- E -- M    feature
#  + True history, never rewrites shared commits
#  - Graph gets noisy on a busy repo

# REBASE — replays your commits on top of main, as if you started later
git checkout feature && git rebase main
#   A --- B --- C           main
#                \\
#                 D' --- E' feature      (NEW commits — different hashes!)
#  + Linear, readable history; clean PRs
#  - Rewrites history: D' is not D

# ⚠ THE GOLDEN RULE
# Never rebase commits that other people have already pulled.
# Rebasing rewrites hashes; their history and yours diverge, and the next
# merge produces duplicate commits and conflicts for everyone.
# Rule of thumb: rebase your OWN unpushed work. Merge everything shared.

# Keeping a feature branch current without a merge commit:
git pull --rebase origin main

# Interactive rebase — clean up before review (your own branch only)
git rebase -i main
#   pick   a1b2c3  Add user model
#   squash d4e5f6  fix typo            <- fold into the commit above
#   reword 7g8h9i  Add validation      <- edit the message
#   drop   j1k2l3  debug logging       <- remove entirely
# Turn 14 messy WIP commits into 3 reviewable ones.`,
      },
      {
        type: 'code',
        language: 'bash',
        title: 'Recovery — git almost never truly loses work',
        content: `# THE REFLOG: every position HEAD has held, for ~90 days.
# This is the undo button for nearly everything.
git reflog
#   a1b2c3 HEAD@{0}: reset: moving to HEAD~3
#   d4e5f6 HEAD@{1}: commit: The work I just "deleted"
git reset --hard HEAD@{1}       # back to before the mistake

# "I committed to main instead of a branch"
git branch feature              # label the current commit
git reset --hard origin/main    # rewind main
git checkout feature            # your work is safe on feature

# "I need to undo a commit that is already pushed"
git revert <sha>                # NEW commit that inverts it — safe on shared branches
# Do NOT reset --hard a pushed branch; it rewrites history others have.

# "I committed a secret"
# revert is NOT enough — the blob stays in history. Rotate the credential
# immediately, then scrub with git-filter-repo. Assume it is compromised.

# "I want one commit from another branch"
git cherry-pick <sha>

# "I need to stop and switch branches right now"
git stash push -m "half-done parser"
git stash list && git stash pop

# "Which commit introduced this bug?"  Binary search through history:
git bisect start && git bisect bad && git bisect good v1.0
# git checks out midpoints; you mark each good/bad until it names the commit.

# "Who changed this line and why?"
git log -S "functionName" --oneline    # commits that added/removed that string
git blame -L 40,60 file.ts             # line-by-line authorship`,
      },
      {
        type: 'warning',
        title: 'force-push safely or not at all',
        content: 'Plain `git push --force` overwrites whatever is on the remote, including a teammate\'s commits pushed while you rebased. Always use `git push --force-with-lease`: it refuses if the remote moved since you last fetched. On shared branches, do not force-push at all.',
      },
      {
        type: 'tip',
        title: 'Write commit messages for the person debugging in a year',
        content: 'Subject line in the imperative under ~50 chars ("Fix race in session refresh"), blank line, then WHY — the what is already in the diff. "Fixed stuff" costs a future engineer, often you, an hour of archaeology.',
      },
      {
        type: 'keypoints',
        items: [
          'A commit is a snapshot + parent pointer; a branch is a movable label; history is a DAG.',
          'Merge preserves history and is safe on shared branches; rebase creates new commits and gives linear history.',
          'Golden rule: rebase your own unpushed work, merge anything others have pulled.',
          'git reflog is the undo button — it remembers every HEAD position for ~90 days.',
          'revert to undo a pushed commit; reset --hard only on local history.',
          'Use --force-with-lease, never bare --force.',
          'bisect finds the commit that introduced a bug by binary search.',
        ],
      },
    ],
    exercises: [
      {
        id: 'se-git-ex1',
        title: 'Find the Merge Base',
        description: 'Implement what git does before a merge: find the common ancestor of two branches. Given parents, a map of commit -> its parent (or null for the root), write mergeBase(parents, a, b) returning the first commit reachable from BOTH a and b. Walk a\'s ancestry to build a set, then walk b\'s ancestry until you hit one of them. Return null if there is no common ancestor.',
        type: 'coding',
        starterCode: `function mergeBase(parents, a, b) {
  // 1. Walk from a to the root, collecting every ancestor (including a)
  // 2. Walk from b upward, returning the first commit in that set
}`,
        solution: `function mergeBase(parents, a, b) {
  const ancestorsOfA = new Set();
  let cur = a;
  while (cur) {
    ancestorsOfA.add(cur);
    cur = parents[cur] ?? null;
  }
  cur = b;
  while (cur) {
    if (ancestorsOfA.has(cur)) return cur;
    cur = parents[cur] ?? null;
  }
  return null;
}`,
        testCases: [
          {
            input: [{ A: null, B: 'A', C: 'B', D: 'B', E: 'D' }, 'C', 'E'],
            expected: 'B',
            label: 'Branches diverge at B',
          },
          {
            input: [{ A: null, B: 'A', C: 'B' }, 'C', 'A'],
            expected: 'A',
            label: 'One is an ancestor of the other',
          },
          {
            input: [{ A: null, X: null }, 'A', 'X'],
            expected: null,
            label: 'Unrelated histories',
          },
        ],
        hints: [
          'Include the starting commit itself in the ancestor set.',
          'parents[commit] is null at the root — that ends the walk.',
          'The FIRST match while walking b upward is the merge base.',
        ],
      },
      {
        id: 'se-git-ex2',
        title: 'Simulate Interactive Rebase',
        description: 'Implement `git rebase -i`. applyRebase(commits, actions) takes commits (array of { sha, message }, oldest first) and actions (same length, one of "pick", "drop", "squash", "reword:NEW MESSAGE"). Return the resulting commits. pick keeps it; drop removes it; squash merges this commit INTO the previous kept commit, joining messages with "; "; reword keeps the commit with the new message. A squash with no previous kept commit becomes a pick.',
        type: 'coding',
        starterCode: `function applyRebase(commits, actions) {
  // Walk commits oldest -> newest, applying each action.
  // squash folds into the LAST commit already in the output.
}`,
        solution: `function applyRebase(commits, actions) {
  const out = [];
  commits.forEach((c, i) => {
    const action = actions[i];
    if (action === 'drop') return;
    if (action === 'squash') {
      if (out.length === 0) {
        out.push({ sha: c.sha, message: c.message });
      } else {
        const prev = out[out.length - 1];
        prev.message = \`\${prev.message}; \${c.message}\`;
      }
      return;
    }
    if (action.startsWith('reword:')) {
      out.push({ sha: c.sha, message: action.slice(7) });
      return;
    }
    out.push({ sha: c.sha, message: c.message });
  });
  return out;
}`,
        testCases: [
          {
            input: [
              [{ sha: 'a1', message: 'Add model' }, { sha: 'b2', message: 'fix typo' }],
              ['pick', 'squash'],
            ],
            expected: [{ sha: 'a1', message: 'Add model; fix typo' }],
            label: 'Squash folds into the previous commit',
          },
          {
            input: [
              [{ sha: 'a1', message: 'Add model' }, { sha: 'b2', message: 'debug log' }],
              ['pick', 'drop'],
            ],
            expected: [{ sha: 'a1', message: 'Add model' }],
            label: 'Drop removes a commit',
          },
          {
            input: [
              [{ sha: 'a1', message: 'wip' }],
              ['reword:Add user validation'],
            ],
            expected: [{ sha: 'a1', message: 'Add user validation' }],
            label: 'Reword replaces the message',
          },
          {
            input: [
              [{ sha: 'a1', message: 'first' }],
              ['squash'],
            ],
            expected: [{ sha: 'a1', message: 'first' }],
            label: 'Squash with nothing above behaves as pick',
          },
        ],
        hints: [
          'Build an output array as you walk; squash mutates its last element.',
          '"reword:" is a prefix — slice(7) gives the new message.',
          'Handle the empty-output squash case so nothing is lost.',
        ],
      },
    ],
    quiz: [
      {
        question: 'You rebased a branch that a teammate had already pulled. What goes wrong?',
        options: [
          'Nothing — rebase is always safe',
          'Rebase rewrites commits into new hashes, so their history and yours diverge, producing duplicate commits and conflicts when they next pull',
          'Their local branch is deleted',
          'The remote rejects all future pushes',
        ],
        correct: 1,
        explanation: 'Rebase does not move commits — it creates new ones with new hashes. Your teammate still has the originals, so git sees two unrelated sets of commits containing the same changes. The golden rule: rebase only your own unpushed work.',
      },
      {
        question: 'You ran `git reset --hard HEAD~3` and lost three commits. How do you get them back?',
        options: [
          'They are permanently gone',
          'git reflog to find the previous HEAD position, then reset --hard to it',
          'git revert HEAD',
          'Re-clone the repository',
        ],
        correct: 1,
        explanation: 'reset moves a branch label; it does not delete commits. The reflog records every position HEAD has held for around 90 days, so `git reflog` then `git reset --hard HEAD@{1}` restores them. Orphaned commits are only removed by garbage collection much later.',
      },
      {
        type: 'fill_blank',
        question: 'To undo a commit that is already pushed to a shared branch, use git [BLANK], which creates a new inverting commit. To find which commit introduced a bug, use git [BLANK] to binary-search history.',
        blanks: ['revert', 'bisect'],
        explanation: 'revert is safe on shared branches because it adds history rather than rewriting it. bisect checks out midpoints between a known-good and known-bad commit, halving the search space each step — it finds the culprit among 1000 commits in about 10 checks.',
      },
      {
        type: 'debug',
        question: 'A developer wants to update their feature branch with the latest main, then force-push. What is risky here?',
        code: `git checkout feature
git rebase main
git push --force origin feature`,
        options: [
          'rebase should be merge — rebase never works with remotes',
          '`--force` overwrites the remote unconditionally, discarding any commits a teammate pushed to that branch while you rebased; use --force-with-lease',
          'You must run git fetch before rebase or it fails',
          'push --force is fine here; the risk is the rebase itself',
        ],
        correct: 1,
        explanation: 'Rebasing your own feature branch is fine. The danger is bare `--force`, which overwrites whatever is on the remote. `--force-with-lease` refuses the push if the remote has moved since your last fetch, so you cannot silently destroy someone else\'s work.',
      },
    ],
  },

  // ── 2. CODE REVIEW ─────────────────────────────────────────────────────────
  {
    id: 'se-code-review',
    title: 'Code Review — Giving and Receiving',
    duration: '40 min',
    sections: [
      {
        type: 'text',
        content: 'Code review is the main way engineers influence a codebase beyond what they personally write, and it is a large part of what senior engineers actually do. It is also where a surprising amount of career reputation is built or lost: reviews are permanent, public, and read by people who were not in the conversation.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'What to look for, in priority order',
        content: `1. CORRECTNESS — does it do what it claims?
     Edge cases: empty input, null, zero, negative, huge, duplicate,
     concurrent. Off-by-one. Error paths that are never exercised.

2. SECURITY — untrusted input reaching somewhere dangerous
     SQL built by string concatenation, unescaped HTML, missing authz
     check ("can this user act on THIS record?"), secrets in code,
     tokens or PII in logs.

3. DESIGN — will this shape be painful in six months?
     Is the abstraction load-bearing or speculative? Does it duplicate
     something that exists? Is the module boundary in a sane place?
     This is the highest-value thing a reviewer contributes, because it
     is the hardest to change later.

4. TESTS — do they actually test the behaviour?
     A test that would still pass if the function returned a constant
     is not a test. Is the FAILURE case covered, not just the happy path?

5. READABILITY — will a stranger understand this at 2am?
     Names that say what the thing is. Comments that explain WHY,
     not WHAT. Nesting depth. Function length.

6. STYLE — indentation, quotes, import order
     Should be handled by a formatter and linter, never by a human.
     If you are commenting on style, fix the tooling instead.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'How to phrase comments',
        content: `LABEL THE SEVERITY so the author knows what blocks the merge:

  blocking: This runs the query inside the loop — N+1 on a page that
            loads 200 rows. Can we fetch the ids in one query above?

  suggestion: Extracting this into formatCurrency() would let the
              checkout page reuse it. Fine to leave for a follow-up.

  nit: Typo — "recieve" should be "receive".

  question: Is the retry intentional here? If the request is not
            idempotent, retrying could double-charge.

  praise: This error message is genuinely excellent — it says exactly
          what to do next.

ASK, DON'T DECREE. "What happens if items is empty?" invites thinking.
"This is wrong, add a guard" invites defensiveness — and is embarrassing
when it turns out a caller already guarantees non-empty.

CRITIQUE THE CODE, NOT THE PERSON.
  ✗ "You clearly did not think about concurrency."
  ✓ "Two requests could both pass this check before either writes.
     Would a unique constraint be simpler than locking here?"

EXPLAIN THE WHY. A reviewer who says "use a Map here" teaches nothing.
"A Map gives O(1) lookup — this .find() inside the loop makes it O(n²),
which matters because this list can hit 10k items" teaches the reasoning.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Making your own PRs easy to approve',
        content: `SIZE IS EVERYTHING.
  Review quality collapses past roughly 400 lines. A 1000-line PR gets
  "LGTM" — which means it was not reviewed. Ship a stack of small PRs.

WRITE THE DESCRIPTION FOR SOMEONE WITH NO CONTEXT:
  ## What
  Adds rate limiting to the login endpoint.
  ## Why
  We saw 40k credential-stuffing attempts last week (INC-2841).
  ## How
  Sliding-window counter in Redis, 5 attempts / 15 min per IP+username.
  ## Testing
  Unit tests for the window logic; manually verified the 429 and the
  Retry-After header.
  ## Risk
  A shared corporate NAT could hit the IP limit — keyed on IP+username
  to reduce that. Behind the LOGIN_RATELIMIT flag, default off.

SELF-REVIEW FIRST. Read your own diff before requesting review. You will
catch the debug logging, the commented-out block, and the stray TODO —
and reviewers will spend their attention on things that matter.

RESPOND TO EVERY COMMENT. "Done", "Fixed in a1b2c3", or a reason you
disagree. Silently resolving threads reads as dismissive.

DISAGREEING IS FINE. "I considered that, but X — what do you think?"
If it stalls twice, move to a call. Two rounds of text is the limit
before it becomes a slow argument everyone can read.`,
      },
      {
        type: 'tip',
        title: 'Reviewing is how you learn a codebase fastest',
        content: 'Volunteering to review is the quickest way into an unfamiliar system — you see many areas without owning them, and you get to ask "why is this done this way?" without it looking like ignorance. New hires who review actively ramp up dramatically faster.',
      },
      {
        type: 'warning',
        title: 'Never approve what you do not understand',
        content: '"LGTM" on code you skimmed transfers responsibility to you without giving you knowledge. Either ask until you understand it, or say plainly: "I reviewed the API surface but I am not familiar with the crypto here — someone else should look at that part."',
      },
      {
        type: 'keypoints',
        items: [
          'Priority: correctness > security > design > tests > readability > style.',
          'Style belongs to a formatter and linter, never to a human reviewer.',
          'Label severity — blocking / suggestion / nit / question — so the author knows what must change.',
          'Ask questions instead of issuing commands; critique the code, not the person.',
          'Review quality collapses past ~400 lines; ship small PRs.',
          'Write the PR description for someone with zero context: what, why, how, testing, risk.',
          'Never approve code you do not understand — say what you did and did not review.',
        ],
      },
    ],
    exercises: [
      {
        id: 'se-review-ex1',
        title: 'Triage Review Comments',
        description: 'Classify review comments by severity so authors know what blocks a merge. classify(comments) takes strings and returns an array of { text, severity } where severity is "blocking" if the text mentions any of: sql injection, race, crash, security, data loss (case-insensitive); "nit" if it mentions typo, whitespace, or naming; otherwise "suggestion". Check blocking first, then nit.',
        type: 'coding',
        starterCode: `function classify(comments) {
  const BLOCKING = ['sql injection', 'race', 'crash', 'security', 'data loss'];
  const NIT = ['typo', 'whitespace', 'naming'];
  // blocking wins over nit; anything else is a suggestion
}`,
        solution: `function classify(comments) {
  const BLOCKING = ['sql injection', 'race', 'crash', 'security', 'data loss'];
  const NIT = ['typo', 'whitespace', 'naming'];
  return comments.map(text => {
    const lower = text.toLowerCase();
    if (BLOCKING.some(k => lower.includes(k))) return { text, severity: 'blocking' };
    if (NIT.some(k => lower.includes(k))) return { text, severity: 'nit' };
    return { text, severity: 'suggestion' };
  });
}`,
        testCases: [
          {
            input: [['This is open to SQL injection', 'Small typo here', 'Could extract a helper']],
            expected: [
              { text: 'This is open to SQL injection', severity: 'blocking' },
              { text: 'Small typo here', severity: 'nit' },
              { text: 'Could extract a helper', severity: 'suggestion' },
            ],
            label: 'One of each',
          },
          {
            input: [['Typo could cause a crash']],
            expected: [{ text: 'Typo could cause a crash', severity: 'blocking' }],
            label: 'Blocking wins over nit',
          },
          { input: [[]], expected: [], label: 'No comments' },
        ],
        hints: [
          'Lowercase the text once, then test the keyword lists.',
          'Order matters: check BLOCKING before NIT.',
          '.some() tells you whether any keyword appears.',
        ],
      },
      {
        id: 'se-review-ex2',
        title: 'Flag Oversized Pull Requests',
        description: 'Review quality collapses on large diffs. reviewablePRs(prs) takes { id, added, removed, files } and returns { ok, tooLarge } — arrays of ids. A PR is too large if added + removed > 400 OR files > 20. Preserve input order. Generated files should not count against the author: if a PR has a generated: true flag, halve its added + removed before checking (rounding down).',
        type: 'coding',
        starterCode: `function reviewablePRs(prs) {
  // too large if (added + removed) > 400 or files > 20
  // generated: true -> halve the line count first (Math.floor)
  return { ok: [], tooLarge: [] };
}`,
        solution: `function reviewablePRs(prs) {
  const ok = [];
  const tooLarge = [];
  for (const pr of prs) {
    let lines = pr.added + pr.removed;
    if (pr.generated) lines = Math.floor(lines / 2);
    if (lines > 400 || pr.files > 20) tooLarge.push(pr.id);
    else ok.push(pr.id);
  }
  return { ok, tooLarge };
}`,
        testCases: [
          {
            input: [[
              { id: 'a', added: 100, removed: 50, files: 5 },
              { id: 'b', added: 500, removed: 100, files: 8 },
            ]],
            expected: { ok: ['a'], tooLarge: ['b'] },
            label: 'Line count threshold',
          },
          {
            input: [[{ id: 'c', added: 10, removed: 5, files: 40 }]],
            expected: { ok: [], tooLarge: ['c'] },
            label: 'File count alone can fail it',
          },
          {
            input: [[{ id: 'd', added: 600, removed: 200, files: 3, generated: true }]],
            expected: { ok: ['d'], tooLarge: [] },
            label: 'Generated files are discounted',
          },
          { input: [[]], expected: { ok: [], tooLarge: [] }, label: 'No PRs' },
        ],
        hints: [
          'Compute the line total first, then apply the generated discount.',
          'Either condition alone makes it too large — use OR.',
          'Math.floor after halving.',
        ],
      },
    ],
    quiz: [
      {
        question: 'A reviewer leaves 12 comments about indentation and quote style. What is the real problem?',
        options: [
          'The author is careless and should be more careful',
          'Style should be enforced by a formatter and linter in CI, not by human reviewers — that attention should go to correctness and design',
          'The reviewer is being appropriately thorough',
          'The PR is too small',
        ],
        correct: 1,
        explanation: 'Human attention is the scarcest resource in review. Anything a machine can check should be checked by a machine — add Prettier and ESLint to CI so reviewers spend their limited focus on correctness, security, and design, which no tool can evaluate.',
      },
      {
        question: 'Which comment is most useful to the author?',
        options: [
          '"This is wrong."',
          '"Use a Map."',
          '"This .find() inside the loop makes it O(n²); a Map keyed on id would make the lookup O(1). This list can reach 10k items in production."',
          '"Did you even test this?"',
        ],
        correct: 2,
        explanation: 'It identifies the specific problem, proposes a concrete fix, and — most importantly — explains why it matters with real context. The author learns something transferable instead of just applying a change they do not understand.',
      },
      {
        type: 'fill_blank',
        question: 'Review quality collapses beyond roughly [BLANK] lines of diff. Label comments by [BLANK] — blocking, suggestion, nit — so the author knows what must change before merging.',
        blanks: ['400', 'severity'],
        explanation: 'Studies of review effectiveness consistently find defect detection drops sharply past a few hundred lines; huge PRs get rubber-stamped. Severity labels prevent the common failure where an author treats a nit as blocking, or ignores a genuine blocker among stylistic notes.',
      },
    ],
  },

  // ── 3. CLEAN CODE & REFACTORING ────────────────────────────────────────────
  {
    id: 'se-refactoring',
    title: 'Clean Code & Refactoring',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Refactoring means changing the structure of code without changing its behaviour. The discipline is what makes it safe: small steps, tests green after every one. Code is read far more often than it is written, so the goal is not cleverness — it is code the next person understands immediately, where "the next person" is usually you in six months with no memory of writing it.',
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Naming — the highest-leverage change you can make',
        content: `// ✗ Names that force you to read the implementation
function proc(d, f) {
  const r = [];
  for (const x of d) if (f(x)) r.push(x);
  return r;
}
const t = u.filter(x => x.a > 18 && x.s === 1);

// ✓ Names that mean you never have to
function selectMatching(items, predicate) {
  return items.filter(predicate);
}
const ACTIVE = 1;
const MIN_AGE = 18;
const eligibleUsers = users.filter(u => u.age > MIN_AGE && u.status === ACTIVE);

// RULES THAT ACTUALLY HELP:
//  • Length should scale with scope. \`i\` in a 3-line loop is fine;
//    a module-level \`d\` is not.
//  • Booleans read as assertions: isActive, hasPermission, canRetry.
//  • Functions are verbs; variables are nouns.
//  • No abbreviations except universal ones (id, url, http).
//  • Encode the unit: timeoutMs, priceCents, fileSizeBytes.
//    \`timeout = 30\` has caused real outages. \`timeoutMs = 30000\` has not.
//  • Delete "Manager", "Helper", "Util", "Data", "Info" from class names —
//    they carry zero information. What does it actually DO?`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'The refactorings you will use constantly',
        content: `// 1. GUARD CLAUSES — kill the arrow of nested ifs
// ✗
function process(order) {
  if (order) {
    if (order.items.length > 0) {
      if (order.isPaid) {
        return ship(order);
      } else { throw new Error('Not paid'); }
    } else { throw new Error('Empty'); }
  } else { throw new Error('No order'); }
}
// ✓ handle the exceptional cases first, then the happy path unindented
function process(order) {
  if (!order) throw new Error('No order');
  if (order.items.length === 0) throw new Error('Empty');
  if (!order.isPaid) throw new Error('Not paid');
  return ship(order);
}

// 2. EXTRACT FUNCTION — name a block instead of commenting it
// ✗  // calculate discount
//    let d = 0; if (u.years > 5) d = 0.2; else if (u.years > 2) d = 0.1;
// ✓
function loyaltyDiscount(yearsActive) {
  if (yearsActive > 5) return 0.2;
  if (yearsActive > 2) return 0.1;
  return 0;
}
// If you need a comment to explain a block, that block wants to be a
// function whose NAME is the comment.

// 3. REPLACE MAGIC NUMBERS
if (user.role === 3) { }              // ✗ what is 3?
const ROLE_ADMIN = 3;
if (user.role === ROLE_ADMIN) { }     // ✓

// 4. REPLACE A FLAG PARAMETER WITH TWO FUNCTIONS
render(data, true);                   // ✗ true meaning what?
renderCompact(data);                  // ✓
renderExpanded(data);

// 5. INTRODUCE A PARAMETER OBJECT
createUser(name, email, age, city, country, isAdmin, sendEmail);  // ✗
createUser({ name, email, age, city, country, isAdmin, sendEmail }); // ✓
// Named at the call site, order-independent, extensible.

// 6. REPLACE CONDITIONAL WITH LOOKUP
if (t === 'a') return 1;
else if (t === 'b') return 2;         // ✗ grows forever
const WEIGHTS = { a: 1, b: 2, c: 3 };
return WEIGHTS[t] ?? 0;               // ✓`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Code smells and what they are telling you',
        content: `LONG FUNCTION        doing several things -> extract functions
LONG PARAMETER LIST  passing a concept -> parameter object
DUPLICATED CODE      3rd occurrence -> extract (twice can be coincidence)
LARGE CLASS          too many responsibilities -> split (SRP)
FEATURE ENVY         method uses another object's data more than its own
                     -> move the method to that object
PRIMITIVE OBSESSION  string email everywhere -> an Email type that validates
SHOTGUN SURGERY      one change touches 10 files -> logic is scattered
DIVERGENT CHANGE     one file changes for many unrelated reasons -> split
DEAD CODE            delete it. git remembers. Commented-out code is worse
                     than deleted code because it rots silently.

⚠ THE RULE OF THREE
  Do NOT abstract on the second occurrence. Two similar things often
  diverge, and a premature abstraction that fits neither is far more
  expensive than the duplication. Wait for the third — by then you can
  see the real shape.

⚠ WHEN NOT TO REFACTOR
  • Without tests. You are not refactoring, you are rewriting and hoping.
  • Mixed into a feature PR. Reviewers cannot tell behaviour changes from
    structural ones. Separate commits, ideally separate PRs.
  • Code nobody touches and nothing depends on. Ugly and stable beats
    clean and freshly broken.`,
      },
      {
        type: 'warning',
        title: 'Refactoring without tests is just rewriting',
        content: 'The entire safety of refactoring rests on being able to prove behaviour did not change. With no tests, add characterization tests first: write tests that capture what the code does NOW — bugs included — then refactor with those as your safety net.',
      },
      {
        type: 'tip',
        title: 'The boy scout rule',
        content: 'Leave each file a little better than you found it — rename one unclear variable, extract one function, delete one dead block. Small continuous improvement avoids the "big rewrite" that management never approves and that fails when it is.',
      },
      {
        type: 'keypoints',
        items: [
          'Refactoring changes structure, never behaviour — tests stay green after every small step.',
          'Naming is the highest-leverage improvement; encode units (timeoutMs, priceCents).',
          'Guard clauses flatten nesting; extract function replaces explanatory comments.',
          'Rule of three: duplicate twice, abstract on the third — premature abstraction costs more.',
          'Smells are signals: long function, feature envy, shotgun surgery, primitive obsession.',
          'Never refactor without tests, and never mix refactoring into a feature commit.',
        ],
      },
    ],
    exercises: [
      {
        id: 'se-refactor-ex1',
        title: 'Replace Nested Conditionals with Guard Clauses',
        description: 'Refactor without changing behaviour. Rewrite validateOrder(order) using guard clauses so the happy path is unindented. Return the first error string that applies, in this order: no order -> "No order"; empty items -> "Empty"; not paid -> "Not paid"; otherwise "OK". The tests only check behaviour, so make sure the results are identical to the nested version.',
        type: 'coding',
        starterCode: `function validateOrder(order) {
  // Rewrite this with guard clauses:
  //   if (order) { if (order.items.length) { if (order.isPaid) ... } }
}`,
        solution: `function validateOrder(order) {
  if (!order) return 'No order';
  if (order.items.length === 0) return 'Empty';
  if (!order.isPaid) return 'Not paid';
  return 'OK';
}`,
        testCases: [
          { input: [null], expected: 'No order', label: 'Missing order' },
          { input: [{ items: [], isPaid: true }], expected: 'Empty', label: 'No items' },
          { input: [{ items: ['x'], isPaid: false }], expected: 'Not paid', label: 'Unpaid' },
          { input: [{ items: ['x'], isPaid: true }], expected: 'OK', label: 'Valid order' },
        ],
        hints: [
          'Handle each failure case first and return immediately.',
          'Order matters — check for a missing order before touching order.items.',
          'The happy path ends up as the last, unindented line.',
        ],
      },
      {
        id: 'se-refactor-ex2',
        title: 'Replace Conditional Chain with a Lookup',
        description: 'A growing if/else chain maps a plan name to a monthly price. Replace it with a lookup object. planPrice(plan, seats) returns the per-seat price times seats: free = 0, basic = 10, pro = 25, enterprise = 60. Unknown plans return -1 (regardless of seats). Seats below 1 are treated as 1.',
        type: 'coding',
        starterCode: `function planPrice(plan, seats) {
  // Use a lookup object instead of if/else if/else if...
  // Unknown plan -> -1. seats < 1 counts as 1.
}`,
        solution: `function planPrice(plan, seats) {
  const PRICES = { free: 0, basic: 10, pro: 25, enterprise: 60 };
  if (!(plan in PRICES)) return -1;
  const count = seats < 1 ? 1 : seats;
  return PRICES[plan] * count;
}`,
        testCases: [
          { input: ['pro', 3], expected: 75, label: 'pro x3' },
          { input: ['free', 10], expected: 0, label: 'free is always 0' },
          { input: ['gold', 2], expected: -1, label: 'Unknown plan' },
          { input: ['basic', 0], expected: 10, label: 'Seats floored to 1' },
        ],
        hints: [
          'Define the lookup object once, inside the function.',
          'Use `plan in PRICES` — `PRICES[plan] ?? -1` would misfire on free (0 is falsy but valid).',
          'Clamp seats before multiplying.',
        ],
      },
    ],
    quiz: [
      {
        question: 'You notice the same 5 lines duplicated in two places. What does the rule of three say?',
        options: [
          'Extract it immediately — duplication is always wrong',
          'Wait for a third occurrence; two similar things often diverge, and an abstraction fitting neither costs more than the duplication',
          'Copy it a third time to be consistent',
          'Add a comment noting the duplication',
        ],
        correct: 1,
        explanation: 'With only two instances you cannot yet see which parts are genuinely common and which are incidental. A premature abstraction accumulates flags and special cases as the two diverge — usually worse than the original duplication. The third occurrence reveals the real shape.',
      },
      {
        question: 'What must be true before you start refactoring?',
        options: [
          'The code must be under 100 lines',
          'You must have tests proving current behaviour — otherwise you cannot show behaviour did not change',
          'A manager must approve it',
          'The original author must review it',
        ],
        correct: 1,
        explanation: 'Refactoring is defined as changing structure without changing behaviour, and tests are how you demonstrate that. With no tests, write characterization tests first — capture what the code does today, bugs included — then restructure with a safety net.',
      },
      {
        type: 'fill_blank',
        question: 'A [BLANK] clause handles the exceptional case early and returns, flattening nesting. When a variable holds a duration or amount, encode the [BLANK] in its name — timeoutMs, priceCents.',
        blanks: ['guard', 'unit'],
        explanation: 'Guard clauses invert nested conditionals so the happy path is the unindented final line. Encoding units prevents an entire class of real production bugs where seconds are passed to something expecting milliseconds.',
      },
      {
        type: 'debug',
        question: 'This refactor was meant to preserve behaviour but introduced a bug. Where?',
        code: `// BEFORE
function discount(user) {
  if (user.years > 5) return 0.2;
  else if (user.years > 2) return 0.1;
  else return 0;
}

// AFTER
function discount(user) {
  const TIERS = { 5: 0.2, 2: 0.1 };
  return TIERS[user.years] ?? 0;
}`,
        options: [
          'TIERS should use string keys',
          'The original used RANGES (greater-than), but the lookup requires an EXACT match — a user with 7 years now gets 0 instead of 0.2',
          '?? should be ||',
          'The function needs to be async',
        ],
        correct: 1,
        explanation: 'Lookup tables replace equality chains, not range comparisons. `user.years > 5` matches 6, 7, 100; `TIERS[7]` is undefined so it falls through to 0. For ranges, keep the ordered conditionals or use a sorted array of thresholds you scan.',
      },
    ],
  },

  // ── 4. ARCHITECTURE ────────────────────────────────────────────────────────
  {
    id: 'se-architecture',
    title: 'Software Architecture — Layers, Coupling & Boundaries',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Architecture is the set of decisions that are expensive to reverse: how the system is split, which parts may depend on which, and where the boundaries sit. Getting a function wrong costs an afternoon; getting a boundary wrong costs quarters. The recurring goal is high cohesion (related things together) and low coupling (few dependencies between them).',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Layered architecture and the dependency rule',
        content: `        ┌─────────────────────────────┐
        │  PRESENTATION               │  HTTP handlers, CLI, UI
        │  parse input, format output │
        ├─────────────────────────────┤
        │  APPLICATION / SERVICE      │  use cases, orchestration
        │  "place an order"           │  transactions, permissions
        ├─────────────────────────────┤
        │  DOMAIN                     │  entities + business rules
        │  "an order needs >=1 item"  │  NO framework, NO database
        ├─────────────────────────────┤
        │  INFRASTRUCTURE             │  DB, HTTP clients, queues, email
        └─────────────────────────────┘

THE DEPENDENCY RULE: dependencies point INWARD. Domain knows nothing
about the database, HTTP, or your framework. That is what lets you test
business rules with no database and swap Postgres for anything later.

DEPENDENCY INVERSION makes it work: the domain declares an INTERFACE,
infrastructure implements it.

  // domain layer — defines what it needs
  interface OrderRepository {
    save(order: Order): Promise<void>;
    findById(id: string): Promise<Order | null>;
  }

  // application layer — depends on the interface, not on Postgres
  class PlaceOrder {
    constructor(private orders: OrderRepository) {}
    async run(cmd) {
      const order = Order.create(cmd);   // domain rules enforced here
      await this.orders.save(order);
    }
  }

  // infrastructure — the detail, injected at startup
  class PostgresOrderRepository implements OrderRepository { ... }

Now PlaceOrder is unit-testable with an in-memory fake, no container needed.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Coupling, cohesion, and monolith vs microservices',
        content: `COUPLING — how much one module must know about another.
  loose:  calls a small stable interface
  tight:  reaches into internals, shares a database table, depends on
          another module's private field or on its deploy order

COHESION — how related the things inside one module are.
  high:  everything in payments/ concerns payments
  low:   utils.js containing date math, an HTTP client, and a CSV parser

Aim for HIGH cohesion, LOW coupling. Almost every architecture rule is a
restatement of that sentence.

MONOLITH                          MICROSERVICES
+ one deploy, easy local dev      + independent deploy and scaling
+ refactor across the whole app   + team autonomy, fault isolation
+ real transactions, real joins   + polyglot where it genuinely helps
- one bad deploy affects all      - network calls fail; everything is
- scale the whole thing at once     now a distributed systems problem
- boundaries erode without care   - no cross-service transactions
                                  - debugging spans many services
                                  - heavy operational overhead

START WITH A WELL-STRUCTURED MONOLITH. Draw real module boundaries inside
it. If a boundary later proves genuinely independent — different scaling
profile, different team, different release cadence — extract it. Teams
that start with microservices usually get distributed-systems problems
plus wrong boundaries, which is the worst of both.

CONWAY'S LAW: systems mirror the communication structure of the org that
builds them. Three teams will produce three components whether you planned
that or not. Design the team structure and the architecture together.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Recording decisions — the ADR',
        content: `Six months from now someone will ask "why on earth is it built this
way?". An Architecture Decision Record answers that in one page.

  # ADR-014: Use Postgres row-level locking for ticket reservation

  ## Status
  Accepted — 2026-03-12. Supersedes ADR-009.

  ## Context
  Two users can reserve the last ticket simultaneously. Load tests showed
  0.3% oversell at 500 concurrent requests.

  ## Decision
  SELECT ... FOR UPDATE on the inventory row inside the reservation
  transaction.

  ## Alternatives considered
  - Optimistic version column: rejected — conflicts are common here, so
    the retry storm was worse than the lock wait.
  - Redis distributed lock: rejected — adds a failure mode and a second
    source of truth for inventory.

  ## Consequences
  + Oversell is impossible.
  - Reservations on one event serialize; measured p99 +40ms at peak.
  - If we later shard by event, this still works (lock is per row).

The ALTERNATIVES section is the valuable part. Without it, the next
engineer re-proposes the thing you already rejected.`,
      },
      {
        type: 'tip',
        title: 'The question to ask about any boundary',
        content: '"If this requirement changes, how many places do I edit?" One is good design. Ten means the concept is smeared across the codebase (shotgun surgery) and the boundary is in the wrong place.',
      },
      {
        type: 'warning',
        title: 'A shared database is the tightest coupling there is',
        content: 'Two services writing the same tables cannot change their schema independently, cannot be deployed independently, and cannot be reasoned about separately — you have a distributed monolith with all the costs of microservices and none of the benefits. Each service owns its data and exposes it through an API.',
      },
      {
        type: 'keypoints',
        items: [
          'Architecture is the decisions that are expensive to reverse — boundaries and dependencies.',
          'Dependencies point inward: the domain must not know about the database, HTTP, or the framework.',
          'Dependency inversion — domain defines the interface, infrastructure implements it — is what makes that possible.',
          'Aim for high cohesion and low coupling; most architecture advice restates this.',
          'Start with a well-structured monolith; extract a service only when a boundary proves independent.',
          'A shared database between services is the tightest coupling possible.',
          'Record decisions in ADRs — especially the alternatives you rejected and why.',
        ],
      },
    ],
    exercises: [
      {
        id: 'se-arch-ex1',
        title: 'Enforce the Dependency Rule',
        description: 'Write a lint check for layered architecture. checkDependencies(imports, layerOrder) takes imports as [fromLayer, toLayer] pairs and layerOrder as an array from outermost to innermost (e.g. ["presentation","application","domain"]). Dependencies may only point inward (to a layer at the same index or later). Return an array of violation strings "presentation -> infrastructure" for each illegal import, in input order. An unknown layer name is a violation too.',
        type: 'coding',
        starterCode: `function checkDependencies(imports, layerOrder) {
  // Legal when indexOf(to) >= indexOf(from).
  // Unknown layer (indexOf === -1) is a violation.
}`,
        solution: `function checkDependencies(imports, layerOrder) {
  const violations = [];
  for (const [from, to] of imports) {
    const fi = layerOrder.indexOf(from);
    const ti = layerOrder.indexOf(to);
    if (fi === -1 || ti === -1 || ti < fi) {
      violations.push(\`\${from} -> \${to}\`);
    }
  }
  return violations;
}`,
        testCases: [
          {
            input: [[['presentation', 'application'], ['application', 'domain']], ['presentation', 'application', 'domain']],
            expected: [],
            label: 'All point inward',
          },
          {
            input: [[['domain', 'presentation']], ['presentation', 'application', 'domain']],
            expected: ['domain -> presentation'],
            label: 'Domain must not depend outward',
          },
          {
            input: [[['domain', 'infrastructure']], ['presentation', 'application', 'domain']],
            expected: ['domain -> infrastructure'],
            label: 'Unknown layer is a violation',
          },
          {
            input: [[['domain', 'domain']], ['presentation', 'domain']],
            expected: [],
            label: 'Same layer is allowed',
          },
        ],
        hints: [
          'indexOf gives you the depth of each layer.',
          'Inward means the target index is greater than or equal to the source index.',
          'Check for -1 before comparing, or unknown layers will look valid.',
        ],
      },
      {
        id: 'se-arch-ex2',
        title: 'Detect a Circular Dependency Between Modules',
        description: 'Circular dependencies between modules make code impossible to reason about or extract. findCycle(graph) takes a map of module -> array of modules it imports, and returns the modules involved in the FIRST cycle found as an array starting and ending with the same module (e.g. ["a","b","a"]), or null if the graph is acyclic. Explore modules in Object.keys order and each module\'s imports in array order.',
        type: 'coding',
        starterCode: `function findCycle(graph) {
  // DFS tracking the current path; when you reach a module already on
  // the path, slice the path from that module onward and close the loop.
}`,
        solution: `function findCycle(graph) {
  const visited = new Set();

  function dfs(node, path) {
    const idx = path.indexOf(node);
    if (idx !== -1) return [...path.slice(idx), node];
    if (visited.has(node)) return null;
    visited.add(node);
    for (const next of graph[node] ?? []) {
      const found = dfs(next, [...path, node]);
      if (found) return found;
    }
    return null;
  }

  for (const node of Object.keys(graph)) {
    const found = dfs(node, []);
    if (found) return found;
  }
  return null;
}`,
        testCases: [
          {
            input: [{ a: ['b'], b: ['a'] }],
            expected: ['a', 'b', 'a'],
            label: 'Two-module cycle',
          },
          {
            input: [{ a: ['b'], b: ['c'], c: [] }],
            expected: null,
            label: 'Acyclic chain',
          },
          {
            input: [{ a: ['b'], b: ['c'], c: ['a'] }],
            expected: ['a', 'b', 'c', 'a'],
            label: 'Three-module cycle',
          },
          { input: [{}], expected: null, label: 'Empty graph' },
        ],
        hints: [
          'Pass the current path down the recursion as an array.',
          'path.indexOf(node) !== -1 means you have looped back.',
          'Slice from that index so the result starts at the cycle entry point.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why must the domain layer not import the database layer?',
        options: [
          'Database imports are slow',
          'So business rules can be tested and understood without a database, and the persistence choice can change without touching them',
          'Because databases are not type-safe',
          'It is only a naming convention with no practical effect',
        ],
        correct: 1,
        explanation: 'Dependencies pointing inward keeps business rules free of infrastructure. The domain declares an interface such as OrderRepository; infrastructure implements it and is injected at startup. Domain logic then runs in unit tests with an in-memory fake, and swapping the database touches one adapter.',
      },
      {
        question: 'Two microservices read and write the same database tables. What have you actually built?',
        options: [
          'A well-designed microservice architecture',
          'A distributed monolith — the services cannot change schema, deploy, or be reasoned about independently, so you pay the costs of distribution with none of the benefits',
          'A sharded database',
          'An event-driven system',
        ],
        correct: 1,
        explanation: 'A shared database is the tightest possible coupling. A schema change requires a coordinated deploy of both services, which is exactly the constraint microservices exist to remove — while you still pay for network failures, distributed debugging, and lost transactions. Each service must own its data.',
      },
      {
        type: 'fill_blank',
        question: 'Good design maximises [BLANK] within a module and minimises [BLANK] between modules.',
        blanks: ['cohesion', 'coupling'],
        explanation: 'High cohesion means everything in the module belongs to one concern; low coupling means modules interact through small stable interfaces. Nearly every architecture principle — SRP, layering, dependency inversion — is a specific application of this pair.',
      },
      {
        question: 'What is the most valuable section of an Architecture Decision Record?',
        options: [
          'The status field',
          'The alternatives considered and why they were rejected',
          'The author name',
          'The date',
        ],
        correct: 1,
        explanation: 'The chosen decision is usually visible in the code. What the code cannot tell you is which options were evaluated and why they lost — without that, a future engineer confidently re-proposes an approach the team already tried and rejected for good reasons.',
      },
    ],
  },

  // ── 5. API DESIGN ──────────────────────────────────────────────────────────
  {
    id: 'se-api-design',
    title: 'API Design — Contracts, Versioning & Errors',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'An API is a promise you make to code you cannot change. Once someone depends on it, every detail — field names, error shapes, ordering — is effectively frozen. Designing one well means thinking about the second version before you ship the first, and this comes up constantly in interviews as "design an API for X".',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Resource modelling and the status codes that matter',
        content: `NOUNS, NOT VERBS. The HTTP method is the verb.

  ✗ POST /getUser?id=1        ✗ POST /createOrder
  ✓ GET  /users/1             ✓ POST /orders

  GET    /orders              list      (safe, idempotent, cacheable)
  POST   /orders              create    (NOT idempotent)
  GET    /orders/42           read one
  PUT    /orders/42           full replace   (idempotent)
  PATCH  /orders/42           partial update
  DELETE /orders/42           delete    (idempotent — deleting twice is fine)

  Nesting for relationships, at most one level deep:
  GET /users/1/orders            ✓
  GET /users/1/orders/2/items/3  ✗ too deep — use /items?orderId=2

STATUS CODES ENGINEERS ACTUALLY NEED:
  200 OK               successful GET/PUT/PATCH
  201 Created          successful POST (+ Location header)
  204 No Content       successful DELETE, or update with no body
  400 Bad Request      malformed syntax / failed validation
  401 Unauthorized     not authenticated  (you are nobody)
  403 Forbidden        authenticated but not allowed (you are somebody,
                       just not someone who may do this)
  404 Not Found        no such resource
  409 Conflict         duplicate, or a version conflict
  422 Unprocessable    syntactically valid but semantically wrong
  429 Too Many Requests  rate limited (+ Retry-After)
  500 Internal Error   your bug — never leak a stack trace
  503 Service Unavailable  down or overloaded (+ Retry-After)

  The 401/403 distinction is a very common interview question.`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Errors, pagination, idempotency',
        content: `// ERRORS: consistent shape, machine-readable code, actionable message.
// ✗ { "error": "Something went wrong" }        useless
// ✓
{
  "error": {
    "code": "INSUFFICIENT_FUNDS",         // stable — clients branch on this
    "message": "Balance 45.00 is below the 60.00 required.",
    "details": [                          // field errors for forms
      { "field": "amount", "issue": "exceeds_balance" }
    ],
    "requestId": "req_9f3a2b"             // ties to your logs. Invaluable.
  }
}
// Never put the message itself in a client's control flow — messages get
// reworded and translated. The CODE is the contract.

// PAGINATION — offset is simple but degrades and skips rows
GET /orders?limit=50&offset=1000     // DB still scans 1050 rows;
                                     // an insert mid-scroll shifts everything

// Cursor pagination — stable and O(1) regardless of depth
GET /orders?limit=50&cursor=eyJpZCI6MTA1MH0
{
  "data": [ ... ],
  "nextCursor": "eyJpZCI6MTEwMH0"      // null when the list is exhausted
}

// IDEMPOTENCY — makes retries safe on non-idempotent operations
POST /payments
Idempotency-Key: 7f3b-4a21-...
// Server stores the key with the result. A retry with the same key
// returns the ORIGINAL response instead of charging twice. Essential for
// anything involving money, because networks time out after the server
// already committed.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Versioning and evolution',
        content: `WHAT IS A BREAKING CHANGE?

  BREAKING                          NON-BREAKING (safe to ship anytime)
  removing a field                  adding an OPTIONAL field
  renaming a field                  adding a new endpoint
  changing a type (int -> string)   adding an optional query parameter
  adding a REQUIRED request field   adding a new enum value*
  tightening validation             relaxing validation
  changing an error code            adding a new error code*

  * only if clients were told to tolerate unknown values — say so in
    the docs from day one, or these become breaking in practice.

VERSIONING STRATEGIES
  URL path      /v1/orders     most common, obvious, easy to route/cache
  Header        Accept: application/vnd.api.v2+json   cleaner, less visible
  Query param   /orders?version=2                     easy, gets messy

  Pick one and stay consistent. URL versioning is the pragmatic default.

EVOLVE INSTEAD OF VERSIONING WHERE YOU CAN. A new major version means
running two implementations, often for years. Additive changes plus
tolerant readers avoid most version bumps entirely.

DEPRECATION, DONE PROPERLY
  1. Announce, with a date and a migration guide.
  2. Return a Deprecation / Sunset header on every response.
  3. Measure who is still calling it — you cannot remove what you
     cannot see.
  4. Contact remaining callers directly.
  5. Only then remove it.
  Skipping step 3 is how you take down a customer's integration.`,
      },
      {
        type: 'tip',
        title: 'Design the failure cases first',
        content: 'The happy path is the easy part. Before implementing, write down: what does this return when the resource is missing, when the caller lacks permission, when a required field is absent, when the same request arrives twice, and when a downstream dependency is down? Those answers ARE the API.',
      },
      {
        type: 'warning',
        title: 'Never leak internals in errors',
        content: 'A stack trace, SQL fragment, or internal hostname in a 500 response is a gift to an attacker — it maps your stack, table names, and file layout. Return a generic message plus a requestId, and keep the detail in your logs where it belongs.',
      },
      {
        type: 'keypoints',
        items: [
          'Resources are nouns; HTTP methods are the verbs. Nest at most one level.',
          '401 = not authenticated; 403 = authenticated but not allowed; 409 = conflict; 429 = rate limited.',
          'Errors need a stable machine-readable code, an actionable message, and a requestId — clients branch on the code, never the message.',
          'Cursor pagination stays O(1) and stable; offset degrades and skips rows when data shifts.',
          'Idempotency-Key makes retrying a POST safe — mandatory for payments.',
          'Adding an optional field is safe; removing or renaming one is breaking.',
          'Deprecate with an announcement, Sunset headers, and usage measurement before removal.',
        ],
      },
    ],
    exercises: [
      {
        id: 'se-api-ex1',
        title: 'Choose the Right Status Code',
        description: 'Map an outcome to its HTTP status. statusFor(outcome) returns: "created" -> 201, "deleted" -> 204, "ok" -> 200, "not_authenticated" -> 401, "not_permitted" -> 403, "missing" -> 404, "duplicate" -> 409, "invalid_syntax" -> 400, "rate_limited" -> 429, "server_bug" -> 500. Anything unrecognised returns 500.',
        type: 'coding',
        starterCode: `function statusFor(outcome) {
  // Map outcome names to status codes; unknown -> 500
}`,
        solution: `function statusFor(outcome) {
  const CODES = {
    created: 201,
    deleted: 204,
    ok: 200,
    not_authenticated: 401,
    not_permitted: 403,
    missing: 404,
    duplicate: 409,
    invalid_syntax: 400,
    rate_limited: 429,
    server_bug: 500,
  };
  return CODES[outcome] ?? 500;
}`,
        testCases: [
          { input: ['created'], expected: 201, label: 'POST success' },
          { input: ['not_authenticated'], expected: 401, label: 'No credentials' },
          { input: ['not_permitted'], expected: 403, label: 'Authenticated but forbidden' },
          { input: ['duplicate'], expected: 409, label: 'Conflict' },
          { input: ['who_knows'], expected: 500, label: 'Unknown outcome' },
        ],
        hints: [
          'A lookup object beats a long if/else chain.',
          '401 is about identity; 403 is about permission.',
          '?? 500 handles anything unmapped.',
        ],
      },
      {
        id: 'se-api-ex2',
        title: 'Detect Breaking API Changes',
        description: 'Compare two API schemas and report breaking changes. diffSchema(oldFields, newFields) takes arrays of { name, type, required } and returns an array of strings, in this order: for each old field missing from new -> "removed: <name>"; for each field present in both whose type changed -> "type changed: <name>"; for each NEW field that is required and was not in old -> "new required field: <name>". Within each category, follow the order of the array being scanned.',
        type: 'coding',
        starterCode: `function diffSchema(oldFields, newFields) {
  const breaking = [];
  // 1. removed fields (scan oldFields)
  // 2. type changes  (scan oldFields)
  // 3. new required  (scan newFields)
  return breaking;
}`,
        solution: `function diffSchema(oldFields, newFields) {
  const breaking = [];
  const newByName = new Map(newFields.map(f => [f.name, f]));
  const oldByName = new Map(oldFields.map(f => [f.name, f]));

  for (const f of oldFields) {
    if (!newByName.has(f.name)) breaking.push(\`removed: \${f.name}\`);
  }
  for (const f of oldFields) {
    const n = newByName.get(f.name);
    if (n && n.type !== f.type) breaking.push(\`type changed: \${f.name}\`);
  }
  for (const f of newFields) {
    if (f.required && !oldByName.has(f.name)) {
      breaking.push(\`new required field: \${f.name}\`);
    }
  }
  return breaking;
}`,
        testCases: [
          {
            input: [
              [{ name: 'id', type: 'int', required: true }, { name: 'nick', type: 'string', required: false }],
              [{ name: 'id', type: 'int', required: true }],
            ],
            expected: ['removed: nick'],
            label: 'Removed field is breaking',
          },
          {
            input: [
              [{ name: 'id', type: 'int', required: true }],
              [{ name: 'id', type: 'string', required: true }],
            ],
            expected: ['type changed: id'],
            label: 'Type change is breaking',
          },
          {
            input: [
              [{ name: 'id', type: 'int', required: true }],
              [{ name: 'id', type: 'int', required: true }, { name: 'plan', type: 'string', required: true }],
            ],
            expected: ['new required field: plan'],
            label: 'New required field is breaking',
          },
          {
            input: [
              [{ name: 'id', type: 'int', required: true }],
              [{ name: 'id', type: 'int', required: true }, { name: 'bio', type: 'string', required: false }],
            ],
            expected: [],
            label: 'Adding an optional field is safe',
          },
        ],
        hints: [
          'Build Maps by name for both sides first.',
          'Do the three passes in the order the description gives.',
          'Adding an OPTIONAL field is the one safe addition.',
        ],
      },
    ],
    quiz: [
      {
        question: 'A request has a valid token, but the user is not allowed to delete this particular record. Which status?',
        options: ['400 Bad Request', '401 Unauthorized', '403 Forbidden', '404 Not Found'],
        correct: 2,
        explanation: '401 means "I do not know who you are" — authentication failed or is missing. 403 means "I know who you are and you may not do this." Here identity is established and permission is denied, so 403. (Some APIs deliberately return 404 instead, to avoid revealing that the record exists at all.)',
      },
      {
        question: 'Why should clients branch on an error CODE rather than the error message?',
        options: [
          'Codes are shorter',
          'Messages get reworded, localised, and improved over time; a stable code is the actual contract',
          'Messages are not returned in production',
          'Codes are faster to compare',
        ],
        correct: 1,
        explanation: 'Message text is for humans and will change — someone will improve the wording or translate it, silently breaking any client matching on the string. The machine-readable code is the promise you keep.',
      },
      {
        type: 'fill_blank',
        question: 'Sending an [BLANK]-Key header lets a client safely retry a POST without creating a duplicate. [BLANK] pagination stays O(1) at any depth, unlike offset.',
        blanks: ['Idempotency', 'Cursor'],
        explanation: 'The server stores the key with its response and replays it for repeats, which is essential when a network timeout leaves the client unsure whether a payment succeeded. Cursor pagination seeks directly to a position instead of scanning and skipping N rows, and does not shift when rows are inserted mid-scroll.',
      },
      {
        question: 'Which change can you safely ship without a new API version?',
        options: [
          'Renaming `user_name` to `username`',
          'Adding a new optional response field',
          'Changing `id` from integer to string',
          'Adding a new required request field',
        ],
        correct: 1,
        explanation: 'Existing clients ignore fields they do not know about, so an optional addition is backward compatible. Renaming, retyping, or requiring a new input all break callers written against the previous contract.',
      },
    ],
  },

  // ── 6. DEBUGGING ───────────────────────────────────────────────────────────
  {
    id: 'se-debugging',
    title: 'Debugging & Production Incidents',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Debugging is the skill you use most and are taught least. The difference between an engineer who fixes a bug in ten minutes and one who spends two days is almost never intelligence — it is method. Guessing does not scale; forming and testing hypotheses does.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The method',
        content: `1. REPRODUCE IT RELIABABLY
   A bug you cannot reproduce is a bug you cannot verify you fixed.
   Nail down the exact input, user, environment, timing. If it is
   intermittent, find what makes it more likely — concurrency? cold
   cache? a specific record? Write a failing test if you possibly can.

2. READ THE ERROR. ALL OF IT.
   The answer is genuinely in the stack trace surprisingly often.
   Read bottom-up to find YOUR code. Note the exact type and message —
   "undefined is not a function" and "cannot read property of undefined"
   are different bugs.

3. BISECT THE SEARCH SPACE
   Do not inspect linearly — halve it.
   • In history: git bisect finds the breaking commit in log2(n) steps.
   • In data: does it fail with 1 record? 1000? Find the boundary.
   • In code: does the value look right halfway through the pipeline?
     Each check eliminates half the remaining possibilities.

4. FORM ONE HYPOTHESIS AND TEST IT
   "I think the cache returns a stale user because invalidation runs
    before the commit." Then design the single check that proves or
   kills it. Changing three things at once teaches you nothing —
   if it starts working you do not know why, and it will come back.

5. FIX THE CAUSE, NOT THE SYMPTOM
   Adding \`if (!user) return\` to stop a crash without knowing why user
   is null converts a loud failure into silent wrong behaviour. Ask why
   until you reach something that explains the whole picture.

6. PREVENT THE CLASS
   Add the regression test. Then ask: could this have happened elsewhere?
   Is there a type, lint rule, or constraint that makes it impossible?`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Tools better than console.log',
        content: `// console.log is fine — these are often better:

console.table(users);            // arrays of objects, readable
console.time('query'); /* ... */ console.timeEnd('query');
console.trace();                 // how did execution GET here?
console.assert(x > 0, 'x went negative', { x });
console.dir(el, { depth: null }); // deep object, not [Object]

// Conditional breakpoint — stop only on the bad iteration.
// In DevTools/VS Code, right-click a line: "Add conditional breakpoint"
//    order.id === 'ord_9f3' && order.total < 0
// Beats 10,000 log lines.

// Logpoint: logs without editing the file (and without shipping a stray
// console.log to production).

// Node: break on the line that throws
//    node --inspect-brk app.js   then open chrome://inspect

// STRUCTURED LOGGING beats string logs in production:
// ✗ console.log('user ' + id + ' failed')     — ungreppable at scale
// ✓
logger.error({
  event: 'payment_failed',
  userId, orderId, amount,
  errorCode: err.code,
  requestId,                     // ties every log line of one request
});
// Now you can query: all payment_failed for this user in the last hour.

// BINARY SEARCH A COMMIT
// git bisect start
// git bisect bad                 (current is broken)
// git bisect good v2.1.0         (this release was fine)
// ... git checks out midpoints; mark each good/bad ...
// git bisect run npm test        -- fully automatic if you have a test`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Production incidents',
        content: `PRIORITY ORDER — this is not the same as debugging:
  1. STOP THE BLEEDING.  Roll back, disable the flag, scale up, fail over.
     Do NOT debug a live incident. Restore service, then investigate
     with the pressure off. A rollback is not an admission of failure.
  2. COMMUNICATE.  Say what is broken, who is affected, and when you
     will next update — even if the update is "still investigating".
     Silence is worse than bad news.
  3. THEN find the root cause.

THE FIRST QUESTION: WHAT CHANGED?
  Deploy? Config? Feature flag? Traffic spike? Certificate expiry?
  Dependency incident? Disk full? Most incidents follow a change, and
  the deploy log is the fastest thing to check.

THE THREE PILLARS OF OBSERVABILITY
  LOGS    discrete events. What happened, with context.
  METRICS aggregates over time. Rate, errors, duration, saturation.
  TRACES  one request's path across services. Where did the 3s go?

BLAMELESS POSTMORTEM
  Assume everyone acted reasonably given what they knew at the time.
  A postmortem that concludes "Ana should have been more careful"
  produces nothing but fear and hidden incidents. One that concludes
  "the deploy tool allowed a config push with no staging run, and we
  had no alert on that error rate" produces two concrete fixes.

  Include: timeline, impact (users, duration, revenue), root cause,
  what went well, what went badly, and action items WITH OWNERS.
  An action item with no owner is a wish.`,
      },
      {
        type: 'tip',
        title: 'Rubber-duck it before you escalate',
        content: 'Explain the problem out loud, line by line, to a colleague or an inanimate object. The act of forcing a coherent narrative surfaces the assumption you never checked. A large share of bugs are solved mid-sentence, before the other person has said anything.',
      },
      {
        type: 'warning',
        title: '"It works on my machine" is data, not a defence',
        content: 'That difference IS the bug. Compare deliberately: versions, environment variables, data, timezone, locale, file case sensitivity, network. The delta between the two environments is exactly where the cause lives.',
      },
      {
        type: 'keypoints',
        items: [
          'Reproduce reliably first — you cannot verify a fix for a bug you cannot trigger.',
          'Bisect the search space (history, data, pipeline) instead of scanning it linearly.',
          'Test ONE hypothesis at a time; changing several things teaches you nothing.',
          'Fix the cause — a null guard that hides an unexplained null makes it silent, not fixed.',
          'Use conditional breakpoints and structured logs with a requestId over scattered console.log.',
          'In an incident: stop the bleeding, communicate, then debug. Ask "what changed?" first.',
          'Postmortems are blameless and end in owned action items.',
        ],
      },
    ],
    exercises: [
      {
        id: 'se-debug-ex1',
        title: 'Automate git bisect',
        description: 'Implement bisect. findBadCommit(commits, isBad) takes an array of commit ids oldest-first, where isBad(commit) returns false for early good commits and true from the first bad commit onward. Return the FIRST bad commit id using binary search, or null if none are bad. Your solution should call isBad about log2(n) times, not n times.',
        type: 'coding',
        starterCode: `function findBadCommit(commits, isBad) {
  // Binary search for the boundary where isBad flips false -> true
}`,
        solution: `function findBadCommit(commits, isBad) {
  let lo = 0;
  let hi = commits.length - 1;
  let answer = null;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (isBad(commits[mid])) {
      answer = commits[mid];
      hi = mid - 1;        // look for an earlier bad one
    } else {
      lo = mid + 1;
    }
  }
  return answer;
}`,
        testCases: [
          {
            input: [['a', 'b', 'c', 'd', 'e'], (c: string) => ['c', 'd', 'e'].includes(c)],
            expected: 'c',
            label: 'Breaks at c',
          },
          {
            input: [['a', 'b', 'c'], () => false],
            expected: null,
            label: 'Nothing is broken',
          },
          {
            input: [['a', 'b', 'c'], () => true],
            expected: 'a',
            label: 'Broken from the start',
          },
          {
            input: [['a'], (c: string) => c === 'a'],
            expected: 'a',
            label: 'Single commit',
          },
        ],
        hints: [
          'Standard binary search for a boundary, not for an exact value.',
          'When mid is bad, record it and keep searching to the LEFT.',
          'When mid is good, the first bad commit must be to the right.',
        ],
      },
      {
        id: 'se-debug-ex2',
        title: 'Correlate Logs by Request ID',
        description: 'Reconstruct one request from interleaved structured logs. traceRequest(logs, requestId) takes entries { requestId, timestamp, event, level } and returns the matching entries sorted by timestamp ascending, mapped to { event, level }. If any entry has level "error", append a final { event: "REQUEST_FAILED", level: "error" }. Return [] when nothing matches.',
        type: 'coding',
        starterCode: `function traceRequest(logs, requestId) {
  // filter -> sort by timestamp -> map to { event, level }
  // append REQUEST_FAILED if any error is present
}`,
        solution: `function traceRequest(logs, requestId) {
  const mine = logs
    .filter(l => l.requestId === requestId)
    .sort((a, b) => a.timestamp - b.timestamp)
    .map(l => ({ event: l.event, level: l.level }));

  if (mine.length === 0) return [];
  if (mine.some(l => l.level === 'error')) {
    mine.push({ event: 'REQUEST_FAILED', level: 'error' });
  }
  return mine;
}`,
        testCases: [
          {
            input: [[
              { requestId: 'r1', timestamp: 3, event: 'db_query', level: 'info' },
              { requestId: 'r2', timestamp: 1, event: 'other', level: 'info' },
              { requestId: 'r1', timestamp: 1, event: 'request_start', level: 'info' },
            ], 'r1'],
            expected: [
              { event: 'request_start', level: 'info' },
              { event: 'db_query', level: 'info' },
            ],
            label: 'Sorted, other requests excluded',
          },
          {
            input: [[
              { requestId: 'r1', timestamp: 1, event: 'start', level: 'info' },
              { requestId: 'r1', timestamp: 2, event: 'db_timeout', level: 'error' },
            ], 'r1'],
            expected: [
              { event: 'start', level: 'info' },
              { event: 'db_timeout', level: 'error' },
              { event: 'REQUEST_FAILED', level: 'error' },
            ],
            label: 'Error appends a failure marker',
          },
          { input: [[{ requestId: 'r9', timestamp: 1, event: 'x', level: 'info' }], 'r1'], expected: [], label: 'No match' },
        ],
        hints: [
          'filter, then sort, then map — in that order.',
          'Return [] early if nothing matched, before the error check.',
          '.some(l => l.level === "error") decides the extra entry.',
        ],
      },
    ],
    quiz: [
      {
        question: 'A crash is fixed by adding `if (!user) return null;` — but nobody knows why user is null. What is the real risk?',
        options: [
          'None, the crash is gone',
          'It converts a loud, visible failure into silent wrong behaviour — the underlying cause remains and will surface as corrupt data or a confusing bug later',
          'Null checks are slow',
          'It will fail linting',
        ],
        correct: 1,
        explanation: 'A crash is information: it tells you loudly and immediately that an assumption broke. Suppressing it without understanding why user is null means the system now silently does the wrong thing — usually discovered much later, much further from the cause, and much harder to trace.',
      },
      {
        question: 'A bug appeared somewhere in the last 400 commits. What is the fastest way to find the commit?',
        options: [
          'Read the diff of all 400 commits',
          'git bisect — binary search finds it in about 9 checks',
          'Revert all 400 and reapply one by one',
          'Ask whoever committed most often',
        ],
        correct: 1,
        explanation: 'Bisect halves the search space each step, so 400 commits take roughly log2(400) ≈ 9 checks. With a test that detects the bug, `git bisect run npm test` does the whole thing automatically.',
      },
      {
        type: 'fill_blank',
        question: 'During a production incident, first stop the [BLANK] — roll back or disable the flag — and only debug afterwards. Attaching a [BLANK] id to every log line lets you reconstruct one request across services.',
        blanks: ['bleeding', 'request'],
        explanation: 'Restoring service is the priority; debugging under outage pressure is slow and error-prone, and a rollback costs nothing. A request id (or trace id) threaded through every log line and service call is what turns thousands of interleaved lines into a single readable story.',
      },
      {
        question: 'What makes a postmortem "blameless", and why does it matter?',
        options: [
          'Nobody is named in it at all',
          'It assumes everyone acted reasonably with the information they had, so the analysis targets systems and safeguards rather than individuals — teams stop hiding incidents',
          'It is kept private from management',
          'It skips the root cause to avoid conflict',
        ],
        correct: 1,
        explanation: 'Blaming individuals produces fear, and fearful engineers hide incidents and near-misses — destroying the data you need to improve. "Ana should have been more careful" yields nothing actionable; "the deploy tool permitted a config push with no staging run, and no alert existed on that error rate" yields two concrete fixes.',
      },
    ],
  },

  // ── 7. AGILE & ESTIMATION ──────────────────────────────────────────────────
  {
    id: 'se-agile-estimation',
    title: 'Agile, Estimation & Working on a Team',
    duration: '40 min',
    sections: [
      {
        type: 'text',
        content: 'Most of what makes a team effective is not code. It is how work is broken down, how progress is made visible, and whether people say early that something is going wrong. This is also the part of the job most new engineers are least prepared for — and interviewers probe it constantly with "tell me how your team worked".',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Scrum and Kanban, minus the theatre',
        content: `SCRUM — fixed-length iterations (sprints), usually 1-2 weeks.
  Sprint planning   pick work for the sprint, agree what "done" means
  Daily standup     15 min MAX: what blocks me? not a status report to
                    a manager. If it takes 30 minutes, it is broken.
  Sprint review     demo working software to stakeholders
  Retrospective     what to change about HOW we work. The most valuable
                    ceremony and the first one teams wrongly cut.
  Roles: Product Owner (what + priority), Scrum Master (process),
         Development Team (how)

KANBAN — continuous flow, no sprints.
  A board of columns with WIP LIMITS: "at most 3 items in review".
  Limiting work in progress is the entire point — it forces the team
  to FINISH things instead of starting more. Better for support and
  ops work where priorities shift daily.

WHAT ACTUALLY MATTERS (both frameworks agree):
  • Small increments, visible progress
  • Working software over documents
  • Talk to each other; adjust when reality disagrees with the plan
  • Reflect regularly and change something

CARGO-CULT AGILE — the failure mode: all the ceremonies, none of the
adaptation. Standups as status theatre, retros with no action items,
"sprints" that are just deadlines with a new name. If a ceremony is not
changing what the team does, fix it or drop it.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Estimation — why it goes wrong and what helps',
        content: `HUMANS ARE BAD AT ABSOLUTE TIME ESTIMATES.
  The planning fallacy is robust and well-studied: we imagine the happy
  path and omit review, testing, deploy, meetings, and the two bugs we
  have not met yet.

STORY POINTS estimate RELATIVE SIZE, not hours.
  Fibonacci-ish (1, 2, 3, 5, 8, 13) because precision is fake at the
  large end — the gap between 8 and 13 is honest uncertainty.
  Points blend complexity, effort, and risk.
  Velocity (points completed per sprint) then predicts capacity
  empirically instead of by wishful thinking.
  ⚠ Points are a planning tool, NOT a productivity metric. The moment
    they are used to compare people, they get inflated and become useless.

PRACTICAL TECHNIQUES
  Planning poker      everyone reveals an estimate at once — stops the
                      loudest or most senior voice anchoring the room
  Three-point         (best + 4*likely + worst) / 6
  T-shirt sizing      S/M/L for coarse roadmap work
  SPIKE               timeboxed investigation ("4 hours to find out if
                      this library works") when you cannot estimate at
                      all. Unknown is a valid answer; silence is not.

SPLITTING WORK — the single biggest predictor of a smooth sprint.
  If it cannot be done in ~2 days, split it:
    by workflow step   create -> edit -> delete as separate stories
    by data variation  handle credit cards first, PayPal next
    by interface       API first, then the UI
    happy path first   then error handling as its own story
  ✗ "Build user management"        (a project, not a story)
  ✓ "A user can reset their password by email"

  INVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable.

RAISE SLIPPAGE THE DAY YOU KNOW.
  A 3-day estimate turning into 6 is normal and fine. Saying so on day 5
  instead of day 2 is what damages trust — by then nobody can re-plan.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Working well with people',
        content: `ASKING FOR HELP — timebox it. Struggle for 45 minutes, then ask.
  Make the ask cheap to answer:
    ✗ "It doesn't work, can you help?"
    ✓ "POST /orders returns 500 for orders over 100 items. The stack
       trace points at serializeItems. I checked the payload is valid
       JSON and it works at 99 items. I suspect a size limit somewhere —
       where would you look next?"
  Show what you tried. You get a better answer and look competent, not
  the opposite.

DEFINITION OF DONE — agree it explicitly or you will argue about it:
  code reviewed / tests written and passing / docs updated /
  deployed to staging / product owner accepted

WRITING THINGS DOWN scales; conversations do not. A decision made in a
call and never written down will be re-litigated in six weeks.

DISAGREE AND COMMIT. Argue your case with evidence. If the team decides
otherwise, commit fully — quiet sabotage or "I told you so" three months
later corrodes teams faster than any bad technical decision.

BE THE PERSON WHO UNBLOCKS OTHERS. Reviewing PRs promptly, answering
questions, and writing the doc nobody wanted to write is how people
become senior, far more than writing clever code alone.`,
      },
      {
        type: 'tip',
        title: 'How to answer "how did your team work?"',
        content: 'Do not recite Scrum ceremonies. Say what you actually did and what you learned: "Two-week sprints. We consistently over-committed until we started splitting anything over two days, and our completion rate went from about 60% to 90%." Specific, honest, and shows you reflect.',
      },
      {
        type: 'warning',
        title: 'Velocity is not a performance metric',
        content: 'The moment story points are used to compare engineers or teams, everyone inflates their estimates and the number stops predicting anything. Velocity is a capacity-planning tool for one team over time and nothing else.',
      },
      {
        type: 'keypoints',
        items: [
          'Scrum uses fixed sprints; Kanban uses continuous flow with WIP limits. Both prize small visible increments.',
          'Retrospectives are the highest-value ceremony and the first one teams wrongly cut.',
          'Story points measure relative size, not hours; velocity predicts capacity empirically.',
          'Points are a planning tool — using them to compare people destroys them.',
          'Split anything larger than ~2 days; use INVEST as the checklist.',
          'Use a timeboxed spike when the work is too unknown to estimate.',
          'Raise slippage the day you know, and timebox struggling before asking for help.',
        ],
      },
    ],
    exercises: [
      {
        id: 'se-agile-ex1',
        title: 'Forecast a Sprint from Velocity',
        description: 'Plan a sprint using historical velocity. planSprint(backlog, recentVelocities) computes capacity as the average of recentVelocities rounded DOWN, then walks the backlog in order taking each story whose points fit in the remaining capacity (skipping ones that do not fit and continuing). Return { capacity, committed: [ids], totalPoints }. With no velocity history, capacity is 0.',
        type: 'coding',
        starterCode: `function planSprint(backlog, recentVelocities) {
  // capacity = floor(average of recentVelocities), 0 if empty
  // walk backlog in order, take a story if its points fit in what remains
}`,
        solution: `function planSprint(backlog, recentVelocities) {
  const capacity = recentVelocities.length === 0
    ? 0
    : Math.floor(recentVelocities.reduce((s, v) => s + v, 0) / recentVelocities.length);

  const committed = [];
  let totalPoints = 0;
  for (const story of backlog) {
    if (totalPoints + story.points <= capacity) {
      committed.push(story.id);
      totalPoints += story.points;
    }
  }
  return { capacity, committed, totalPoints };
}`,
        testCases: [
          {
            input: [
              [{ id: 's1', points: 5 }, { id: 's2', points: 8 }, { id: 's3', points: 3 }],
              [20, 22, 18],
            ],
            expected: { capacity: 20, committed: ['s1', 's2', 's3'], totalPoints: 16 },
            label: 'All three fit',
          },
          {
            input: [
              [{ id: 's1', points: 13 }, { id: 's2', points: 8 }, { id: 's3', points: 2 }],
              [15, 15],
            ],
            expected: { capacity: 15, committed: ['s1', 's3'], totalPoints: 15 },
            label: 'Skips s2, still fits s3',
          },
          {
            input: [[{ id: 's1', points: 3 }], []],
            expected: { capacity: 0, committed: [], totalPoints: 0 },
            label: 'No history, no commitment',
          },
        ],
        hints: [
          'Math.floor the average — never round capacity up.',
          'Skipping an oversized story and continuing is deliberate.',
          'Track the running total to test each story against the remainder.',
        ],
      },
      {
        id: 'se-agile-ex2',
        title: 'Apply the INVEST Checklist',
        description: 'Score user stories against INVEST. checkStory(story) takes { title, points, hasAcceptanceCriteria, dependsOn } and returns an array of problems, in this order: "too large" if points > 8; "not testable" if hasAcceptanceCriteria is false; "not independent" if dependsOn has any entries; "too vague" if the title has fewer than 4 words. Return [] for a good story.',
        type: 'coding',
        starterCode: `function checkStory(story) {
  const problems = [];
  // too large -> not testable -> not independent -> too vague
  return problems;
}`,
        solution: `function checkStory(story) {
  const problems = [];
  if (story.points > 8) problems.push('too large');
  if (!story.hasAcceptanceCriteria) problems.push('not testable');
  if ((story.dependsOn ?? []).length > 0) problems.push('not independent');
  if (story.title.trim().split(/\\s+/).length < 4) problems.push('too vague');
  return problems;
}`,
        testCases: [
          {
            input: [{ title: 'A user can reset their password', points: 3, hasAcceptanceCriteria: true, dependsOn: [] }],
            expected: [],
            label: 'A well-formed story',
          },
          {
            input: [{ title: 'Build user management', points: 21, hasAcceptanceCriteria: false, dependsOn: ['api'] }],
            expected: ['too large', 'not testable', 'not independent', 'too vague'],
            label: 'Fails everything',
          },
          {
            input: [{ title: 'Add rate limiting to login', points: 13, hasAcceptanceCriteria: true, dependsOn: [] }],
            expected: ['too large'],
            label: 'Only oversized',
          },
        ],
        hints: [
          'Push problems in the exact order listed.',
          'split(/\\s+/) counts words; trim first so trailing spaces do not count.',
          'dependsOn may be missing — default it to an empty array.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why are story points preferred over hour estimates?',
        options: [
          'They are faster to write down',
          'Humans estimate relative size far more reliably than absolute duration; velocity then converts points to capacity empirically',
          'Points can be compared across different teams',
          'Managers cannot understand them',
        ],
        correct: 1,
        explanation: 'People are consistently poor at absolute time estimates (the planning fallacy) but reasonably good at "this is about twice that". Velocity turns those relative sizes into a forecast based on what the team has actually delivered. Points are meaningless across teams — each team calibrates its own scale.',
      },
      {
        question: 'Your 3-day task will clearly take 6. When do you tell the team?',
        options: [
          'At the end, once it is finished',
          'As soon as you know — early notice lets the team re-plan, which is the entire value of the information',
          'At the next retrospective',
          'Only if someone asks',
        ],
        correct: 1,
        explanation: 'Estimates being wrong is normal and expected. The damage comes from late disclosure: on day 2 the team can re-scope, reprioritise, or add help; on day 5 they can only absorb the miss. Raising it early is a sign of seniority, not failure.',
      },
      {
        type: 'fill_blank',
        question: 'Kanban limits work in [BLANK] to force the team to finish rather than start more. The [BLANK] acronym checks that a story is Independent, Negotiable, Valuable, Estimable, Small, and Testable.',
        blanks: ['progress', 'INVEST'],
        explanation: 'WIP limits are Kanban\'s central mechanism — with a cap of 3 items in review, a fourth cannot start until one is finished, which surfaces bottlenecks immediately. INVEST is the standard checklist for whether a story is ready to be worked.',
      },
      {
        question: 'Which is the strongest way to ask a colleague for help?',
        options: [
          '"It doesn\'t work, can you help?"',
          '"POST /orders 500s above 100 items; the trace points at serializeItems, the payload is valid JSON, and 99 items works. I suspect a size limit — where would you look?"',
          '"Are you free? I\'m stuck on something."',
          'Say nothing and keep trying for another day',
        ],
        correct: 1,
        explanation: 'It states the symptom, the evidence, what was already ruled out, and a hypothesis — so the colleague can answer in one sentence instead of interviewing you. Showing your work makes you look competent, not incapable, and struggling silently for a day helps nobody.',
      },
    ],
  },
];
