# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start dev server at localhost:3000
npm run build    # production build (also type-checks)
npm run lint     # ESLint
```

No test runner is configured — use `npm run build` to verify TypeScript and catch errors.

## What This App Is

**CodeQuest** — a dark-themed, interactive programming education platform for Fanny to learn software engineering and land a job. Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and Monaco Editor.

## Architecture

### Data layer (`lib/`)
All educational content lives in flat TypeScript data files — no database or backend.

- `lib/types.ts` — shared interfaces (`Topic`, `Lesson`, `LessonSection`, `Challenge`, `QuizQuestion`, etc.)
- `lib/data/topics.ts` — all 8 learning paths with full lesson content. `getTopicById()` and `getLessonById()` are exported helpers.
- `lib/data/challenges.ts` — 15 LeetCode-style coding challenges with test cases. `getChallengeById()` exported.
- `lib/data/resources.ts` — curated external resources by topic.
- `lib/progress.ts` — all user progress (XP, completed lessons, solved challenges, quiz scores) via `localStorage`. Key functions: `getProgress()`, `markLessonComplete(id)`, `markChallengeSolved(id)`, `saveQuizScore(id, score)`.

### Routing (App Router)

| Route | Description |
|---|---|
| `/` | Dashboard — stats, topic cards, quick links |
| `/learn` | All 8 topic paths with progress |
| `/learn/[slug]` | Topic overview + lesson list |
| `/learn/[slug]/[lessonId]` | Full lesson viewer with quiz |
| `/challenges` | Challenge list with difficulty filter |
| `/challenges/[id]` | Monaco editor + problem description + test runner |
| `/games` | Hub page |
| `/games/quiz` | Timed multiple-choice quiz (pulls from all lesson quizzes) |
| `/games/flashcards` | Flip-card decks (hardcoded decks in that file) |
| `/resources` | Curated links organized by topic |

### Key components

- `components/Navbar.tsx` — fixed left sidebar (width 56 = 224px). All pages have `ml-56` to offset.
- `components/LessonViewer.tsx` — renders `LessonSection[]`, handles quiz state, emits `onComplete`.
- `components/ChallengeEditor.tsx` — split-panel layout, Monaco editor left, problem description right. Runs user JS with `new Function()` against test cases.
- `components/CodeBlock.tsx` — styled code display with copy button.
- `components/ProgressBar.tsx` — simple percentage bar.

### Adding content

**New lesson to a topic:** Add a `Lesson` object to the appropriate topic's `lessons[]` array in `lib/data/topics.ts`. Sections use types: `'text'`, `'code'`, `'tip'`, `'warning'`, `'keypoints'`.

**New challenge:** Add a `Challenge` object to `challenges[]` in `lib/data/challenges.ts`. The challenge runner uses `new Function()` to eval JS — starter code must be JavaScript. The runner extracts the function name with a regex on `function funcName(`. Add the function name to the exports object inside `runUserCode()` in `ChallengeEditor.tsx`.

**New flashcard deck:** Add to the `decks` array in `app/games/flashcards/page.tsx`.

**New topic:** Add a `Topic` object to `topics[]` in `lib/data/topics.ts`. Dashboard and `/learn` page render dynamically from that array.

### Styling conventions
- Background: `bg-zinc-950` (body), `bg-zinc-900` (cards), `bg-zinc-800` (inputs)
- Each topic has `color`, `textColor`, `borderColor` properties for consistent theming
- Primary accent: cyan. Success: emerald. Error/security: red.
- Page containers: `p-8 max-w-Nxl`

### Client vs Server components
Pages with `useState`/`useEffect`/`localStorage` use `'use client'`. Monaco Editor is dynamically imported with `ssr: false`. Static data pages (resources, games hub) are server components.
THINGS TO ADD FROM USER:
Topics I’d add
Computer Science Core
Operating Systems
Processes vs. threads
Scheduling
Memory management
Virtual memory
File systems
Synchronization
Databases
SQL
Normalization
Indexes
Transactions (ACID)
NoSQL
Query optimization
Computer Architecture
CPU
Memory hierarchy
Cache
Binary
Assembly basics
Pipelining
Software Engineering
Design patterns
SOLID principles
UML
Git workflows
Agile
Testing

Programming
Instead of just fundamentals:
Object-Oriented Programming
Functional Programming
Concurrency
Multithreading
Async programming
Memory management
Recursion mastery
Dynamic Programming

Web Development
HTML/CSS
JavaScript
React
Node
REST APIs
GraphQL
Authentication
WebSockets

Cloud & DevOps
Very popular today.
Docker
Kubernetes
Linux
CI/CD
AWS
Azure
GCP
Terraform
Nginx

Artificial Intelligence
Huge interest from students.
Machine Learning
Neural Networks
Deep Learning
NLP
Computer Vision
Reinforcement Learning
Prompt Engineering
LLMs
AI Agents

Mobile Development
Android
iOS
Flutter
React Native

Cybersecurity
Expand it into:
Cryptography
Reverse Engineering
Malware Analysis
Pen Testing
Secure Coding
Digital Forensics
Web Security
CTF Preparation

Competitive Programming
Graph algorithms
Greedy
Backtracking
Segment Trees
Fenwick Trees
Union Find
Number Theory

Career
Resume reviews
Portfolio building
System Design
Behavioral interviews
Coding interview prep

Features that would make people keep coming back
Interactive quizzes
Instead of just reading.
Multiple choice
Drag-and-drop
Fill in the blank
Code prediction
Debug the code

