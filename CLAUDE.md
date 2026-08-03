# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev             # start dev server at localhost:3000
npm run build           # production build (also type-checks)
npm run lint            # ESLint
npm run verify-content  # run EVERY exercise/challenge solution against its own test cases
```

`npm run verify-content` is the closest thing to a test suite. It loads all topics and challenges, runs each stored `solution` through the same runner the UI uses (`lib/testRunner.ts`), and fails if any solution doesn't pass its own tests. **Run it after adding or editing any exercise or challenge** — it catches broken regexes, wrong expected values, and solutions that don't return anything.

## What This App Is

**CodeQuest** — a dark-themed, interactive programming education platform for Fanny to learn software engineering and land a job. Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and Monaco Editor.

## Architecture

### Data layer (`lib/`)
All educational content lives in flat TypeScript data files — no database or backend.

- `lib/types.ts` — shared interfaces (`Topic`, `Lesson`, `LessonSection`, `Challenge`, `QuizQuestion`, etc.)
- `lib/data/topics.ts` — **index only**: imports each topic from `lib/data/topics/*.ts` and exports the `topics[]` array plus `getTopicById()` / `getLessonById()`. Actual lesson content lives in the per-topic files (20 topics, ~100 lessons).
- `lib/data/challenges.ts` — 20 LeetCode-style coding challenges with test cases. `getChallengeById()` exported.
- `lib/data/projects.ts` — 61 guided projects (Easy/Medium/Hard per topic). `getProjectsByTopic()`, `getProjectById()` exported.
- `lib/data/resources.ts` — curated external resources by topic.
- `lib/testRunner.ts` — **the single shared code runner**. `runTestCases(userCode, testCases, entryFn?)` compiles user code with `new Function`, awaits the result (async solutions work), and compares with `deepEqual` (key-order-insensitive, treats `undefined` == `null`). Both `ChallengeEditor` and `ExercisePanel` use it — don't write a second runner.
- `lib/progress.ts` — all user progress (XP, completed lessons/challenges/exercises/projects, quiz scores, daily streak) via `localStorage`. Key functions: `getProgress()`, `markLessonComplete(id)`, `markChallengeSolved(id)`, `markExerciseSolved(id)`, `markProjectComplete(id)`, `saveQuizScore(id, score)`, `touchStreak()`.

### Routing (App Router)

| Route | Description |
|---|---|
| `/` | Dashboard — streak, XP, stats, topic cards, quick links |
| `/learn` | All 20 topic paths with progress |
| `/learn/[slug]` | Topic overview + lesson list |
| `/learn/[slug]/[lessonId]` | 6-step lesson viewer (Lesson → Visualize → Quiz → Practice → Mini Project → Capstone) |
| `/challenges` | Challenge list with difficulty filter |
| `/challenges/[id]` | Monaco editor + problem description + test runner |
| `/projects` | All 61 guided projects grouped by topic |
| `/projects/[id]` | Full project guide with steps, hints, stretch goals |
| `/games` | Hub page |
| `/games/test` | Comprehensive untimed exam across all topics + all 4 question types, with score breakdown |
| `/games/quiz` | Timed multiple-choice quiz (multiple-choice questions only) |
| `/games/flashcards` | Flip-card decks (hardcoded decks in that file) |
| `/resources` | Curated links organized by topic |

### Key components

- `components/Navbar.tsx` — fixed left sidebar (width 56 = 224px). All pages have `ml-56` to offset.
- `components/LessonViewer.tsx` — the 6-step lesson flow, quiz rendering for all 4 question types, and the per-topic `TOPIC_VISUALIZATIONS` map of external interactive tools (keyed by topic id).
- `components/ExercisePanel.tsx` — collapsible in-lesson coding exercise with Monaco, hints, solution, and test results.
- `components/ChallengeEditor.tsx` — split-panel layout, Monaco editor left, problem description right.
- `components/CodeBlock.tsx` — styled code display with copy button.
- `components/ProgressBar.tsx` — simple percentage bar.

### Adding content

**New lesson to a topic:** Add a `Lesson` object to the `lessons[]` array in the relevant `lib/data/topics/*.ts` file. Sections use types: `'text'`, `'code'`, `'tip'`, `'warning'`, `'keypoints'` (keypoints use `items[]` and need no `content`).

**New challenge:** Add a `Challenge` object to `challenges[]` in `lib/data/challenges.ts`. Starter code must be JavaScript; the runner finds the function by name automatically — there is no exports list to maintain. **The solution must `return` a value** even for "in-place" problems, since tests compare return values.

**New coding exercise:** Add a `LessonExercise` with `type: 'coding'`, `starterCode`, `solution`, and `testCases`. Two options exist for hard-to-test shapes:
- `entryFn: 'someDriver'` — when the code defines a **class** or several functions, include a small already-written driver function in both `starterCode` and `solution` and point `entryFn` at it.
- `thenCall: [args]` on a test case — when the function **returns a function** (closures): the returned function is called with `thenCall` args and *that* result is compared.

Always finish with `npm run verify-content`.

**New flashcard deck:** Add to the `decks` array in `app/games/flashcards/page.tsx`.

**New topic:** Create `lib/data/topics/<name>.ts` exporting a `Topic`, then import it and add it to the `topics[]` array in `lib/data/topics.ts`. Dashboard, `/learn`, quiz, and exam pages all render dynamically from that array. Optionally add a matching entry to `TOPIC_VISUALIZATIONS` in `LessonViewer.tsx` so the Visualize step shows relevant tools.

### Styling conventions
- Background: `bg-zinc-950` (body), `bg-zinc-900` (cards), `bg-zinc-800` (inputs)
- Each topic has `color`, `textColor`, `borderColor` properties for consistent theming
- Primary accent: cyan. Success: emerald. Error/security: red.
- Page containers: `p-8 max-w-Nxl`

### Client vs Server components
Pages with `useState`/`useEffect`/`localStorage` use `'use client'`. Monaco Editor is dynamically imported with `ssr: false`. Static data pages (resources, games hub) are server components.

## Content roadmap (from Fanny)

Most of the original wishlist is now built. Current state:

**Built (20 topics):** Fundamentals · DSA · JavaScript Deep Dive · React & Node · Web Development · Operating Systems · Databases · Software Engineering · Cybersecurity · Cloud & DevOps · AI/ML · Computer Architecture · Terminal/CLI · Networking · Game Dev · Job Prep · Competitive Programming · Mobile Development · Low-Level (C/Assembly) · Advanced Cybersecurity

**Question types:** all four are implemented and mixed into lessons and the exam — multiple choice, fill-in-the-blank (`[BLANK]` markers), predict-the-output (`code_predict`), and debug-the-code (`debug`). Drag-and-drop is the only one from the original list not built.

**Still worth adding when the mood strikes:**
- Deeper Web: GraphQL, WebSockets, testing (Jest/Playwright)
- Cloud specifics: AWS/Azure/GCP services, Terraform, Nginx
- AI: reinforcement learning, prompt engineering, LLMs/AI agents
- Security: malware analysis, digital forensics, CTF prep walkthroughs
- Competitive: Union Find, number theory, more graph algorithms
- A drag-and-drop question type (needs a new `QuizQuestion` variant + renderer in `LessonViewer.tsx` and `games/test`)
- Spaced repetition on flashcards (store per-card review dates in `lib/progress.ts`)
