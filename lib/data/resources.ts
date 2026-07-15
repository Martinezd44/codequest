import type { ResourceCategory } from '../types';

export const resourceCategories: ResourceCategory[] = [
  {
    topic: 'Programming Fundamentals',
    icon: '⚡',
    color: 'text-blue-400',
    resources: [
      { title: 'Python.org Official Tutorial', url: 'https://docs.python.org/3/tutorial/', type: 'Article', description: 'The official Python tutorial — thorough and accurate.', free: true },
      { title: 'The Odin Project', url: 'https://www.theodinproject.com', type: 'Course', description: 'Free, project-based web development curriculum. Highly respected.', free: true },
      { title: 'CS50 by Harvard (Free)', url: 'https://cs50.harvard.edu/x/', type: 'Course', description: 'The best intro to computer science. Covers C, Python, SQL, and web dev.', free: true },
      { title: 'Automate the Boring Stuff with Python', url: 'https://automatetheboringstuff.com', type: 'Book', description: 'Practical Python for beginners. Entire book free online.', free: true },
      { title: 'JavaScript.info', url: 'https://javascript.info', type: 'Article', description: 'The most comprehensive modern JavaScript tutorial.', free: true },
    ],
  },
  {
    topic: 'Data Structures & Algorithms',
    icon: '🧠',
    color: 'text-purple-400',
    resources: [
      { title: 'LeetCode', url: 'https://leetcode.com', type: 'Practice', description: 'The standard platform for interview coding practice. Free tier has 2000+ problems.', free: true },
      { title: 'NeetCode.io', url: 'https://neetcode.io', type: 'Course', description: 'Curated LeetCode problems organized by pattern, with video explanations.', free: true },
      { title: 'Visualgo', url: 'https://visualgo.net', type: 'Tool', description: 'Visualize algorithms and data structures animating step-by-step.', free: true },
      { title: 'Big-O Cheat Sheet', url: 'https://www.bigocheatsheet.com', type: 'Article', description: 'Quick reference for time and space complexity of common algorithms.', free: true },
      { title: 'Grokking Algorithms (Book)', url: 'https://www.manning.com/books/grokking-algorithms', type: 'Book', description: 'Illustrated, beginner-friendly guide to algorithms. Highly recommended.', free: false },
    ],
  },
  {
    topic: 'Web Development',
    icon: '🌐',
    color: 'text-orange-400',
    resources: [
      { title: 'MDN Web Docs', url: 'https://developer.mozilla.org', type: 'Article', description: 'The authoritative reference for HTML, CSS, and JavaScript.', free: true },
      { title: 'Next.js Documentation', url: 'https://nextjs.org/docs', type: 'Article', description: 'Official docs for the React framework powering this very app.', free: true },
      { title: 'CSS Tricks', url: 'https://css-tricks.com', type: 'Article', description: 'Deep dives into CSS, flexbox, grid, and frontend techniques.', free: true },
      { title: 'Full Stack Open (Helsinki)', url: 'https://fullstackopen.com', type: 'Course', description: 'Free, university-level full-stack web development course. React, Node, GraphQL.', free: true },
      { title: 'React Official Docs', url: 'https://react.dev', type: 'Article', description: 'The official React documentation with interactive examples.', free: true },
      { title: 'Tailwind CSS Docs', url: 'https://tailwindcss.com/docs', type: 'Article', description: 'Reference for the utility-first CSS framework.', free: true },
    ],
  },
  {
    topic: 'Cybersecurity',
    icon: '🔒',
    color: 'text-red-400',
    resources: [
      { title: 'TryHackMe', url: 'https://tryhackme.com', type: 'Practice', description: 'Beginner-friendly, guided cybersecurity challenges in a browser. Start here.', free: true },
      { title: 'HackTheBox', url: 'https://www.hackthebox.com', type: 'Practice', description: 'More advanced CTF challenges. Good after TryHackMe basics.', free: true },
      { title: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/', type: 'Article', description: 'The definitive list of top 10 web application security risks.', free: true },
      { title: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security', type: 'Course', description: 'Free, lab-based web security training from the makers of Burp Suite.', free: true },
      { title: 'PicoCTF', url: 'https://picoctf.org', type: 'Practice', description: 'Beginner CTF challenges from Carnegie Mellon University. Great starting point.', free: true },
      { title: 'Cybrary', url: 'https://www.cybrary.it', type: 'Course', description: 'Free cybersecurity courses including ethical hacking fundamentals.', free: true },
    ],
  },
  {
    topic: 'Terminal & Command Line',
    icon: '>_',
    color: 'text-green-400',
    resources: [
      { title: 'Linux Command (free book)', url: 'https://linuxcommand.org/tlcl.php', type: 'Book', description: 'The Linux Command Line — comprehensive free book for shell mastery.', free: true },
      { title: 'Explain Shell', url: 'https://explainshell.com', type: 'Tool', description: 'Paste any shell command to get a visual explanation of every part.', free: true },
      { title: 'OverTheWire: Bandit', url: 'https://overthewire.org/wargames/bandit/', type: 'Practice', description: 'Learn Linux commands through a security wargame. Addictive.', free: true },
      { title: 'Git Official Book (Pro Git)', url: 'https://git-scm.com/book', type: 'Book', description: 'The complete, free book on Git by Scott Chacon.', free: true },
      { title: 'ShellCheck', url: 'https://www.shellcheck.net', type: 'Tool', description: 'Paste your shell scripts to find bugs and get suggestions.', free: true },
    ],
  },
  {
    topic: 'Networking',
    icon: '📡',
    color: 'text-yellow-400',
    resources: [
      { title: 'Computer Networking: A Top-Down Approach', url: 'https://gaia.cs.umass.edu/kurose_ross/', type: 'Book', description: 'The standard university textbook for networking. Free slides and resources online.', free: true },
      { title: 'Julia Evans — Networking Zines', url: 'https://wizardzines.com', type: 'Article', description: 'Fun, visual explanations of networking and Linux concepts.', free: true },
      { title: 'Cloudflare Learning Center', url: 'https://www.cloudflare.com/learning/', type: 'Article', description: 'Excellent articles on DNS, CDN, HTTP, DDoS, and security fundamentals.', free: true },
      { title: 'Wireshark Docs', url: 'https://www.wireshark.org/docs/', type: 'Tool', description: 'Learn to capture and analyze network packets with Wireshark.', free: true },
      { title: 'Professor Messer CompTIA Network+', url: 'https://www.professormesser.com/network-plus/', type: 'Video', description: 'Free video course covering everything for the Network+ certification.', free: true },
    ],
  },
  {
    topic: 'Game Development',
    icon: '🎮',
    color: 'text-pink-400',
    resources: [
      { title: 'Unity Learn', url: 'https://learn.unity.com', type: 'Course', description: 'Official Unity tutorials. Best place to start 3D/2D game dev with C#.', free: true },
      { title: 'Godot Engine Docs', url: 'https://docs.godotengine.org', type: 'Article', description: 'Godot is a free, open-source game engine with GDScript (Python-like). Excellent for beginners.', free: true },
      { title: 'CS50 Game Development (Harvard)', url: 'https://cs50.harvard.edu/games/', type: 'Course', description: 'Free Harvard course — build 12 games from scratch (Pong to Portal).', free: true },
      { title: 'Game Programming Patterns', url: 'https://gameprogrammingpatterns.com', type: 'Book', description: 'Free online book. Essential design patterns for game development.', free: true },
      { title: 'Phaser.io', url: 'https://phaser.io/learn', type: 'Course', description: 'JavaScript 2D game framework. Build browser games with JS/TypeScript.', free: true },
    ],
  },
  {
    topic: 'Job Preparation',
    icon: '💼',
    color: 'text-teal-400',
    resources: [
      { title: 'Blind 75 LeetCode Problems', url: 'https://neetcode.io/practice', type: 'Practice', description: 'The 75 most important LeetCode problems, curated by an ex-Facebook engineer.', free: true },
      { title: 'System Design Primer (GitHub)', url: 'https://github.com/donnemartin/system-design-primer', type: 'Article', description: '45k+ star GitHub repo. Comprehensive system design interview prep. Free.', free: true },
      { title: 'Tech Interview Handbook', url: 'https://www.techinterviewhandbook.org', type: 'Article', description: 'Complete guide: resume, behavioral, coding, system design interviews.', free: true },
      { title: 'Levels.fyi', url: 'https://www.levels.fyi', type: 'Tool', description: 'See real engineer salaries at tech companies. Know your worth.', free: true },
      { title: 'Pramp', url: 'https://www.pramp.com', type: 'Practice', description: 'Free mock technical interviews with other developers. Practice is key.', free: true },
      { title: 'Interview Cake', url: 'https://www.interviewcake.com', type: 'Practice', description: 'Guided coding interview practice with hints and detailed explanations.', free: false },
    ],
  },
];
