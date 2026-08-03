'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import type { Lesson, QuizQuestion } from '@/lib/types';
import CodeBlock from './CodeBlock';
import { getProjectsByTopic } from '@/lib/data/projects';

const ExercisePanel = dynamic(() => import('./ExercisePanel'), { ssr: false });

interface LessonViewerProps {
  lesson: Lesson;
  topicId: string;
  onComplete?: () => void;
  isCompleted?: boolean;
}

type Answer = number | string | string[] | null;

function initAnswer(q: QuizQuestion): Answer {
  if (q.type === 'fill_blank') return new Array(q.blanks.length).fill('');
  if (q.type === 'code_predict') return '';
  return null;
}
function isAnswered(q: QuizQuestion, a: Answer): boolean {
  if (q.type === 'fill_blank') return Array.isArray(a) && (a as string[]).every(s => s.trim() !== '');
  if (q.type === 'code_predict') return typeof a === 'string' && a.trim() !== '';
  return a !== null;
}
function isCorrect(q: QuizQuestion, a: Answer): boolean {
  if (q.type === 'fill_blank') {
    if (!Array.isArray(a)) return false;
    return q.blanks.every((expected, i) =>
      (a[i] ?? '').trim().toLowerCase() === expected.trim().toLowerCase()
    );
  }
  if (q.type === 'code_predict') return typeof a === 'string' && a.trim() === q.expected.trim();
  return a === q.correct;
}

// ── Visualization resources per topic ────────────────────────────────────────
const TOPIC_VISUALIZATIONS: Record<string, { title: string; url: string; description: string; icon: string }[]> = {
  fundamentals: [
    { title: 'Python Tutor', url: 'https://pythontutor.com', icon: '🐍', description: 'Step through code line-by-line and watch variables change in real time. Supports Python, JS, Java, C.' },
    { title: 'Loupe (Event Loop)', url: 'https://latentflip.com/loupe', icon: '🔄', description: 'Visualize the JavaScript call stack, event queue, and Web APIs in real time.' },
    { title: 'RegExr', url: 'https://regexr.com', icon: '🔍', description: 'Build and test regular expressions interactively with real-time matching and explanations.' },
  ],
  dsa: [
    { title: 'VisuAlgo', url: 'https://visualgo.net', icon: '📊', description: 'Animate every major algorithm and data structure: sorting, graphs, trees, heaps, and more.' },
    { title: 'UCSF Data Structure Visualizations', url: 'https://www.cs.usfca.edu/~galles/visualization/Algorithms.html', icon: '🌲', description: 'Step-by-step animations of AVL trees, B-trees, heaps, hashing, and graph algorithms.' },
    { title: 'Algorithm Visualizer', url: 'https://algorithm-visualizer.org', icon: '▶️', description: 'Run and visualize algorithm pseudocode alongside animated diagrams.' },
  ],
  javascript: [
    { title: 'JS Visualizer 9000', url: 'https://www.jsv9000.app', icon: '⚙️', description: 'Visualize the JS event loop, microtask queue, and macrotask queue step by step.' },
    { title: 'Python Tutor (JS mode)', url: 'https://pythontutor.com/javascript.html', icon: '🔬', description: 'Step through JavaScript execution with a live scope/heap visualizer.' },
    { title: 'Loupe', url: 'https://latentflip.com/loupe', icon: '🔄', description: 'See how async callbacks, setTimeout, and fetch interact with the call stack.' },
  ],
  'react-node': [
    { title: 'React DevTools', url: 'https://react.dev/learn/react-developer-tools', icon: '⚛️', description: 'Install the browser extension to inspect component trees, state, and props live.' },
    { title: 'Node.js Docs', url: 'https://nodejs.org/en/docs', icon: '🟢', description: 'Official Node.js documentation with interactive examples for streams, events, and modules.' },
    { title: 'JWT.io Debugger', url: 'https://jwt.io', icon: '🔑', description: 'Paste any JWT token to decode and inspect its header, payload, and verify its signature.' },
  ],
  webdev: [
    { title: 'Flexbox Froggy', url: 'https://flexboxfroggy.com', icon: '🐸', description: 'Learn CSS flexbox by solving 24 interactive puzzles — the best way to internalize flex properties.' },
    { title: 'CSS Grid Garden', url: 'https://cssgridgarden.com', icon: '🥕', description: 'Learn CSS Grid by growing a garden — 28 interactive levels from basic to advanced.' },
    { title: 'Can I Use', url: 'https://caniuse.com', icon: '✅', description: 'Check browser support for any CSS or JS feature before using it in production.' },
  ],
  'operating-systems': [
    { title: 'OS Dev Wiki', url: 'https://wiki.osdev.org', icon: '🖥️', description: 'Deep-dive reference for OS internals: memory management, scheduling, file systems, and more.' },
    { title: 'Python Tutor', url: 'https://pythontutor.com', icon: '🧵', description: 'Visualize thread execution and shared memory to understand race conditions.' },
    { title: 'VisuAlgo (Linked List)', url: 'https://visualgo.net/en/list', icon: '📋', description: 'See how kernel linked lists are used for process and memory management.' },
  ],
  databases: [
    { title: 'SQL Zoo', url: 'https://sqlzoo.net', icon: '🐘', description: 'Run real SQL queries in your browser against live databases. Best interactive SQL tutorial.' },
    { title: 'DB Diagram', url: 'https://dbdiagram.io', icon: '🗂️', description: 'Design and visualize relational database schemas with a simple DSL. Free and browser-based.' },
    { title: 'Explain.dalibo', url: 'https://explain.dalibo.com', icon: '📈', description: 'Paste a PostgreSQL EXPLAIN ANALYZE output and get a visual query plan breakdown.' },
  ],
  'software-engineering': [
    { title: 'Refactoring Guru', url: 'https://refactoring.guru/design-patterns', icon: '🏗️', description: 'Illustrated explanations and code examples for all 23 Gang of Four design patterns.' },
    { title: 'VisuAlgo (Sorting)', url: 'https://visualgo.net/en/sorting', icon: '🔢', description: 'Compare algorithm performance visually — essential for understanding Big O in practice.' },
    { title: 'Git Branching', url: 'https://learngitbranching.js.org', icon: '🌿', description: 'Interactive visual sandbox for learning git branching, merging, rebasing, and cherry-picking.' },
  ],
  cybersecurity: [
    { title: 'TryHackMe', url: 'https://tryhackme.com', icon: '🛡️', description: 'Browser-based labs for hands-on security practice. Free tier has 100+ rooms.' },
    { title: 'CyberChef', url: 'https://gchq.github.io/CyberChef', icon: '🔐', description: 'Swiss Army knife for encoding, decoding, hashing, and analyzing data in the browser.' },
    { title: 'Regex101', url: 'https://regex101.com', icon: '🔍', description: 'Build and test regex patterns — useful for log analysis, input validation, and security filters.' },
  ],
  'cloud-devops': [
    { title: 'Play with Docker', url: 'https://labs.play-with-docker.com', icon: '🐳', description: 'Free 4-hour Docker playground in the browser. Pull images, run containers, build networks.' },
    { title: 'Kubernetes Playground', url: 'https://killercoda.com/playgrounds/scenario/kubernetes', icon: '☸️', description: 'Free browser-based Kubernetes cluster. Run kubectl commands without any local setup.' },
    { title: 'Git Branching', url: 'https://learngitbranching.js.org', icon: '🌿', description: 'Master git workflows used in CI/CD pipelines: feature branches, rebasing, tags.' },
  ],
  'ai-ml': [
    { title: 'TensorFlow Playground', url: 'https://playground.tensorflow.org', icon: '🧠', description: 'Interactively train a neural network in your browser. Adjust layers, neurons, and learning rate live.' },
    { title: 'Distill.pub', url: 'https://distill.pub', icon: '📐', description: 'Interactive, research-quality visualizations of attention, feature visualization, and more.' },
    { title: 'Embedding Projector', url: 'https://projector.tensorflow.org', icon: '🌌', description: 'Visualize high-dimensional word embeddings in 3D using PCA or t-SNE.' },
  ],
  'computer-architecture': [
    { title: 'CPU Land', url: 'https://cpu.land', icon: '⚙️', description: 'Interactive guide to what actually happens inside your CPU when a program runs.' },
    { title: 'VisuAlgo (Bit Manipulation)', url: 'https://visualgo.net/en/bitmask', icon: '🔢', description: 'Visual walkthrough of bitmask operations used in low-level programming.' },
    { title: 'Compiler Explorer', url: 'https://godbolt.org', icon: '🏗️', description: 'See the assembly your C/C++/Rust code compiles to — in real time as you type.' },
  ],
  terminal: [
    { title: 'Explain Shell', url: 'https://explainshell.com', icon: '💬', description: 'Paste any shell command and get an explanation of every flag and argument.' },
    { title: 'tldr Pages', url: 'https://tldr.sh', icon: '📄', description: 'Simplified, community-maintained man pages with practical examples for 100s of commands.' },
    { title: 'RegExr', url: 'https://regexr.com', icon: '🔍', description: 'Essential for mastering grep, sed, and awk regex patterns used in shell scripting.' },
  ],
  networking: [
    { title: 'Wireshark', url: 'https://www.wireshark.org/download.html', icon: '📡', description: 'The industry-standard packet analyzer. Capture live traffic or open sample captures to see every byte of every protocol.' },
    { title: 'Subnet Calculator', url: 'https://www.subnet-calculator.com', icon: '🔢', description: 'Visualize how subnetting divides IP ranges — see network/host bit boundaries instantly.' },
    { title: 'HTTP Toolkit', url: 'https://httptoolkit.tech', icon: '🌐', description: 'Intercept and inspect HTTP/HTTPS traffic from your own apps in real time. Free and open source.' },
    { title: 'Cisco Packet Tracer', url: 'https://www.netacad.com/courses/packet-tracer', icon: '🖧', description: 'Free network simulation tool from Cisco. Build virtual networks with routers, switches, and PCs — see routing in action.' },
  ],
  gamedev: [
    { title: 'JS Paint (Canvas API sandbox)', url: 'https://jspaint.app', icon: '🎨', description: 'A full MS Paint clone built with the Canvas API — open DevTools and inspect how it uses ctx methods in real time.' },
    { title: 'Phaser 3 Examples', url: 'https://phaser.io/examples', icon: '🎮', description: 'Hundreds of live, editable Canvas game examples: physics, tilemaps, sprites, cameras, input, and more.' },
    { title: 'CS50 Game Dev', url: 'https://cs50.harvard.edu/games', icon: '🎓', description: 'Free Harvard course with video lectures and source code for 12 classic game implementations in Lua, C#, and JS.' },
    { title: 'MDN Canvas Tutorial', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial', icon: '📖', description: 'The official Canvas API tutorial — every drawing method, transformations, animation, and pixel manipulation.' },
  ],
  jobprep: [
    { title: 'LeetCode', url: 'https://leetcode.com', icon: '🧩', description: 'The industry standard for coding interview prep. Start with the Blind 75 list.' },
    { title: 'Levels.fyi', url: 'https://www.levels.fyi', icon: '💰', description: 'Real compensation data from engineers at top companies. Know your worth.' },
    { title: 'Interview.io', url: 'https://interviewing.io', icon: '🎙️', description: 'Practice real technical interviews anonymously with engineers from top companies.' },
  ],
  'competitive-programming': [
    { title: 'VisuAlgo', url: 'https://visualgo.net', icon: '📊', description: 'Animate every algorithm used in competitive programming: DP tables, segment trees, graph traversals.' },
    { title: 'Codeforces', url: 'https://codeforces.com', icon: '🏆', description: 'The most active competitive programming platform. Start with Div. 3 contests.' },
    { title: 'CP Algorithms', url: 'https://cp-algorithms.com', icon: '📐', description: 'In-depth explanations and implementations of every major competitive programming algorithm.' },
  ],
  'low-level': [
    { title: 'Compiler Explorer (godbolt.org)', url: 'https://godbolt.org', icon: '🔬', description: 'Write C and see the assembly output in real time. Click any C line to highlight the corresponding assembly — the best tool for learning how C compiles.' },
    { title: 'Python Tutor (C mode)', url: 'https://pythontutor.com/c.html', icon: '🧠', description: 'Step through C code execution visually — watch the stack, heap, and pointers change at each line.' },
    { title: 'Explain Shell', url: 'https://explainshell.com', icon: '💬', description: 'Paste any gcc or gdb command and get a plain-English breakdown of every flag and argument.' },
    { title: 'CS:APP Virtual Labs', url: 'https://csapp.cs.cmu.edu/3e/labs.html', icon: '🏗️', description: 'CMU\'s Computer Systems labs — includes a malloc lab, shell lab, and bomb lab used in top CS programs.' },
  ],
  'mobile-dev': [
    { title: 'Flutter Widget of the Week', url: 'https://www.youtube.com/playlist?list=PLjxrf2q8roU23XGwz3Km7sQZFTdB996iG', icon: '📱', description: 'Short YouTube videos (1–2 min each) showing every Flutter widget in action — the best Flutter visual reference.' },
    { title: 'React Native Directory', url: 'https://reactnative.directory', icon: '⚛️', description: 'Browse every React Native library with compatibility info, install instructions, and live demos.' },
    { title: 'Expo Snack', url: 'https://snack.expo.dev', icon: '🍿', description: 'Write and run React Native code in the browser instantly — share demos with a link, no setup needed.' },
    { title: 'DartPad', url: 'https://dartpad.dev', icon: '🎯', description: 'Official browser-based Dart and Flutter playground. Run Flutter widgets and Dart code instantly.' },
  ],
  'cybersecurity-advanced': [
    { title: 'CyberChef', url: 'https://gchq.github.io/CyberChef', icon: '🔐', description: 'Browser-based "Swiss Army knife" for encoding, encryption, hashing, and data analysis — drag-and-drop crypto operations.' },
    { title: 'picoCTF Practice Arena', url: 'https://picoctf.org/practice', icon: '🚩', description: 'Free CTF challenges from Carnegie Mellon covering cryptography, reverse engineering, forensics, and web exploitation.' },
    { title: 'Ghidra (NSA Reverse Engineering Tool)', url: 'https://ghidra-sre.org', icon: '🔍', description: 'Free, open-source disassembler and decompiler from the NSA. The industry-standard tool for reverse engineering binaries.' },
    { title: 'CryptoPals Crypto Challenges', url: 'https://cryptopals.com', icon: '🧩', description: 'Hands-on crypto challenges that teach you to break real ciphers — the best way to learn cryptography by attacking it.' },
  ],
};

const DEFAULT_VISUALIZATIONS = [
  { title: 'Python Tutor', url: 'https://pythontutor.com', icon: '🔬', description: 'Step through code execution visually — great for any programming topic.' },
  { title: 'VisuAlgo', url: 'https://visualgo.net', icon: '📊', description: 'Algorithm and data structure animations.' },
];

// ── Step config ───────────────────────────────────────────────────────────────
const STEPS = [
  { label: 'Lesson', icon: '📖', shortLabel: 'Lesson' },
  { label: 'Visualize', icon: '🔭', shortLabel: 'Visualize' },
  { label: 'Quiz', icon: '🧠', shortLabel: 'Quiz' },
  { label: 'Practice', icon: '💻', shortLabel: 'Practice' },
  { label: 'Mini Project', icon: '🔨', shortLabel: 'Mini Project' },
  { label: 'Capstone', icon: '🏆', shortLabel: 'Capstone' },
];

export default function LessonViewer({ lesson, topicId, onComplete, isCompleted }: LessonViewerProps) {
  const [step, setStep] = useState(0);
  const [doneSteps, setDoneSteps] = useState<Set<number>>(new Set());

  // Quiz state
  const [answers, setAnswers] = useState<Answer[]>(() => lesson.quiz.map(initAnswer));
  const [submitted, setSubmitted] = useState(false);
  const quizScore = submitted ? answers.filter((a, i) => isCorrect(lesson.quiz[i], a)).length : 0;
  const allAnswered = answers.every((a, i) => isAnswered(lesson.quiz[i], a));

  function setAnswer(qi: number, value: Answer) {
    if (submitted) return;
    const next = [...answers];
    next[qi] = value;
    setAnswers(next);
  }

  function completeStep(s: number) {
    setDoneSteps(prev => new Set([...prev, s]));
    if (s < STEPS.length - 1) setStep(s + 1);
  }

  const vizResources = TOPIC_VISUALIZATIONS[topicId] ?? DEFAULT_VISUALIZATIONS;
  const topicProjects = getProjectsByTopic(topicId);
  const miniProject = topicProjects.find(p => p.difficulty === 'Easy') ?? topicProjects[0];
  const capstoneProject = topicProjects.find(p => p.difficulty === 'Hard') ?? topicProjects[topicProjects.length - 1];

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 text-sm text-zinc-400 mb-1">
          <span>{lesson.duration}</span>
          {isCompleted && <span className="text-emerald-400 font-medium">✓ Completed</span>}
        </div>
        <h1 className="text-2xl font-bold text-white">{lesson.title}</h1>
      </div>

      {/* Step Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center gap-0">
          {STEPS.map((s, i) => {
            const isActive = step === i;
            const isDone = doneSteps.has(i);
            const isAccessible = i === 0 || doneSteps.has(i - 1) || isDone || i <= step;
            return (
              <button
                key={i}
                onClick={() => isAccessible && setStep(i)}
                disabled={!isAccessible}
                className={`flex-1 flex flex-col items-center gap-1 py-2 px-1 border-b-2 transition-all text-xs font-medium
                  ${isActive
                    ? 'border-cyan-400 text-cyan-400'
                    : isDone
                    ? 'border-emerald-500 text-emerald-400 hover:border-emerald-400 cursor-pointer'
                    : isAccessible
                    ? 'border-zinc-700 text-zinc-400 hover:border-zinc-500 cursor-pointer'
                    : 'border-zinc-800 text-zinc-600 cursor-not-allowed'
                  }`}
              >
                <span className="text-base">
                  {isDone && !isActive ? '✓' : s.icon}
                </span>
                <span className="hidden sm:block">{s.shortLabel}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-1 text-xs text-zinc-500 text-right">
          Step {step + 1} of {STEPS.length}
        </div>
      </div>

      {/* ── STEP 0: FULL LESSON ─────────────────────────────────────────────── */}
      {step === 0 && (
        <div>
          <div className="space-y-4">
            {lesson.sections.map((section, i) => {
              if (section.type === 'text') {
                return <p key={i} className="text-zinc-300 leading-relaxed">{section.content}</p>;
              }
              if (section.type === 'code') {
                return <CodeBlock key={i} code={section.content ?? ''} language={section.language} title={section.title} />;
              }
              if (section.type === 'tip') {
                return (
                  <div key={i} className="bg-cyan-500/5 border border-cyan-500/20 rounded-lg p-4 flex items-start gap-3">
                    <span className="text-cyan-400 text-lg flex-shrink-0">💡</span>
                    <div>
                      {section.title && <div className="text-cyan-400 font-semibold text-sm mb-1">{section.title}</div>}
                      <p className="text-zinc-300 text-sm leading-relaxed">{section.content}</p>
                    </div>
                  </div>
                );
              }
              if (section.type === 'warning') {
                return (
                  <div key={i} className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4 flex items-start gap-3">
                    <span className="text-yellow-400 text-lg flex-shrink-0">⚠️</span>
                    <div>
                      {section.title && <div className="text-yellow-400 font-semibold text-sm mb-1">{section.title}</div>}
                      <p className="text-zinc-300 text-sm leading-relaxed">{section.content}</p>
                    </div>
                  </div>
                );
              }
              if (section.type === 'keypoints' && section.items) {
                return (
                  <div key={i} className="bg-zinc-800/50 border border-zinc-700 rounded-lg p-5">
                    <div className="text-white font-semibold mb-3 flex items-center gap-2">
                      <span>🔑</span>
                      {section.title ?? 'Key Takeaways'}
                    </div>
                    <ul className="space-y-2">
                      {section.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-zinc-300">
                          <span className="text-cyan-400 mt-0.5 flex-shrink-0">→</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }
              return null;
            })}
          </div>

          <div className="mt-8 flex justify-end">
            <button
              onClick={() => completeStep(0)}
              className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              I&apos;ve read this → Visualize it
            </button>
          </div>
        </div>
      )}

      {/* ── STEP 1: INTERACTIVE VISUALIZATION ─────────────────────────────── */}
      {step === 1 && (
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white mb-1">See It In Action</h2>
            <p className="text-zinc-400 text-sm">
              Open one or more of these tools and play around with the concepts from this lesson before continuing.
            </p>
          </div>

          <div className="space-y-3 mb-8">
            {vizResources.map((v, i) => (
              <a
                key={i}
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-xl p-4 transition-all group"
              >
                <span className="text-3xl flex-shrink-0">{v.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-white font-semibold group-hover:text-cyan-400 transition-colors">{v.title}</span>
                    <span className="text-zinc-600 text-xs">↗</span>
                  </div>
                  <p className="text-zinc-400 text-sm">{v.description}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-5 mb-8">
            <div className="text-white font-semibold mb-3">Before continuing, make sure you can:</div>
            <ul className="space-y-2">
              {lesson.sections
                .filter(s => s.type === 'keypoints' && s.items)
                .flatMap(s => s.items ?? [])
                .slice(0, 4)
                .map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                    <span className="text-zinc-500 mt-0.5 flex-shrink-0">□</span>
                    {item}
                  </li>
                ))}
              {lesson.sections.filter(s => s.type === 'keypoints').length === 0 && (
                <li className="text-sm text-zinc-400">Explain the core concepts from this lesson in plain English</li>
              )}
            </ul>
          </div>

          <div className="flex justify-between">
            <button onClick={() => setStep(0)} className="text-zinc-400 hover:text-zinc-200 text-sm transition-colors">
              ← Back to Lesson
            </button>
            <button
              onClick={() => completeStep(1)}
              className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
            >
              Done Exploring → Take Quiz
            </button>
          </div>
        </div>
      )}

      {/* ── STEP 2: QUIZ ─────────────────────────────────────────────────────── */}
      {step === 2 && (
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white mb-1">Knowledge Check</h2>
            <p className="text-zinc-400 text-sm">{lesson.quiz.length} question{lesson.quiz.length !== 1 ? 's' : ''} — answer all to continue.</p>
          </div>

          {lesson.quiz.length === 0 ? (
            <div className="text-center py-12 text-zinc-500">
              <div className="text-4xl mb-3">🧠</div>
              <p>No quiz for this lesson yet.</p>
              <button
                onClick={() => completeStep(2)}
                className="mt-4 bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
              >
                Continue to Practice →
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-6">
                {lesson.quiz.map((q, qi) => (
                  <QuizQuestionRenderer
                    key={qi}
                    question={q}
                    index={qi}
                    answer={answers[qi]}
                    submitted={submitted}
                    onAnswer={(val) => setAnswer(qi, val)}
                  />
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 flex-wrap">
                <button onClick={() => setStep(1)} className="text-zinc-400 hover:text-zinc-200 text-sm transition-colors">
                  ← Back
                </button>
                {!submitted ? (
                  <button
                    onClick={() => setSubmitted(true)}
                    disabled={!allAnswered}
                    className="bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 disabled:cursor-not-allowed text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
                  >
                    Submit Answers
                  </button>
                ) : (
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="bg-zinc-800 rounded-lg px-4 py-2 text-sm">
                      <span className={quizScore === lesson.quiz.length ? 'text-emerald-400 font-bold' : 'text-white font-bold'}>
                        {quizScore}/{lesson.quiz.length}
                      </span>
                      <span className="text-zinc-400"> correct{quizScore === lesson.quiz.length ? ' — Perfect!' : ''}</span>
                    </div>
                    <button
                      onClick={() => completeStep(2)}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
                    >
                      Continue to Practice →
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* ── STEP 3: CODING EXERCISES ─────────────────────────────────────────── */}
      {step === 3 && (
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white mb-1">Coding Exercises</h2>
            <p className="text-zinc-400 text-sm">Apply what you learned. Write and run code against real test cases.</p>
          </div>

          {lesson.exercises.length === 0 ? (
            <div className="text-center py-12 text-zinc-500">
              <div className="text-4xl mb-3">💻</div>
              <p>No coding exercises for this lesson.</p>
              <button
                onClick={() => completeStep(3)}
                className="mt-4 bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
              >
                Continue to Mini Project →
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {lesson.exercises.map((ex, i) => (
                  <ExercisePanel key={ex.id} exercise={ex} index={i} />
                ))}
              </div>
              <div className="mt-8 flex items-center justify-between">
                <button onClick={() => setStep(2)} className="text-zinc-400 hover:text-zinc-200 text-sm transition-colors">
                  ← Back to Quiz
                </button>
                <button
                  onClick={() => completeStep(3)}
                  className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
                >
                  Continue to Mini Project →
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* ── STEP 4: MINI PROJECT ─────────────────────────────────────────────── */}
      {step === 4 && (
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white mb-1">Mini Project</h2>
            <p className="text-zinc-400 text-sm">Build something small to cement what you just practiced.</p>
          </div>

          {miniProject ? (
            <div className="bg-zinc-900 border border-emerald-500/30 rounded-xl p-6 mb-6">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <span className="text-xs bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-medium">
                    {miniProject.difficulty}
                  </span>
                  <h3 className="text-white font-bold text-lg mt-2">{miniProject.title}</h3>
                </div>
                <span className="text-zinc-500 text-sm flex-shrink-0">{miniProject.estimatedTime}</span>
              </div>
              <p className="text-zinc-300 text-sm mb-4">{miniProject.description}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {miniProject.skills.map(s => (
                  <span key={s} className="text-xs bg-zinc-800 text-zinc-400 border border-zinc-700 px-2 py-0.5 rounded">{s}</span>
                ))}
              </div>
              <Link
                href={`/projects/${miniProject.id}`}
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
              >
                View Full Project Guide →
              </Link>
            </div>
          ) : (
            <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-6 mb-6">
              <p className="text-zinc-400 text-sm">Choose a small project from the <Link href="/projects" className="text-cyan-400 hover:underline">Projects page</Link> to practice this topic.</p>
            </div>
          )}

          <div className="flex items-center justify-between">
            <button onClick={() => setStep(3)} className="text-zinc-400 hover:text-zinc-200 text-sm transition-colors">
              ← Back to Practice
            </button>
            <button
              onClick={() => completeStep(4)}
              className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
            >
              Continue to Capstone →
            </button>
          </div>
        </div>
      )}

      {/* ── STEP 5: CAPSTONE PROJECT ──────────────────────────────────────────── */}
      {step === 5 && (
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white mb-1">Capstone Project</h2>
            <p className="text-zinc-400 text-sm">The ultimate challenge — put everything together in one ambitious build.</p>
          </div>

          {capstoneProject ? (
            <div className="bg-zinc-900 border border-amber-500/30 rounded-xl p-6 mb-6">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <span className="text-xs bg-red-500/20 text-red-400 border border-red-500/30 px-2 py-0.5 rounded-full font-medium">
                    {capstoneProject.difficulty}
                  </span>
                  <h3 className="text-white font-bold text-lg mt-2">{capstoneProject.title}</h3>
                </div>
                <span className="text-zinc-500 text-sm flex-shrink-0">{capstoneProject.estimatedTime}</span>
              </div>
              <p className="text-zinc-300 text-sm mb-4">{capstoneProject.description}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {capstoneProject.skills.map(s => (
                  <span key={s} className="text-xs bg-zinc-800 text-zinc-400 border border-zinc-700 px-2 py-0.5 rounded">{s}</span>
                ))}
              </div>
              <Link
                href={`/projects/${capstoneProject.id}`}
                className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
              >
                View Full Project Guide →
              </Link>
            </div>
          ) : (
            <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-6 mb-6">
              <p className="text-zinc-400 text-sm">Choose a challenging project from the <Link href="/projects" className="text-cyan-400 hover:underline">Projects page</Link> to put it all together.</p>
            </div>
          )}

          <div className="bg-zinc-800/50 border border-zinc-700 rounded-xl p-5 mb-6">
            <div className="text-white font-semibold mb-3">You have completed this lesson. You covered:</div>
            <ul className="space-y-1.5">
              {lesson.sections
                .filter(s => s.type === 'keypoints' && s.items)
                .flatMap(s => s.items ?? [])
                .slice(0, 5)
                .map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                    <span className="text-emerald-400 mt-0.5 flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
            </ul>
          </div>

          <div className="flex items-center justify-between">
            <button onClick={() => setStep(4)} className="text-zinc-400 hover:text-zinc-200 text-sm transition-colors">
              ← Back
            </button>
            {!isCompleted && onComplete ? (
              <button
                onClick={() => { completeStep(5); onComplete(); }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-lg font-semibold transition-colors flex items-center gap-2"
              >
                Mark Lesson Complete ✓
              </button>
            ) : (
              <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-sm">✓</span>
                Lesson Complete
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Quiz Question Renderer (unchanged) ────────────────────────────────────────
interface QuizQuestionRendererProps {
  question: QuizQuestion;
  index: number;
  answer: Answer;
  submitted: boolean;
  onAnswer: (val: Answer) => void;
}

function QuizQuestionRenderer({ question: q, index: qi, answer, submitted, onAnswer }: QuizQuestionRendererProps) {
  const correct = submitted ? isCorrect(q, answer) : null;
  const resultBadge = submitted
    ? correct
      ? <span className="text-xs text-emerald-400 font-semibold">✓ Correct</span>
      : <span className="text-xs text-red-400 font-semibold">✗ Incorrect</span>
    : null;

  if (q.type === 'fill_blank') {
    const blanksAnswer = (Array.isArray(answer) ? answer : []) as string[];
    const parts = q.question.split('[BLANK]');
    return (
      <div className="bg-zinc-800/50 rounded-lg p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <p className="text-white font-medium">{qi + 1}. Fill in the blanks</p>
          {resultBadge}
        </div>
        <div className="flex flex-wrap items-center gap-1 text-zinc-300 text-sm mb-4">
          {parts.map((part, pi) => (
            <span key={pi} className="flex items-center gap-1 flex-wrap">
              <span>{part}</span>
              {pi < parts.length - 1 && (
                <input
                  type="text"
                  value={blanksAnswer[pi] ?? ''}
                  disabled={submitted}
                  onChange={e => {
                    const next = [...blanksAnswer];
                    next[pi] = e.target.value;
                    onAnswer(next);
                  }}
                  className={`inline-block w-28 px-2 py-0.5 rounded border text-sm font-mono text-center
                    ${submitted
                      ? (blanksAnswer[pi] ?? '').trim().toLowerCase() === (q.blanks[pi] ?? '').trim().toLowerCase()
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300'
                        : 'border-red-500 bg-red-500/10 text-red-300'
                      : 'border-zinc-600 bg-zinc-900 text-white focus:border-cyan-500 outline-none'
                    }`}
                />
              )}
            </span>
          ))}
        </div>
        {submitted && (
          <div className="text-sm text-zinc-400 bg-zinc-900 rounded p-3">
            <span className="text-white font-medium">Answers: </span>{q.blanks.join(', ')}
            <span className="block mt-1"><span className="text-white font-medium">Explanation: </span>{q.explanation}</span>
          </div>
        )}
      </div>
    );
  }

  if (q.type === 'code_predict') {
    return (
      <div className="bg-zinc-800/50 rounded-lg p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <p className="text-white font-medium">{qi + 1}. {q.question}</p>
          {resultBadge}
        </div>
        <pre className="bg-zinc-950 border border-zinc-700 rounded p-3 text-sm font-mono text-zinc-300 mb-3 overflow-x-auto whitespace-pre">
          {q.code}
        </pre>
        <label className="block text-zinc-400 text-xs mb-1">What is the output?</label>
        <textarea
          rows={2}
          value={typeof answer === 'string' ? answer : ''}
          disabled={submitted}
          onChange={e => onAnswer(e.target.value)}
          placeholder="Type the exact output..."
          className={`w-full px-3 py-2 rounded border text-sm font-mono resize-none
            ${submitted
              ? correct
                ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300'
                : 'border-red-500 bg-red-500/10 text-red-300'
              : 'border-zinc-600 bg-zinc-900 text-white focus:border-cyan-500 outline-none'
            }`}
        />
        {submitted && (
          <div className="mt-3 text-sm text-zinc-400 bg-zinc-900 rounded p-3">
            <span className="text-white font-medium">Expected: </span>
            <code className="text-emerald-300">{q.expected}</code>
            <span className="block mt-1"><span className="text-white font-medium">Explanation: </span>{q.explanation}</span>
          </div>
        )}
      </div>
    );
  }

  if (q.type === 'debug') {
    return (
      <div className="bg-zinc-800/50 rounded-lg p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <p className="text-white font-medium">{qi + 1}. {q.question}</p>
          {resultBadge}
        </div>
        <pre className="bg-zinc-950 border border-red-500/20 rounded p-3 text-sm font-mono text-zinc-300 mb-4 overflow-x-auto whitespace-pre">
          {q.code}
        </pre>
        <div className="space-y-2">
          {q.options.map((opt, oi) => {
            let cls = 'border-zinc-700 text-zinc-300 hover:border-zinc-500';
            if (submitted) {
              if (oi === q.correct) cls = 'border-emerald-500 bg-emerald-500/10 text-emerald-300';
              else if (oi === answer && answer !== q.correct) cls = 'border-red-500 bg-red-500/10 text-red-300';
              else cls = 'border-zinc-700 text-zinc-500';
            } else if (answer === oi) {
              cls = 'border-cyan-500 bg-cyan-500/10 text-cyan-300';
            }
            return (
              <button key={oi} onClick={() => onAnswer(oi)}
                className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-colors ${cls}`}>
                {opt}
              </button>
            );
          })}
        </div>
        {submitted && (
          <div className="mt-3 text-sm text-zinc-400 bg-zinc-900 rounded p-3">
            <span className="text-white font-medium">Explanation: </span>{q.explanation}
          </div>
        )}
      </div>
    );
  }

  // Default: multiple choice
  return (
    <div className="bg-zinc-800/50 rounded-lg p-5">
      <div className="flex items-start justify-between gap-2 mb-3">
        <p className="text-white font-medium">{qi + 1}. {q.question}</p>
        {resultBadge}
      </div>
      <div className="space-y-2">
        {q.options.map((opt, oi) => {
          let cls = 'border-zinc-700 text-zinc-300 hover:border-zinc-500';
          if (submitted) {
            if (oi === q.correct) cls = 'border-emerald-500 bg-emerald-500/10 text-emerald-300';
            else if (oi === answer && answer !== q.correct) cls = 'border-red-500 bg-red-500/10 text-red-300';
            else cls = 'border-zinc-700 text-zinc-500';
          } else if (answer === oi) {
            cls = 'border-cyan-500 bg-cyan-500/10 text-cyan-300';
          }
          return (
            <button key={oi} onClick={() => onAnswer(oi)}
              className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-colors ${cls}`}>
              {opt}
            </button>
          );
        })}
      </div>
      {submitted && (
        <div className="mt-3 text-sm text-zinc-400 bg-zinc-900 rounded p-3">
          <span className="text-white font-medium">Explanation: </span>{q.explanation}
        </div>
      )}
    </div>
  );
}
