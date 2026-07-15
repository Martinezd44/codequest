# CodeQuest

A dark-themed, interactive programming education platform built with Next.js. Learn software engineering through structured lessons, coding challenges, projects, quizzes, and flashcards.

## What's Inside

- **20+ learning topics** — Fundamentals, DSA, JavaScript, React/Node, Web Dev, OS, Databases, Software Engineering, Cybersecurity, Cloud/DevOps, AI/ML, Computer Architecture, Competitive Programming, Mobile Dev, Low-Level Programming, Cybersecurity Advanced, and more
- **Coding challenges** — LeetCode-style problems with an in-browser Monaco editor and test runner
- **Projects** — 3 projects per topic (Easy / Medium / Hard) with step-by-step guidance
- **6-step learning path** — Lesson → Visualization → Quiz → Coding Exercises → Mini Project → Capstone
- **Games** — timed quiz mode and flip-card flashcards
- **XP progress system** — all progress tracked locally in the browser

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router)
- TypeScript
- Tailwind CSS v4
- Monaco Editor
- Framer Motion

## Running Locally

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/codequest.git
cd codequest

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

No environment variables or database setup required — all content is static TypeScript data files and progress is stored in `localStorage`.

## Project Structure

```
app/              # Next.js App Router pages
components/       # Shared UI components
lib/
  data/           # All lesson content, challenges, projects (flat TS files)
  progress.ts     # localStorage-based XP and progress tracking
  types.ts        # Shared TypeScript interfaces
```

## Contributing

Feel free to open issues or PRs to add lessons, fix bugs, or improve the UI.
