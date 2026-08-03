import type { Topic } from '../../types';
import { terminalExtraLessons } from './terminal-expanded';

export const terminalTopic: Topic = {
  id: 'terminal',
  title: 'Terminal & Command Line',
  description: 'Master the terminal — navigate filesystems, write scripts, and work like a real engineer.',
  icon: '>_',
  color: 'bg-green-500/10',
  textColor: 'text-green-400',
  borderColor: 'border-green-500/30',
  difficulty: 'Beginner',
  tags: ['Bash', 'Linux', 'Shell', 'Git', 'Processes', 'SSH', 'awk', 'Permissions', 'Dotfiles'],
  lessons: [
    {
      id: 'term-1',
      title: 'Navigating the Filesystem',
      duration: '25 min',
      sections: [
        { type: 'text', content: 'The terminal (also called shell, command line, or CLI) is a text-based interface for your operating system. It\'s not just for hackers in movies — every professional developer spends significant time in the terminal. Servers don\'t have graphical interfaces; DevOps, cloud, and backend work are entirely command-line driven. Learning the terminal makes you orders of magnitude more productive.' },
        { type: 'text', content: 'The Linux/macOS filesystem is organized as a tree starting from the root directory /. Every file and directory on the system lives somewhere under this root. Understanding this tree structure is fundamental — once you do, every CLI tool makes sense.' },
        {
          type: 'code', language: 'bash', title: 'Filesystem navigation essentials',
          content: `# ── WHERE AM I? ──────────────────────────────────
pwd              # Print Working Directory — shows full current path
# /home/fanny/projects

# ── WHAT'S HERE? ─────────────────────────────────
ls               # list contents (basic)
ls -l            # long format: permissions, owner, size, date
ls -la           # include hidden files (names starting with .)
ls -lh           # human-readable sizes (KB, MB, GB)
ls -lt           # sorted by modification time (newest first)
ls ~/Documents   # list a specific directory without navigating to it

# ── MOVING AROUND ────────────────────────────────
cd Documents             # relative path — from current location
cd /home/fanny/Documents # absolute path — from root
cd ..                    # parent directory
cd ../..                 # two levels up
cd ~                     # home directory (shorthand)
cd -                     # previous directory (toggle back and forth!)

# ── PATH TYPES ───────────────────────────────────
# Absolute: always starts with /
/usr/local/bin/python3

# Relative: starts from current directory
./scripts/setup.sh       # . = current directory
../other-project/main.py # go up, then into other-project

# ── SPECIAL DIRECTORIES ──────────────────────────
/           # root of entire filesystem
~           # your home directory (/home/fanny)
.           # current directory
..          # parent directory

# ── CREATING STRUCTURE ───────────────────────────
mkdir my-project                    # create directory
mkdir -p a/b/c                      # create nested dirs all at once
touch index.html app.js styles.css  # create empty files

# ── PRODUCTIVITY TRICKS ──────────────────────────
# Tab completion: start typing, press Tab to autocomplete
ls Doc[TAB]  → ls Documents/

# Ctrl+L or 'clear': clear the screen
# Up/Down arrow: browse command history
# !! : repeat last command
# !git: repeat last command starting with "git"
# Ctrl+R: search command history interactively`,
        },
        { type: 'tip', title: 'The Most Important Terminal Habit', content: 'Use Tab completion constantly — it prevents typos, shows you what options exist, and is dramatically faster than typing. If Tab doesn\'t complete, it means either nothing matches or there are multiple options (press Tab twice to see all matches). Professionals rarely type out full paths.' },
        {
          type: 'keypoints', content: '',
          items: [
            'pwd shows current location. ls lists contents. cd moves between directories.',
            'Absolute paths start with / and work from anywhere. Relative paths work from current directory.',
            '~ is your home directory. . is current. .. is parent. - goes back to previous dir.',
            'Tab completion is essential — use it for every command and path.',
            'Ctrl+C cancels a running command. Ctrl+L clears the screen. Up arrow repeats last command.',
            'mkdir -p creates nested directories in one command.',
          ],
        },
      ],
      exercises: [
        {
          id: 'term-1-ex1', type: 'coding', title: 'Path Resolver',
          description: `Write a function resolvePath(current, target) that simulates navigating a Unix filesystem.

Rules:
- If target starts with "/", it's absolute — return it directly (normalized).
- If target is "..", go up one level from current.
- If target is "~", return "/home/user".
- Otherwise, append target to current.
- Normalize: remove trailing slashes, ensure starts with /.

Examples:
• resolvePath("/home/fanny", "Documents") → "/home/fanny/Documents"
• resolvePath("/home/fanny/docs", "..")   → "/home/fanny"
• resolvePath("/home/fanny", "~")         → "/home/user"
• resolvePath("/home/fanny", "/etc/hosts") → "/etc/hosts"`,
          starterCode: `function resolvePath(current, target) {
  if (target === "~") return "/home/user";
  if (target.startsWith("/")) return target;
  if (target === "..") {
    // go up one level from current
  }
  // otherwise join current + target
}`,
          solution: `function resolvePath(current, target) {
  if (target === "~") return "/home/user";
  if (target.startsWith("/")) return target;
  if (target === "..") {
    const parts = current.split("/").filter(Boolean);
    parts.pop();
    return "/" + parts.join("/");
  }
  return current.replace(/\\/$/, "") + "/" + target;
}`,
          testCases: [
            { input: ['/home/fanny', 'Documents'], expected: '/home/fanny/Documents' },
            { input: ['/home/fanny/docs', '..'], expected: '/home/fanny' },
            { input: ['/home/fanny', '~'], expected: '/home/user' },
            { input: ['/home/fanny', '/etc/hosts'], expected: '/etc/hosts' },
            { input: ['/', '..'], expected: '/' },
          ],
          hints: ['Handle special cases first: ~, absolute paths, ..', 'For ..: split on /, remove last segment, rejoin.', 'For relative: just append to current.'],
        },
        {
          id: 'term-1-ex2', type: 'coding', title: 'File Extension Extractor',
          description: `Write a function getExtension(filename) that returns the file extension (without the dot), or null if there is none.

Examples:
• getExtension("app.js")          → "js"
• getExtension("styles.min.css")  → "css"  (only last extension)
• getExtension("README")          → null
• getExtension(".gitignore")      → null   (hidden files, no extension)`,
          starterCode: `function getExtension(filename) {
  // Find the last dot in the filename
  // Return text after the dot, or null if no valid extension
}`,
          solution: `function getExtension(filename) {
  const dotIndex = filename.lastIndexOf('.');
  if (dotIndex <= 0) return null; // no dot, or hidden file (.gitignore)
  return filename.slice(dotIndex + 1) || null;
}`,
          testCases: [
            { input: ['app.js'], expected: 'js' },
            { input: ['styles.min.css'], expected: 'css' },
            { input: ['README'], expected: null },
            { input: ['.gitignore'], expected: null },
            { input: ['image.PNG'], expected: 'PNG' },
          ],
          hints: ['Use lastIndexOf(".") to find the last dot.', 'If dotIndex is 0, it\'s a hidden file like .gitignore — return null.', 'If dotIndex is -1, there\'s no extension.'],
        },
        {
          id: 'term-1-ex3', type: 'project', title: 'OverTheWire: Bandit (Levels 0-5)',
          description: 'Bandit is a wargame that teaches Linux command line through progressive challenges. Each level you find a password to advance to the next. It\'s hands-on terminal practice.',
          hints: [],
          projectSteps: [
            'Go to overthewire.org/wargames/bandit and read the introduction.',
            'Connect via SSH: ssh bandit0@bandit.labs.overthewire.org -p 2220 (password: bandit0)',
            'Complete Bandit Level 0 → Level 1 (find the password in the home directory).',
            'Complete Levels 1-5, using the skills: ls, cat, file, find, grep.',
            'Look up hints if stuck — the goal is learning the commands, not suffering.',
          ],
        },
      ],
      quiz: [
        { question: 'What does "cd -" do in the terminal?', options: ['Goes to root directory', 'Goes to home directory', 'Goes back to the previous directory', 'Deletes the current directory'], correct: 2, explanation: 'cd - toggles back to the previous directory you were in — like a "back" button. Very useful for jumping between two directories.' },
        { question: 'What is the difference between an absolute and relative path?', options: ['Absolute is shorter, relative is longer', 'Absolute starts with / and works from anywhere; relative starts from current directory', 'Absolute uses ~ and relative uses ..', 'No difference'], correct: 1, explanation: 'Absolute paths start with / and unambiguously identify a location regardless of where you are. Relative paths start from your current directory and change meaning depending on where you are.' },
      ],
    },
    {
      id: 'term-2',
      title: 'File Operations & Text Processing',
      duration: '30 min',
      sections: [
        { type: 'text', content: 'Once you can navigate, the next skill is working with files efficiently. Searching through logs, processing text, chaining commands together — these are daily activities in software engineering, DevOps, and security work. The Unix philosophy says: "Do one thing well and compose." The pipe operator | is what makes this possible.' },
        {
          type: 'code', language: 'bash', title: 'Reading, searching, and processing files',
          content: `# ── READING FILES ────────────────────────────────
cat file.txt            # print entire file to terminal
head -n 20 file.txt     # first 20 lines
tail -n 20 file.txt     # last 20 lines
tail -f app.log         # FOLLOW — live updates as file grows
less file.txt           # paged view (q=quit, /=search, n=next match)
wc -l file.txt          # count lines

# ── SEARCHING WITH GREP ───────────────────────────
grep "error" app.log            # lines containing "error"
grep -i "Error" app.log         # case-insensitive
grep -r "TODO" ./src/           # recursive search through directory
grep -n "error" app.log         # show line numbers
grep -c "error" app.log         # count matching lines
grep -v "debug" app.log         # invert: lines NOT matching
grep -E "error|warning" app.log # extended regex: OR

# ── FIND FILES ───────────────────────────────────
find . -name "*.js"              # find .js files in current dir
find . -name "*.py" -type f      # only files (not directories)
find . -mtime -1                 # modified in last 24 hours
find . -size +1M                 # larger than 1 megabyte
find . -name "*.log" -delete     # find and delete

# ── THE PIPE — composing commands ────────────────────
# | sends output of left command as input to right command
ls -la | grep ".js"              # list only .js files
ps aux | grep python             # find running python processes
cat app.log | grep ERROR | wc -l # count error lines
cat app.log | grep ERROR | tail -n 5  # last 5 errors

# ── REDIRECTING OUTPUT ───────────────────────────
echo "Hello" > file.txt     # write (OVERWRITE) to file
echo "World" >> file.txt    # APPEND to file
ls -la > listing.txt        # save ls output to file
command 2> errors.txt       # redirect stderr (error output)
command > output.txt 2>&1   # redirect BOTH stdout and stderr

# ── TEXT PROCESSING ──────────────────────────────
sort file.txt               # sort lines alphabetically
sort -n numbers.txt         # sort numerically
sort -r file.txt            # reverse sort
uniq file.txt               # remove consecutive duplicates
sort file.txt | uniq -c     # count occurrences of each line
cut -d',' -f1 data.csv      # extract first CSV column
awk '{print $2}' file.txt   # print second word of each line
sed 's/old/new/g' file.txt  # replace all "old" with "new"`,
        },
        { type: 'warning', title: 'rm is Permanent!', content: 'rm permanently deletes files — no Recycle Bin, no undo. rm -rf deletes entire directories recursively and forcefully. Before running any rm command, triple-check the path. A common accident is running rm -rf / (deletes everything) or rm -rf ./ (deletes current directory). Some engineers alias rm to trash or use safe-rm to add safety checks.' },
        {
          type: 'keypoints', content: '',
          items: [
            'cat/head/tail/less: different ways to read files — less is best for large files.',
            'grep searches file contents; find searches for files by name/size/date.',
            'The pipe | chains commands, sending output of one to input of next.',
            '> overwrites output to a file; >> appends. 2> redirects errors.',
            'sort, uniq, wc, cut, awk, sed — the Unix text processing toolkit.',
            'rm is permanent. Always double-check before running rm -rf.',
          ],
        },
      ],
      exercises: [
        {
          id: 'term-2-ex1', type: 'coding', title: 'Log Parser',
          description: `Write a function parseLogs(logs) that takes an array of log strings and returns an object with counts of each level.

Log format: "[LEVEL] message"
Levels: INFO, WARNING, ERROR, DEBUG

Example input: ["[INFO] Server started", "[ERROR] Connection failed", "[INFO] User logged in", "[WARNING] High memory", "[ERROR] Disk full"]
→ { INFO: 2, ERROR: 2, WARNING: 1, DEBUG: 0 }`,
          starterCode: `function parseLogs(logs) {
  const counts = { INFO: 0, WARNING: 0, ERROR: 0, DEBUG: 0 };
  // Parse each log line and extract the level
  return counts;
}`,
          solution: `function parseLogs(logs) {
  const counts = { INFO: 0, WARNING: 0, ERROR: 0, DEBUG: 0 };
  for (const log of logs) {
    const match = log.match(/\\[(INFO|WARNING|ERROR|DEBUG)\\]/);
    if (match && match[1] in counts) counts[match[1]]++;
  }
  return counts;
}`,
          testCases: [
            { input: [['[INFO] Server started', '[ERROR] Connection failed', '[INFO] User logged in', '[WARNING] High memory', '[ERROR] Disk full']], expected: { INFO: 2, ERROR: 2, WARNING: 1, DEBUG: 0 } },
            { input: [[]], expected: { INFO: 0, ERROR: 0, WARNING: 0, DEBUG: 0 } },
          ],
          hints: ['Use a regex to extract the level: /\\[(INFO|WARNING|ERROR|DEBUG)\\]/', 'match[1] is the captured group (the level name).'],
        },
        {
          id: 'term-2-ex2', type: 'coding', title: 'Word Frequency Counter',
          description: `Write a function wordFrequency(text) that returns an object with the count of each word (case-insensitive), sorted by frequency descending.

Only count alphabetic words (ignore punctuation). Return the top 5 most frequent words.

Example: wordFrequency("the cat sat on the mat the cat")
→ [["the", 3], ["cat", 2], ["sat", 1], ["on", 1], ["mat", 1]]`,
          starterCode: `function wordFrequency(text) {
  // 1. Extract words (lowercase, letters only)
  // 2. Count frequency with a map
  // 3. Sort by count descending
  // 4. Return top 5 as [[word, count], ...]
}`,
          solution: `function wordFrequency(text) {
  const words = text.toLowerCase().match(/[a-z]+/g) || [];
  const freq = {};
  for (const w of words) freq[w] = (freq[w] || 0) + 1;
  return Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 5);
}`,
          testCases: [
            { input: ['the cat sat on the mat the cat'], expected: [['the', 3], ['cat', 2], ['sat', 1], ['on', 1], ['mat', 1]] },
          ],
          hints: ['text.toLowerCase().match(/[a-z]+/g) extracts only words.', 'Object.entries(freq) converts to [[key, value], ...] which you can sort.'],
        },
      ],
      quiz: [
        { question: 'What does "grep -r \'TODO\' ./src/" do?', options: ['Finds files named TODO in src', 'Searches for the text "TODO" recursively in all files under src/', 'Deletes all TODO files', 'Creates a file named TODO'], correct: 1, explanation: 'grep -r (recursive) searches through all files in a directory tree for the pattern. This is how you search through an entire codebase for specific text.' },
        { question: 'What is the difference between > and >> for output redirection?', options: ['> appends, >> overwrites', '> overwrites the file, >> appends to the end', 'They are identical', '> creates files, >> deletes them'], correct: 1, explanation: '> overwrites — any existing content is lost. >> appends — content is added to the end. Accidentally using > instead of >> can destroy log files or configuration.' },
      ],
    },
    {
      id: 'term-3',
      title: 'Shell Scripting',
      duration: '35 min',
      sections: [
        { type: 'text', content: 'Shell scripting lets you automate repetitive tasks. A shell script is a file containing a sequence of commands — the same things you\'d type in the terminal, but saved and reusable. Professional engineers write scripts to automate deployments, process data, schedule tasks, set up development environments, and build CI/CD pipelines.' },
        {
          type: 'code', language: 'bash', title: 'Shell scripting fundamentals',
          content: `#!/bin/bash
# The "shebang" line tells the OS which interpreter to use

# ── VARIABLES ────────────────────────────────────
NAME="Fanny"
echo "Hello, $NAME"         # variable expansion
echo "Hello, \${NAME}!"      # braces needed when adjacent to text

# Command substitution — store command output in variable
CURRENT_DIR=$(pwd)
FILES=$(ls -la)
DATE=$(date +%Y-%m-%d)

# ── USER INPUT ───────────────────────────────────
echo "Enter your name:"
read USERNAME
echo "Welcome, $USERNAME"

# ── CONDITIONALS ─────────────────────────────────
if [ -f "config.txt" ]; then     # -f: file exists
    echo "Config found"
elif [ -d "config/" ]; then       # -d: directory exists
    echo "Config directory found"
else
    echo "No config found"
fi

# String comparison
if [ "$NAME" = "Fanny" ]; then echo "Hi Fanny!"; fi
if [ "$NAME" != "Bob" ]; then echo "Not Bob"; fi

# Number comparison
COUNT=5
if [ $COUNT -gt 3 ]; then echo "More than 3"; fi
# -eq, -ne, -lt, -le, -gt, -ge

# ── LOOPS ────────────────────────────────────────
# For loop over items
for FRUIT in apple banana cherry; do
    echo "Fruit: $FRUIT"
done

# For loop over files
for FILE in *.js; do
    echo "Processing: $FILE"
done

# C-style for loop
for ((i=1; i<=5; i++)); do
    echo "Number: $i"
done

# While loop
COUNT=0
while [ $COUNT -lt 5 ]; do
    echo $COUNT
    COUNT=$((COUNT + 1))
done

# ── FUNCTIONS ────────────────────────────────────
function greet() {
    local name=$1    # $1 = first argument, local = scoped to function
    echo "Hello, $name!"
    return 0         # exit code (0 = success)
}
greet "Fanny"

# ── SCRIPT ARGUMENTS ─────────────────────────────
# $0 = script name, $1 = first arg, $2 = second arg
# $# = number of args, $@ = all args
echo "Script: $0, Args: $@, Count: $#"

# ── ERROR HANDLING ───────────────────────────────
set -e              # exit script immediately on error
set -u              # treat unset variables as errors
set -o pipefail     # catch errors in pipes

# Professional scripts start with: set -euo pipefail`,
        },
        { type: 'tip', title: 'Make Scripts Executable', content: 'After creating a shell script, run chmod +x script.sh to make it executable. Then run it with ./script.sh. The ./ is required because the current directory is not in PATH by default (for security). Add #!/bin/bash as the first line (the "shebang") so the OS knows which interpreter to use.' },
        {
          type: 'keypoints', content: '',
          items: [
            'Always start scripts with #!/bin/bash and set -euo pipefail.',
            'Variables: NAME="value", expand with $NAME or \${NAME}.',
            'Command substitution: VAR=$(command) stores command output.',
            'Conditionals: [ -f file ] for files, [ -d dir ] for dirs, [ "$A" = "$B" ] for strings.',
            'Functions: use local for variables to avoid polluting the global scope.',
            '$1, $2... for arguments. $# for count. $@ for all args.',
          ],
        },
      ],
      exercises: [
        {
          id: 'term-3-ex1', type: 'coding', title: 'Bash-Style Argument Parser',
          description: `Write a function parseArgs(args) that parses a command-line argument string array into an object.

Rules:
- A flag (starts with --) takes the NEXT token as its value: --name Fanny → { name: "Fanny" }
- If the next token is another flag (or there is none), the flag is boolean: --verbose → { verbose: true }
- Positional args (no --): collect in an array as _

Examples:
• parseArgs(["--name", "Fanny", "file.txt", "--verbose"])
  → { name: "Fanny", _: ["file.txt"], verbose: true }`,
          starterCode: `function parseArgs(args) {
  const result = { _: [] };
  let i = 0;
  while (i < args.length) {
    if (args[i].startsWith("--")) {
      const key = args[i].slice(2);
      // Check if next arg is a value or another flag
    } else {
      result._.push(args[i]);
    }
    i++;
  }
  return result;
}`,
          solution: `function parseArgs(args) {
  const result = { _: [] };
  let i = 0;
  while (i < args.length) {
    if (args[i].startsWith("--")) {
      const key = args[i].slice(2);
      if (i + 1 < args.length && !args[i + 1].startsWith("--")) {
        result[key] = args[i + 1];
        i += 2;
      } else {
        result[key] = true;
        i++;
      }
    } else {
      result._.push(args[i]);
      i++;
    }
  }
  return result;
}`,
          testCases: [
            { input: [['--name', 'Fanny', 'file.txt', '--verbose']], expected: { name: 'Fanny', verbose: true, _: ['file.txt'] } },
            { input: [['--output', 'result.txt']], expected: { output: 'result.txt', _: [] } },
            { input: [['pos1', 'pos2']], expected: { _: ['pos1', 'pos2'] } },
          ],
          hints: ['Check if the arg starts with "--" to identify flags.', 'If the next arg doesn\'t start with "--", it\'s the value for this flag.', 'Otherwise, it\'s a boolean flag.'],
        },
      ],
      quiz: [
        { question: 'What does "set -e" do at the top of a bash script?', options: ['Enables echo mode', 'Exits the script immediately if any command fails', 'Sets environment variables', 'Enables error logging'], correct: 1, explanation: 'set -e causes the script to exit immediately if any command returns a non-zero exit code (which means failure). Without it, scripts continue running even after errors, potentially causing cascading damage.' },
      ],
    },
    {
      id: 'term-4',
      title: 'Git from the Terminal',
      duration: '30 min',
      sections: [
        { type: 'text', content: 'Git is the version control system used by virtually every software team on earth. It tracks changes, enables collaboration, and lets you go back to any previous state of your code. GitHub, GitLab, and Bitbucket are hosting platforms for Git repositories. Understanding Git deeply — not just the basic commands — is what distinguishes a professional developer.' },
        {
          type: 'code', language: 'bash', title: 'Git workflow — the professional way',
          content: `# ── SETUP (first time only) ──────────────────────
git config --global user.name "Fanny"
git config --global user.email "fanny@example.com"
git config --global init.defaultBranch main

# ── STARTING A PROJECT ───────────────────────────
git init                   # initialize a new repo
git clone <url>            # download existing repo

# ── THE CORE WORKFLOW ────────────────────────────
git status                 # see what changed (use this constantly)
git diff                   # see exact changes (unstaged)
git diff --staged          # see changes that are staged

git add file.txt           # stage specific file
git add src/               # stage entire directory
git add .                  # stage all changes (use carefully)
git reset HEAD file.txt    # unstage a file

git commit -m "Add login feature"   # save snapshot

# ── GOOD COMMIT MESSAGES ─────────────────────────
# Format: <type>: <short description>
# Types: feat, fix, docs, refactor, test, chore
#
# Good: "feat: add email validation to registration"
# Good: "fix: resolve null pointer in user login"
# Bad:  "fixed stuff"
# Bad:  "WIP"

# ── BRANCHING ────────────────────────────────────
git branch                 # list branches
git branch feature-login   # create branch
git checkout feature-login # switch to branch
git checkout -b new-feature # create + switch (shortcut)
git switch main             # modern alternative to checkout

git merge feature-login    # merge into current branch
git rebase main            # reapply commits on top of main

# ── REMOTE (GITHUB) ──────────────────────────────
git remote add origin <url> # connect to GitHub
git push origin main         # upload commits
git push -u origin feature  # push and track remote branch
git pull origin main         # download + merge latest
git fetch origin             # download but don't merge

# ── VIEWING HISTORY ──────────────────────────────
git log --oneline --graph   # compact visual history
git log --author="Fanny"    # commits by specific author
git show <commit-hash>      # see specific commit

# ── UNDOING THINGS (carefully!) ──────────────────
git restore file.txt        # discard unstaged changes
git reset --soft HEAD~1     # undo last commit (keep changes staged)
git reset --hard HEAD~1     # undo last commit (DISCARD changes)
git revert <hash>           # create new commit that undoes a commit
                            # (safe for public branches!)

# ── .gitignore ────────────────────────────────────
# File that tells Git what NOT to track
# Add to every project:
echo "node_modules/
.env
*.log
dist/
__pycache__/
.DS_Store" > .gitignore`,
        },
        { type: 'warning', title: 'Never Commit Secrets', content: 'Once a secret (API key, password, database URL) is committed to Git, it is effectively public — even if you delete it later, it exists in the history. Use .env files for secrets and add .env to .gitignore. Use services like GitHub\'s secret scanning or tools like git-secrets to prevent accidental commits. If you accidentally commit a secret, rotate it immediately.' },
        {
          type: 'keypoints', content: '',
          items: [
            'Core loop: git status → git add → git commit. Do this constantly.',
            'Branches let you work on features without affecting main — always branch off main.',
            'git reset undoes commits but alters history. git revert is safer for shared branches.',
            '.gitignore: always add node_modules, .env, *.log, dist to every project.',
            'git log --oneline --graph gives a visual history — use it to understand state.',
            'Commit messages matter — they\'re how your team (and future you) understands what changed.',
          ],
        },
      ],
      exercises: [
        {
          id: 'term-4-ex1', type: 'coding', title: 'Git Commit Message Validator',
          description: `Write a function isValidCommitMessage(msg) that validates a git commit message against professional standards.

A valid commit message:
- Is not empty
- Is 72 characters or fewer (first line)
- Starts with a valid type: feat, fix, docs, refactor, test, chore
- Followed by ": " (colon and space)
- Has a description after the colon

Examples:
• isValidCommitMessage("feat: add user authentication")    → true
• isValidCommitMessage("fix: resolve login bug")           → true
• isValidCommitMessage("WIP")                              → false (no type)
• isValidCommitMessage("feat add something")               → false (no colon)`,
          starterCode: `function isValidCommitMessage(msg) {
  const validTypes = ['feat', 'fix', 'docs', 'refactor', 'test', 'chore'];
  // Check length, type, format
}`,
          solution: `function isValidCommitMessage(msg) {
  if (!msg || msg.length > 72) return false;
  const validTypes = ['feat', 'fix', 'docs', 'refactor', 'test', 'chore'];
  const match = msg.match(/^(\\w+):\\s+(.+)/);
  if (!match) return false;
  return validTypes.includes(match[1]) && match[2].trim().length > 0;
}`,
          testCases: [
            { input: ['feat: add user authentication'], expected: true },
            { input: ['fix: resolve login bug'], expected: true },
            { input: ['WIP'], expected: false },
            { input: ['feat add something'], expected: false },
            { input: ['invalid: something'], expected: false },
            { input: [''], expected: false },
          ],
          hints: ['Use a regex to match "type: description" format.', 'Check that the type is in the valid types list.', 'Check length <= 72 first.'],
        },
      ],
      quiz: [
        { question: 'What is the difference between git merge and git rebase?', options: ['They are identical', 'merge creates a merge commit preserving history; rebase replays commits on top of another branch (cleaner history)', 'rebase is for remote, merge is for local', 'merge is faster'], correct: 1, explanation: 'git merge creates a merge commit that combines two branches\' histories. git rebase replays your commits on top of another branch, creating a cleaner linear history. Rebase rewrites history — never rebase public/shared branches.' },
        { question: 'What should ALWAYS be in your .gitignore file?', options: ['The README.md', 'Source code files', '.env files (secrets), node_modules/, log files', 'Your git config'], correct: 2, explanation: '.env contains secrets (API keys, passwords) that must never be committed. node_modules/ is hundreds of MB that can always be restored with npm install. Always gitignore these from day one.' },
      ],
    },
    ...terminalExtraLessons,
  ],
};
