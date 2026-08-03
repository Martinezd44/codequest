import type { Lesson } from '../../types';

/**
 * Additional Terminal/CLI lessons, spread into terminalTopic.
 * Existing lessons cover filesystem navigation, file operations and text
 * processing, shell scripting basics, and git from the terminal.
 */
export const terminalExtraLessons: Lesson[] = [
  // ── 1. PROCESSES & JOBS ────────────────────────────────────────────────────
  {
    id: 'term-5',
    title: 'Processes, Jobs & Signals',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Every command you run is a process. Knowing how to see what is running, put work in the background, and stop something cleanly is the difference between waiting helplessly for a hung command and actually controlling your machine.',
      },
      {
        type: 'code',
        language: 'bash',
        title: 'Seeing and controlling what runs',
        content: `ps aux                    # every process, every user
ps aux | grep node        # the classic (it also matches the grep itself)
pgrep -a node             # cleaner: pids plus command lines
top                       # live view, sorted by CPU
htop                      # much nicer if available — scrollable, colour

# WHAT THE COLUMNS MEAN
#   PID    process id
#   %CPU   share of one core; 100% on an 8-core box is one saturated core
#   %MEM   share of physical memory
#   RSS    actual resident memory in KB — usually the number you want
#   STAT   R running, S sleeping, D uninterruptible (usually disk I/O),
#          Z zombie, T stopped

# ── JOB CONTROL, all within one shell ───────────────────────────
long-command &            # start in the background
Ctrl-Z                    # SUSPEND the foreground job (stopped, not killed)
jobs                      # list this shell's jobs
bg %1                     # resume job 1 in the background
fg %1                     # bring job 1 back to the foreground
Ctrl-C                    # send SIGINT — ask it to stop

# ⚠ A background job dies when the shell exits. To survive that:
nohup long-command &      # ignore the hangup signal, log to nohup.out
disown %1                 # detach an already-running job
# Better for anything real: tmux or screen, so you can reattach later.

# ── FINDING WHAT IS USING SOMETHING ─────────────────────────────
lsof -i :3000             # which process holds port 3000
lsof -p 1234              # what files/sockets pid 1234 has open
lsof +L1                  # deleted files still held open — the reason
                          # df and du disagree after deleting a big log
fuser -k 3000/tcp         # kill whatever is on that port (blunt)`,
      },
      {
        type: 'code',
        language: 'bash',
        title: 'Signals, and stopping things properly',
        content: `kill 1234                 # sends SIGTERM (15) — "please shut down"
kill -9 1234              # SIGKILL — immediate, uncatchable
kill -l                   # list all signals
pkill -f "node server"    # match on the full command line
killall node              # by exact process name

# THE SIGNALS THAT MATTER
#   SIGTERM (15)  polite stop. The process can catch it, flush buffers,
#                 close connections, and exit cleanly. THE DEFAULT.
#   SIGINT  (2)   what Ctrl-C sends. Also catchable.
#   SIGKILL (9)   cannot be caught, blocked, or ignored. The kernel
#                 removes the process immediately.
#   SIGHUP  (1)   terminal closed. Many daemons repurpose it to mean
#                 "reload your config without restarting".
#   SIGSTOP/CONT  pause and resume (Ctrl-Z sends SIGTSTP)

# ⚠ REACH FOR -9 LAST, NOT FIRST.
#   SIGKILL gives the process no chance to flush writes, remove lock
#   files, or close database connections. Corrupted state and stale
#   locks are the usual result. Try SIGTERM, wait a few seconds, and
#   only escalate if it is genuinely stuck.

# ── TRAP: handle signals in your own scripts ────────────────────
#!/usr/bin/env bash
set -euo pipefail

tmpdir=$(mktemp -d)
cleanup() { rm -rf "$tmpdir"; }
trap cleanup EXIT INT TERM      # runs on normal exit AND on Ctrl-C

# ── EXIT CODES ──────────────────────────────────────────────────
command; echo $?          # 0 = success, anything else = failure
#   1    general error        2   misuse of a builtin
#   126  found but not executable
#   127  command not found
#   130  terminated by Ctrl-C (128 + 2)
#   137  killed by SIGKILL   (128 + 9)  ← often the OOM killer
#   143  terminated by SIGTERM (128 + 15)
# Seeing 137 in a container log almost always means it hit its memory
# limit rather than crashing on its own.`,
      },
      {
        type: 'warning',
        title: 'kill -9 is not the normal way to stop something',
        content: 'It bypasses every cleanup handler the program has. Databases lose unflushed writes, lock files are left behind, and child processes are orphaned. Send SIGTERM, give it a few seconds, and escalate only if the process genuinely refuses to exit — a process that regularly needs -9 has a bug worth fixing.',
      },
      {
        type: 'tip',
        title: 'Learn tmux before you need it',
        content: 'An SSH session that drops takes every foreground process with it. Starting work inside tmux means you reattach and find everything exactly as you left it — running builds, logs, editors. It takes twenty minutes to learn the four commands that matter and saves entire afternoons.',
      },
      {
        type: 'keypoints',
        items: [
          'ps and pgrep list processes; RSS is the memory figure you usually want.',
          'Ctrl-Z suspends, bg resumes in background, fg brings back — all within one shell.',
          'Background jobs die with the shell unless you use nohup, disown, or tmux.',
          'lsof -i finds what holds a port; lsof +L1 finds deleted-but-open files.',
          'SIGTERM asks politely and is catchable; SIGKILL cannot be caught and skips all cleanup.',
          'trap runs cleanup on exit and on interruption in your own scripts.',
          'Exit code 137 means SIGKILL — in containers, usually the OOM killer.',
        ],
      },
    ],
    exercises: [
      {
        id: 'term-5-ex1',
        title: 'Interpret Exit Codes',
        description: 'Diagnose from an exit status. describeExit(code) returns: "success" for 0; "command not found" for 127; "not executable" for 126; "interrupted (Ctrl-C)" for 130; "killed (SIGKILL/OOM)" for 137; "terminated (SIGTERM)" for 143; "signal <n>" for any other code above 128, where n is code minus 128; otherwise "error".',
        type: 'coding',
        starterCode: `function describeExit(code) {
  // named cases first, then the generic 128+signal rule, then "error"
}`,
        solution: `function describeExit(code) {
  const NAMED = {
    0: 'success',
    126: 'not executable',
    127: 'command not found',
    130: 'interrupted (Ctrl-C)',
    137: 'killed (SIGKILL/OOM)',
    143: 'terminated (SIGTERM)',
  };
  if (code in NAMED) return NAMED[code];
  if (code > 128) return \`signal \${code - 128}\`;
  return 'error';
}`,
        testCases: [
          { input: [0], expected: 'success', label: 'Clean exit' },
          { input: [127], expected: 'command not found', label: 'Typo in the command' },
          { input: [137], expected: 'killed (SIGKILL/OOM)', label: 'The container memory-limit signature' },
          { input: [131], expected: 'signal 3', label: 'Generic 128 + signal number' },
          { input: [1], expected: 'error', label: 'General failure' },
        ],
        hints: [
          'Check the named codes before the generic rule.',
          '128 + n encodes "terminated by signal n".',
          '137 is 128 + 9, and 9 is SIGKILL.',
        ],
      },
      {
        id: 'term-5-ex2',
        title: 'Escalate Signals Correctly',
        description: 'Stop a process the right way. shutdownSequence(events, graceSeconds) processes { time, alive } observations in order, starting by sending SIGTERM at time 0. Return the signal sequence sent: push "SIGTERM" first, then "SIGKILL" only if an observation at time >= graceSeconds still reports alive true. Send SIGKILL at most once, and nothing further afterwards.',
        type: 'coding',
        starterCode: `function shutdownSequence(events, graceSeconds) {
  // always SIGTERM first; SIGKILL only after the grace period if still alive
}`,
        solution: `function shutdownSequence(events, graceSeconds) {
  const sent = ['SIGTERM'];
  let killed = false;

  for (const e of events) {
    if (killed) break;
    if (e.time >= graceSeconds && e.alive) {
      sent.push('SIGKILL');
      killed = true;
    }
  }
  return sent;
}`,
        testCases: [
          {
            input: [[{ time: 2, alive: false }], 5],
            expected: ['SIGTERM'],
            label: 'Exited cleanly — no escalation needed',
          },
          {
            input: [[{ time: 2, alive: true }, { time: 6, alive: true }], 5],
            expected: ['SIGTERM', 'SIGKILL'],
            label: 'Still alive after the grace period',
          },
          {
            input: [[{ time: 2, alive: true }, { time: 4, alive: false }], 5],
            expected: ['SIGTERM'],
            label: 'Slow but exited within the grace period',
          },
          {
            input: [[{ time: 6, alive: true }, { time: 7, alive: true }], 5],
            expected: ['SIGTERM', 'SIGKILL'],
            label: 'SIGKILL sent only once',
          },
        ],
        hints: [
          'SIGTERM is always sent first, unconditionally.',
          'Only an observation at or after graceSeconds can trigger escalation.',
          'Break once SIGKILL has been sent.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why should you try SIGTERM before SIGKILL?',
        options: [
          'SIGTERM is faster',
          'SIGTERM is catchable, so the process can flush writes, close connections, and remove lock files — SIGKILL skips all cleanup and can leave corrupted state',
          'SIGKILL requires root privileges',
          'SIGTERM works on more operating systems',
        ],
        correct: 1,
        explanation: 'SIGKILL is handled entirely by the kernel and never reaches the process, so no handler runs. Unflushed buffers are lost, temporary files and locks remain, and children can be orphaned. SIGTERM gives the program a chance to shut down in a state you can restart from.',
      },
      {
        question: 'A container exits with code 137. What most likely happened?',
        options: [
          'The application threw an unhandled exception',
          'It was killed by SIGKILL — 128 + 9 — which in a container usually means it exceeded its memory limit and the OOM killer stopped it',
          'The command was not found',
          'It completed successfully',
        ],
        correct: 1,
        explanation: 'Exit codes above 128 encode termination by signal, so 137 is signal 9. Inside a container that is nearly always the cgroup memory limit being hit. Raise the limit or fix the memory usage — the application itself never got a chance to log anything.',
      },
      {
        type: 'fill_blank',
        question: 'Ctrl-Z [BLANK] a foreground job, which you can then resume with bg or fg. Use [BLANK] in a script to run cleanup on exit or interruption.',
        blanks: ['suspends', 'trap'],
        explanation: 'Suspension sends SIGTSTP, leaving the process stopped rather than terminated — jobs lists it and bg or fg resumes it. trap registers a handler so temporary files are removed even when the script is interrupted with Ctrl-C.',
      },
      {
        question: 'Which command shows what is holding port 3000?',
        options: ['ps aux | grep 3000', 'lsof -i :3000', 'top -p 3000', 'kill -l 3000'],
        correct: 1,
        explanation: 'lsof lists open files, and sockets are files — so -i :3000 names the process bound to that port. Grepping ps for the port number finds nothing useful, since the port does not usually appear in the command line.',
      },
    ],
  },

  // ── 2. TEXT PROCESSING POWER TOOLS ─────────────────────────────────────────
  {
    id: 'term-6',
    title: 'Text Processing at Scale — grep, sed, awk',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'A log file with two million lines is not something you open in an editor. The classic Unix text tools answer questions about data that large in seconds, and they compose — which is why they have survived fifty years of alternatives.',
      },
      {
        type: 'code',
        language: 'bash',
        title: 'grep and regular expressions',
        content: `grep "ERROR" app.log              # lines containing ERROR
grep -i "error" app.log          # case-insensitive
grep -v "healthcheck" app.log    # INVERT — lines that do NOT match
grep -c "ERROR" app.log          # count matching lines
grep -n "ERROR" app.log          # with line numbers
grep -r "TODO" src/              # recursive through a directory
grep -l "apiKey" -r .            # just the filenames
grep -A3 -B1 "Exception" app.log # 3 lines after, 1 before — context
grep -o "user_[0-9]*" app.log    # print only the matched part
grep -E "ERROR|FATAL" app.log    # extended regex (or use egrep)
grep -F "1.2.3" file             # FIXED string — no regex interpretation

# REGEX ESSENTIALS
#   .      any character          ^   start of line
#   *      0 or more              $   end of line
#   +      1 or more (needs -E)   []  character class
#   ?      0 or 1 (needs -E)      \\.  a literal dot
#   \\d     digit (with -P)        {2,4}  between 2 and 4

grep -E "^[0-9]{4}-[0-9]{2}-[0-9]{2}" app.log      # lines starting with a date
grep -Eo "[a-z]+@[a-z.]+\\.[a-z]{2,}" contacts.txt   # extract addresses

# ⚠ Use -F when searching for a literal string containing dots or
#   brackets, or the regex engine interprets them and you get surprises.

# ripgrep (rg) is a modern replacement: much faster, respects
# .gitignore, and searches recursively by default.
rg "TODO" --type ts`,
      },
      {
        type: 'code',
        language: 'bash',
        title: 'sed, awk, and building pipelines',
        content: `# ── sed: stream editing, mostly substitution ────────────────────
sed 's/foo/bar/' file            # first occurrence PER LINE
sed 's/foo/bar/g' file           # every occurrence
sed 's/foo/bar/gi' file          # ...case-insensitively
sed -i.bak 's/old/new/g' file    # edit in place, keeping file.bak
sed -n '10,20p' file             # print only lines 10-20
sed '/^$/d' file                 # delete blank lines
sed '/^#/d' config              # delete comment lines
sed -E 's/([0-9]{4})-([0-9]{2})/\\2\\/\\1/' dates.txt   # reorder with groups

# ⚠ ALWAYS use a suffix with -i (sed -i.bak). Without a backup, a
#   mistaken expression silently destroys the original.

# ── awk: field-aware processing ─────────────────────────────────
# Splits each line into fields. $1 is the first, $0 is the whole line,
# NF is the field count, NR is the record (line) number.
awk '{print $1}' access.log                    # first column
awk -F: '{print $1, $7}' /etc/passwd           # custom separator
awk '$3 > 100 {print $1}' data.txt             # filter on a field
awk '{sum += $2} END {print sum}' data.txt     # total a column
awk '{count[$1]++} END {for (k in count) print count[k], k}' access.log
awk 'NR % 2 == 0' file                          # every other line
awk 'length($0) > 80' file                      # long lines

# ── COMPOSING THEM: the top 10 IPs hitting your site ────────────
awk '{print $1}' access.log \\
  | sort \\
  | uniq -c \\
  | sort -rn \\
  | head -10
# ⚠ uniq only collapses ADJACENT duplicates, so it must follow sort.
#   Forgetting that is the most common pipeline bug.

# Errors per hour:
grep ERROR app.log | cut -c1-13 | sort | uniq -c

# Other tools that belong in a pipeline
cut -d, -f2,5 data.csv           # select fields by delimiter
tr 'A-Z' 'a-z' < file            # translate characters
tr -d '\\r' < file                # strip carriage returns
sort -u                          # sort and dedupe in one pass
sort -t, -k3 -n data.csv         # numeric sort on the 3rd CSV column
paste a.txt b.txt                # join files side by side
xargs                            # turn stdin into command arguments
find . -name "*.log" -print0 | xargs -0 grep "ERROR"   # -print0/-0 for
                                                       # filenames with spaces`,
      },
      {
        type: 'warning',
        title: 'Do not parse CSV or JSON with these tools',
        content: 'Quoted fields containing commas, embedded newlines, and escaped quotes all break naive splitting — and it fails silently on the rows that matter. Use a real parser: jq for JSON, csvkit or a small Python script for CSV. grep and awk are for line-oriented text, which is what logs are.',
      },
      {
        type: 'tip',
        title: 'Build pipelines one stage at a time',
        content: 'Run the first command, look at the output, then add the next stage and look again. Writing a five-stage pipeline in one go and debugging why it is empty wastes far more time. Piping to `head` while you build keeps each check fast on a large file.',
      },
      {
        type: 'keypoints',
        items: [
          'grep -v inverts, -c counts, -o prints only matches, -A/-B give context, -F disables regex.',
          'sed substitutes with s/old/new/g; always use a backup suffix with -i.',
          'awk is field-aware: $1 fields, NF field count, NR line number, END for totals.',
          'uniq only collapses adjacent duplicates, so it must follow sort.',
          'sort | uniq -c | sort -rn is the standard frequency-count idiom.',
          'Use -print0 with find and -0 with xargs so filenames with spaces work.',
          'Use jq for JSON and a real parser for CSV — these tools are for line-oriented text.',
        ],
      },
    ],
    exercises: [
      {
        id: 'term-6-ex1',
        title: 'Implement the Frequency-Count Pipeline',
        description: 'Reproduce sort | uniq -c | sort -rn | head -n. topEntries(lines, n) counts how many times each line occurs and returns the top n as { value, count }, sorted by count descending. Break ties alphabetically ascending by value, which is what a stable sort of already-sorted input produces.',
        type: 'coding',
        starterCode: `function topEntries(lines, n) {
  // count occurrences -> sort by count desc, then value asc -> take n
}`,
        solution: `function topEntries(lines, n) {
  const counts = new Map();
  for (const line of lines) {
    counts.set(line, (counts.get(line) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value))
    .slice(0, n);
}`,
        testCases: [
          {
            input: [['a', 'b', 'a', 'c', 'a', 'b'], 2],
            expected: [{ value: 'a', count: 3 }, { value: 'b', count: 2 }],
            label: 'Top two by frequency',
          },
          {
            input: [['x', 'y'], 5],
            expected: [{ value: 'x', count: 1 }, { value: 'y', count: 1 }],
            label: 'Ties broken alphabetically',
          },
          { input: [[], 3], expected: [], label: 'No input' },
          {
            input: [['only'], 1],
            expected: [{ value: 'only', count: 1 }],
            label: 'Single entry',
          },
        ],
        hints: [
          'A Map gives you the counting step.',
          'The || in the comparator applies the tiebreak only when counts are equal.',
          'slice(0, n) is the head step.',
        ],
      },
      {
        id: 'term-6-ex2',
        title: 'Filter and Sum Like awk',
        description: 'Implement awk field logic. sumField(lines, separator, filterField, minValue, sumField) splits each line by separator, keeps rows where the 1-indexed filterField parses to a number greater than minValue, and returns the total of the 1-indexed sumField across those rows. Skip any row where either field is missing or not numeric. Return 0 if nothing qualifies.',
        type: 'coding',
        starterCode: `function sumField(lines, separator, filterField, minValue, sumFieldIndex) {
  // split, filter on one field, sum another; skip malformed rows
}`,
        solution: `function sumField(lines, separator, filterField, minValue, sumFieldIndex) {
  let total = 0;
  for (const line of lines) {
    const fields = line.split(separator);
    const filterValue = Number(fields[filterField - 1]);
    const addValue = Number(fields[sumFieldIndex - 1]);
    if (fields[filterField - 1] === undefined || Number.isNaN(filterValue)) continue;
    if (fields[sumFieldIndex - 1] === undefined || Number.isNaN(addValue)) continue;
    if (filterValue > minValue) total += addValue;
  }
  return total;
}`,
        testCases: [
          {
            input: [['a,150,10', 'b,50,20', 'c,200,30'], ',', 2, 100, 3],
            expected: 40,
            label: 'Rows over 100 contribute 10 + 30',
          },
          {
            input: [['a,50,10'], ',', 2, 100, 3],
            expected: 0,
            label: 'Nothing passes the filter',
          },
          {
            input: [['a,bad,10', 'b,150,20'], ',', 2, 100, 3],
            expected: 20,
            label: 'Malformed row skipped',
          },
          { input: [[], ',', 2, 100, 3], expected: 0, label: 'No lines' },
        ],
        hints: [
          'awk fields are 1-indexed, so subtract one for the array.',
          'Check for undefined before Number(), since Number(undefined) is NaN anyway but the intent is clearer.',
          'continue skips a malformed row rather than failing the whole run.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why must uniq always follow sort?',
        options: [
          'uniq requires sorted input to run at all',
          'uniq only collapses ADJACENT duplicate lines, so unsorted input leaves scattered duplicates uncounted',
          'sort removes empty lines that would break uniq',
          'It is only a performance convention',
        ],
        correct: 1,
        explanation: 'uniq compares each line to the one before it, which keeps it memory-efficient on enormous files but means duplicates must already be adjacent. This is the most common bug in ad-hoc pipelines — the counts come out wrong rather than erroring.',
      },
      {
        question: 'What does `grep -v` do?',
        options: [
          'Verbose output',
          'Inverts the match — prints lines that do NOT contain the pattern, which is how you filter out noise like healthcheck requests',
          'Shows the version',
          'Validates the regular expression',
        ],
        correct: 1,
        explanation: 'Inverting is how you strip known-uninteresting lines before analysing the rest. Chaining several -v filters is a common first step when reducing a noisy log to the lines that actually matter.',
      },
      {
        type: 'fill_blank',
        question: 'In awk, [BLANK] holds the number of fields on the current line and [BLANK] holds the current record number. Always pass a backup suffix to sed -i so a bad expression does not destroy the original.',
        blanks: ['NF', 'NR'],
        explanation: 'NF lets you reference the last field as $NF without knowing the column count, and NR is useful for line-number conditions like printing every other line. sed -i.bak keeps the original as file.bak, which has rescued a great many people.',
      },
      {
        question: 'Why should you avoid parsing CSV with cut or awk?',
        options: [
          'They are too slow for large files',
          'Quoted fields containing commas, embedded newlines, and escaped quotes break naive splitting — and it fails silently on exactly the rows that matter',
          'They cannot handle files over 1GB',
          'CSV files are always binary',
        ],
        correct: 1,
        explanation: 'A field like "Smith, John" contains the delimiter inside quotes, so splitting on commas produces the wrong columns without any error. Use a real CSV parser. These tools are excellent for line-oriented text such as logs, which have no such quoting rules.',
      },
    ],
  },

  // ── 3. SSH & REMOTE ────────────────────────────────────────────────────────
  {
    id: 'term-7',
    title: 'SSH & Working on Remote Machines',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Almost every server you will ever touch is reached over SSH. Beyond connecting, it gives you file transfer, port tunnelling through firewalls, and configuration that turns a long unmemorable command into a short alias — and getting the key handling right matters more than any of it.',
      },
      {
        type: 'code',
        language: 'bash',
        title: 'Keys, config, and the basics',
        content: `# ── KEYS: generate once, use everywhere ─────────────────────────
ssh-keygen -t ed25519 -C "you@example.com"
# ed25519 is the modern default — shorter and faster than RSA.
# ⚠ ALWAYS set a passphrase. An unprotected private key IS the
#   credential; anyone who copies the file has your access.

ssh-copy-id user@server          # install your public key on the server
ssh-add ~/.ssh/id_ed25519        # load into the agent, type it once

# Permissions matter — ssh refuses keys that others can read:
chmod 700 ~/.ssh
chmod 600 ~/.ssh/id_ed25519
chmod 644 ~/.ssh/id_ed25519.pub

# ── ~/.ssh/config turns this ────────────────────────────────────
#   ssh -i ~/.ssh/work_key -p 2222 deploy@10.0.4.12
# into this: ssh prod
Host prod
    HostName 10.0.4.12
    User deploy
    Port 2222
    IdentityFile ~/.ssh/work_key
    ServerAliveInterval 60        # keep the connection from dropping

Host *.internal
    ProxyJump bastion             # hop through a bastion automatically

Host github.com
    IdentityFile ~/.ssh/personal_key

# ── FILE TRANSFER ───────────────────────────────────────────────
scp file.txt prod:/tmp/                    # local -> remote
scp prod:/var/log/app.log ./               # remote -> local
scp -r dist/ prod:/var/www/                # a directory

rsync -avz --progress dist/ prod:/var/www/ # far better for repeat syncs:
                                           # only transfers differences
rsync -avz --delete dist/ prod:/var/www/   # mirror exactly
# ⚠ A trailing slash on the SOURCE means "the contents of"; without it
#   you copy the directory itself into the destination. This trips
#   people up constantly — and with --delete it can be destructive.`,
      },
      {
        type: 'code',
        language: 'bash',
        title: 'Tunnels, and staying safe',
        content: `# ── LOCAL FORWARD: reach a remote service as if it were local ───
ssh -L 5432:localhost:5432 prod
# Now localhost:5432 on your machine reaches the database on prod —
# without exposing the database to the internet. This is the correct
# way to query a production database from a local client.

# ── REMOTE FORWARD: expose a local service to the remote host ───
ssh -R 8080:localhost:3000 prod
# prod's port 8080 now reaches your local dev server.

# ── DYNAMIC: a SOCKS proxy through the server ───────────────────
ssh -D 1080 prod

# Add -N to forward without opening a shell, and -f to background it.

# ── RUNNING COMMANDS REMOTELY ───────────────────────────────────
ssh prod "df -h && uptime"
ssh prod "tail -f /var/log/app.log"        # stream a log live
ssh prod 'bash -s' < local-script.sh       # run a local script remotely

# ── SESSIONS THAT SURVIVE A DROPPED CONNECTION ──────────────────
tmux new -s deploy         # start a named session
# Ctrl-b then d            # detach; everything keeps running
tmux ls                    # list sessions
tmux attach -t deploy      # reattach, from anywhere
# Run any long task inside tmux. A dropped SSH session otherwise kills
# your migration halfway through.

# ── HOST KEY VERIFICATION ───────────────────────────────────────
# The first connection asks you to confirm a fingerprint, then stores it
# in ~/.ssh/known_hosts. If it CHANGES later, ssh refuses loudly:
#   WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!
# ⚠ That warning means either the server was legitimately rebuilt, or
#   you are being intercepted. Verify through another channel before
#   removing the old key. Do not reflexively delete the entry.

# ── SERVER HARDENING (in /etc/ssh/sshd_config) ──────────────────
#   PasswordAuthentication no      keys only — kills brute forcing
#   PermitRootLogin no             log in as a user, then sudo
#   AllowUsers deploy              explicit allowlist
# Then: sudo systemctl reload sshd`,
      },
      {
        type: 'warning',
        title: 'Never ignore a changed host key',
        content: 'The warning means the server is presenting a different identity than last time. Usually it was rebuilt or reprovisioned — but it is also exactly what an interception looks like. Confirm the new fingerprint through a channel you trust before removing the known_hosts entry, rather than deleting it to make the message go away.',
      },
      {
        type: 'tip',
        title: 'The config file is the highest-value five minutes',
        content: 'Writing your hosts into ~/.ssh/config once turns every connection, scp, and rsync into a short memorable name — and ProxyJump makes bastion hops automatic. It also prevents the mistakes that come from retyping long commands with IP addresses and ports.',
      },
      {
        type: 'keypoints',
        items: [
          'Use ed25519 keys, always with a passphrase, and correct file permissions.',
          '~/.ssh/config replaces long commands with short host aliases and handles bastion hops.',
          'rsync beats scp for repeat syncs — it only transfers differences.',
          'A trailing slash on an rsync source means "the contents of", which matters with --delete.',
          '-L forwards a remote service to your machine; -R exposes a local one remotely.',
          'Run long tasks inside tmux so a dropped connection does not kill them.',
          'A changed host key must be verified, not silently accepted.',
        ],
      },
    ],
    exercises: [
      {
        id: 'term-7-ex1',
        title: 'Resolve SSH Config Aliases',
        description: 'Implement config lookup. resolveHost(alias, config) takes config entries as { pattern, hostName, user, port } and returns the merged connection details as { hostName, user, port }. An exact pattern match wins; otherwise the first wildcard pattern like "*.internal" that matches by suffix applies. Defaults are user "root" and port 22 when an entry omits them. Return null if nothing matches.',
        type: 'coding',
        starterCode: `function resolveHost(alias, config) {
  // exact match first, then wildcard suffix patterns; apply defaults
}`,
        solution: `function resolveHost(alias, config) {
  const exact = config.find(c => c.pattern === alias);
  const wildcard = config.find(
    c => c.pattern.startsWith('*') && alias.endsWith(c.pattern.slice(1))
  );
  const entry = exact ?? wildcard;
  if (!entry) return null;

  return {
    hostName: entry.hostName ?? alias,
    user: entry.user ?? 'root',
    port: entry.port ?? 22,
  };
}`,
        testCases: [
          {
            input: ['prod', [{ pattern: 'prod', hostName: '10.0.4.12', user: 'deploy', port: 2222 }]],
            expected: { hostName: '10.0.4.12', user: 'deploy', port: 2222 },
            label: 'Exact alias match',
          },
          {
            input: ['db.internal', [{ pattern: '*.internal', hostName: 'jump.example.com' }]],
            expected: { hostName: 'jump.example.com', user: 'root', port: 22 },
            label: 'Wildcard match with defaults applied',
          },
          {
            input: ['prod', [{ pattern: 'prod' }]],
            expected: { hostName: 'prod', user: 'root', port: 22 },
            label: 'Alias used as hostname when omitted',
          },
          { input: ['unknown', [{ pattern: 'prod' }]], expected: null, label: 'No matching entry' },
        ],
        hints: [
          'Exact matches take priority over wildcards.',
          'A pattern of "*.internal" matches anything ending ".internal".',
          '?? supplies each default individually.',
        ],
      },
      {
        id: 'term-7-ex2',
        title: 'Get the rsync Trailing Slash Right',
        description: 'The trailing slash changes what gets copied. rsyncTarget(source, destination) returns the final path where content lands. If source ends with "/", its CONTENTS go directly into destination. Otherwise the directory ITSELF is created inside destination. Normalise so the result never contains a double slash and never ends with a trailing slash (unless it is exactly "/").',
        type: 'coding',
        starterCode: `function rsyncTarget(source, destination) {
  // trailing slash on source -> contents into destination
  // no trailing slash -> the directory itself nested inside destination
}`,
        solution: `function rsyncTarget(source, destination) {
  const base = destination.replace(/\\/+$/, '');
  if (source.endsWith('/')) return base === '' ? '/' : base;

  const name = source.replace(/\\/+$/, '').split('/').filter(Boolean).pop() ?? '';
  return \`\${base}/\${name}\`;
}`,
        testCases: [
          {
            input: ['dist/', '/var/www'],
            expected: '/var/www',
            label: 'Contents of dist go into /var/www',
          },
          {
            input: ['dist', '/var/www'],
            expected: '/var/www/dist',
            label: 'Without the slash, dist itself is nested',
          },
          {
            input: ['dist', '/var/www/'],
            expected: '/var/www/dist',
            label: 'Destination trailing slash normalised',
          },
          {
            input: ['build/output', '/srv'],
            expected: '/srv/output',
            label: 'Only the last path segment is used',
          },
        ],
        hints: [
          'Strip trailing slashes from the destination first.',
          'The source basename is its last non-empty path segment.',
          'This distinction combined with --delete is how people wipe the wrong directory.',
        ],
      },
    ],
    quiz: [
      {
        question: 'What does `ssh -L 5432:localhost:5432 prod` do?',
        options: [
          'Copies port 5432 configuration to prod',
          'Forwards your local port 5432 through the SSH connection to prod\'s port 5432, letting a local client reach a database that is not exposed publicly',
          'Opens prod\'s port 5432 to the internet',
          'Runs a database server on prod',
        ],
        correct: 1,
        explanation: 'Local forwarding tunnels a remote service to your machine over the encrypted SSH connection. It is the correct way to use a local database client against a production database that only listens on its own loopback interface — nothing is exposed to the network.',
      },
      {
        question: 'SSH warns that the remote host identification has changed. What should you do?',
        options: [
          'Delete the known_hosts entry and reconnect',
          'Verify the new fingerprint through a separate trusted channel first — the warning is also exactly what an interception looks like',
          'Ignore it; this happens routinely',
          'Regenerate your own key pair',
        ],
        correct: 1,
        explanation: 'Most of the time the server was legitimately rebuilt and the new key is fine. But the check exists precisely to catch a machine-in-the-middle, and reflexively clearing the entry defeats it. Confirm the fingerprint out of band, then update.',
      },
      {
        type: 'fill_blank',
        question: 'A trailing slash on an rsync [BLANK] means "the contents of" rather than the directory itself. Run long remote tasks inside [BLANK] so a dropped connection does not kill them.',
        blanks: ['source', 'tmux'],
        explanation: 'The distinction determines whether you get /var/www/index.html or /var/www/dist/index.html, and combined with --delete it can remove the wrong files. tmux keeps processes running on the server independently of your connection, so you reattach and find everything intact.',
      },
      {
        question: 'Why disable PasswordAuthentication on a public-facing server?',
        options: [
          'It speeds up connections',
          'Passwords can be brute-forced continuously by automated scanners; key-based authentication removes that attack surface entirely',
          'Passwords are transmitted in plaintext',
          'It is required for SSH version 2',
        ],
        correct: 1,
        explanation: 'Any server with a public SSH port receives constant automated login attempts. Passwords are guessable given enough attempts; a private key is not. SSH already encrypts the password in transit — the problem is guessing, not interception.',
      },
    ],
  },

  // ── 4. PACKAGES & ENVIRONMENTS ─────────────────────────────────────────────
  {
    id: 'term-8',
    title: 'Package Managers & Environment Setup',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Every "it works on my machine" story is really about environments. Package managers, version managers, and the PATH decide which version of which tool actually runs — and understanding that turns a whole class of baffling errors into a two-command diagnosis.',
      },
      {
        type: 'code',
        language: 'bash',
        title: 'PATH, and finding out what is actually running',
        content: `# PATH is a colon-separated list of directories the shell searches,
# LEFT TO RIGHT, for a command name. The first match wins.
echo $PATH
# /usr/local/bin:/usr/bin:/bin

which node                # the first node found on PATH
type node                 # also reveals aliases, functions, and builtins
command -v node           # portable, script-friendly
which -a node             # EVERY node on PATH — the shadowing check

node --version            # what you are actually running
# ⚠ When a version looks wrong, it is almost always PATH ordering:
#   something earlier on the path is shadowing what you expected.

# Add a directory (later entries lose to earlier ones):
export PATH="$HOME/.local/bin:$PATH"     # wins over system binaries
export PATH="$PATH:$HOME/.local/bin"     # only used as a fallback

# ⚠ Never put "." (the current directory) on PATH. Running a command in
#   a directory someone else can write to could execute their file.

# ── SYSTEM PACKAGE MANAGERS ─────────────────────────────────────
# Debian/Ubuntu
sudo apt update && sudo apt install ripgrep
apt list --installed | grep ripgrep
# macOS
brew install ripgrep && brew upgrade
# Fedora/RHEL:  sudo dnf install
# Arch:         sudo pacman -S
# Windows:      winget install / choco install

# ── LANGUAGE PACKAGE MANAGERS ───────────────────────────────────
npm install express          # into ./node_modules, recorded in package.json
npm install -g typescript    # globally, onto PATH
npm ci                       # exactly the lockfile — use this in CI
pip install --user requests
cargo install ripgrep

# ⚠ Prefer LOCAL over global. A global install is one shared version
#   across every project, which breaks the moment two projects need
#   different ones. npx runs a local binary without installing globally:
npx tsc --version`,
      },
      {
        type: 'code',
        language: 'bash',
        title: 'Version managers and reproducible environments',
        content: `# Different projects need different runtime versions. Version managers
# switch them per directory rather than per machine.

# Node — nvm (or fnm, which is faster)
nvm install 20 && nvm use 20
nvm alias default 20
echo "20" > .nvmrc          # then "nvm use" picks it up automatically

# Python — the isolation is per project, not per machine
python -m venv .venv
source .venv/bin/activate    # Windows: .venv\\Scripts\\activate
pip install -r requirements.txt
deactivate
# ⚠ NEVER pip install into the system Python. You will eventually break
#   an OS tool that depends on a specific version. A venv per project
#   costs nothing and prevents it entirely.

# Multi-language: asdf or mise handle Node, Python, Ruby, Go, and more
# from a single .tool-versions file committed to the repo.

# ── ENVIRONMENT VARIABLES ───────────────────────────────────────
export API_URL="https://api.example.com"    # this shell and children
API_URL=x npm start                          # just this one command
printenv | sort                              # everything currently set
echo "\${MISSING:-default}"                    # value or a fallback
echo "\${REQUIRED:?must be set}"               # or fail loudly

# .env files hold per-project values. ALWAYS gitignore them, and commit
# a .env.example listing the required names with dummy values so a new
# developer knows what to provide.

# ── WHERE SHELL CONFIG LIVES ────────────────────────────────────
#   ~/.bashrc       bash, interactive non-login shells
#   ~/.bash_profile bash, login shells (often just sources .bashrc)
#   ~/.zshrc        zsh — the default on macOS since Catalina
#   ~/.profile      shell-agnostic, login shells
# ⚠ Editing the wrong one is why "my PATH change did nothing". Check
#   your shell first: echo $SHELL

# ── WHEN AN ENVIRONMENT IS BROKEN ───────────────────────────────
which -a node                 # is something shadowing it?
echo $PATH | tr ':' '\\n'      # readable, one directory per line
env | grep -i proxy           # a stale proxy variable breaks installs
rm -rf node_modules && npm ci # rebuild from the lockfile
# Reproduce in a container to find out whether it is the code or the
# machine — that answer alone usually ends the investigation.`,
      },
      {
        type: 'warning',
        title: 'Do not pip install into the system Python',
        content: 'System tools depend on specific package versions, and overwriting them can break parts of your OS in ways that are genuinely painful to unpick. Use a virtual environment per project, or pipx for standalone command-line tools. Modern Linux distributions now block this by default for exactly this reason.',
      },
      {
        type: 'tip',
        title: 'Commit the version, not the instructions',
        content: 'A .nvmrc, .tool-versions, or an engines field means the correct runtime is selected automatically instead of documented in a README nobody reads. Combined with a committed lockfile, a new machine reaches a working state with one command — which is the actual fix for "works on my machine".',
      },
      {
        type: 'keypoints',
        items: [
          'PATH is searched left to right and the first match wins — use which -a to find shadowing.',
          'Never put the current directory on PATH.',
          'Prefer local installs over global; npx runs a local binary without a global install.',
          'npm ci installs exactly the lockfile and belongs in CI.',
          'Use a venv per Python project and never install into the system interpreter.',
          'Commit .nvmrc or .tool-versions so the runtime version is selected automatically.',
          'Gitignore .env and commit a .env.example listing the required names.',
        ],
      },
    ],
    exercises: [
      {
        id: 'term-8-ex1',
        title: 'Resolve a Command Through PATH',
        description: 'Implement what which does. resolveCommand(command, pathDirs, filesystem) searches pathDirs IN ORDER and returns the full path of the first directory containing the command, formatted as "<dir>/<command>". filesystem is a map of directory to the array of executable names it holds. Return null if the command is not found anywhere.',
        type: 'coding',
        starterCode: `function resolveCommand(command, pathDirs, filesystem) {
  // first directory on PATH containing the command wins
}`,
        solution: `function resolveCommand(command, pathDirs, filesystem) {
  for (const dir of pathDirs) {
    const entries = filesystem[dir] ?? [];
    if (entries.includes(command)) return \`\${dir}/\${command}\`;
  }
  return null;
}`,
        testCases: [
          {
            input: ['node', ['/usr/local/bin', '/usr/bin'], { '/usr/local/bin': ['node'], '/usr/bin': ['node'] }],
            expected: '/usr/local/bin/node',
            label: 'Earlier PATH entry shadows the later one',
          },
          {
            input: ['node', ['/usr/local/bin', '/usr/bin'], { '/usr/local/bin': [], '/usr/bin': ['node'] }],
            expected: '/usr/bin/node',
            label: 'Falls through to the next directory',
          },
          {
            input: ['ghost', ['/usr/bin'], { '/usr/bin': ['node'] }],
            expected: null,
            label: 'Command not found',
          },
          { input: ['node', [], {}], expected: null, label: 'Empty PATH' },
        ],
        hints: [
          'Iterate the directories in order and return on the first hit.',
          'A directory missing from the filesystem map has no entries.',
          'Test 1 is exactly why "wrong version" bugs happen.',
        ],
      },
      {
        id: 'term-8-ex2',
        title: 'Resolve Environment Variables With Defaults',
        description: 'Implement shell parameter expansion. expandVar(spec, env) handles three forms: "NAME" returns env.NAME or an empty string; "NAME:-default" returns env.NAME when set and non-empty, otherwise the default text; "NAME:?message" returns env.NAME when set and non-empty, otherwise the string "ERROR: <message>". Treat an empty string in env as unset.',
        type: 'coding',
        starterCode: `function expandVar(spec, env) {
  // NAME | NAME:-default | NAME:?message
}`,
        solution: `function expandVar(spec, env) {
  const defaultIdx = spec.indexOf(':-');
  const requiredIdx = spec.indexOf(':?');

  if (defaultIdx !== -1) {
    const name = spec.slice(0, defaultIdx);
    const fallback = spec.slice(defaultIdx + 2);
    const value = env[name];
    return value ? value : fallback;
  }
  if (requiredIdx !== -1) {
    const name = spec.slice(0, requiredIdx);
    const message = spec.slice(requiredIdx + 2);
    const value = env[name];
    return value ? value : \`ERROR: \${message}\`;
  }
  return env[spec] ?? '';
}`,
        testCases: [
          { input: ['HOME', { HOME: '/home/fanny' }], expected: '/home/fanny', label: 'Plain lookup' },
          { input: ['MISSING', {}], expected: '', label: 'Unset gives an empty string' },
          { input: ['PORT:-3000', {}], expected: '3000', label: 'Default applied' },
          { input: ['PORT:-3000', { PORT: '8080' }], expected: '8080', label: 'Set value wins over the default' },
          { input: ['PORT:-3000', { PORT: '' }], expected: '3000', label: 'Empty counts as unset' },
          {
            input: ['API_KEY:?must be set', {}],
            expected: 'ERROR: must be set',
            label: 'Required variable missing',
          },
        ],
        hints: [
          'Find which operator is present before splitting.',
          'A falsy check treats both undefined and "" as unset, which matches shell behaviour.',
          'slice past the two-character operator to get the default or message.',
        ],
      },
    ],
    quiz: [
      {
        question: 'You run `node --version` and get an unexpected version. What is the most likely cause?',
        options: [
          'The installation is corrupted',
          'PATH ordering — an earlier directory contains a different node that shadows the one you expected. Check with which -a node',
          'Node caches its version number',
          'The terminal needs restarting',
        ],
        correct: 1,
        explanation: 'The shell searches PATH left to right and stops at the first match, so a binary in an earlier directory silently wins. which -a lists every match in order, which usually makes the problem obvious immediately.',
      },
      {
        question: 'Why use `npm ci` rather than `npm install` in CI?',
        options: [
          'It is shorter to type',
          'It installs exactly what the lockfile specifies and fails if package.json disagrees, so the build is reproducible and matches what was reviewed',
          'It skips security auditing',
          'It automatically updates dependencies',
        ],
        correct: 1,
        explanation: 'npm install may resolve newer versions within semver ranges and can quietly modify the lockfile, meaning CI might build different code than a developer tested. npm ci is deterministic, which is exactly what a pipeline needs.',
      },
      {
        type: 'fill_blank',
        question: 'Committing a .[BLANK] file lets a version manager select the correct Node version automatically. Never install Python packages into the [BLANK] interpreter — use a virtual environment per project.',
        blanks: ['nvmrc', 'system'],
        explanation: 'Recording the version in the repository means the environment is configured by the project rather than by each developer\'s memory. System Python is depended on by OS tooling, and overwriting its packages can break parts of the operating system.',
      },
      {
        question: 'Why should the current directory never appear on PATH?',
        options: [
          'It slows down command lookup',
          'A file in a directory you happen to be in — possibly writable by someone else — could be executed instead of the real command',
          'It breaks relative paths',
          'Shells do not support it',
        ],
        correct: 1,
        explanation: 'If "." is on PATH, running a common command name in a shared or downloaded directory can execute an attacker-supplied file of that name. Requiring ./script to run something in the current directory is deliberate, not an inconvenience.',
      },
    ],
  },

  // ── 5. PERMISSIONS & SYSTEM ADMIN ──────────────────────────────────────────
  {
    id: 'term-9',
    title: 'Permissions, Users & System Administration',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'The moment you touch a real server you need to reason about who can do what, why a script will not run, and where the disk went. These are the commands you will reach for repeatedly, and the permission model behind them is small enough to learn properly in one sitting.',
      },
      {
        type: 'code',
        language: 'bash',
        title: 'Permissions in practice',
        content: `ls -l
# -rwxr-xr--  1 fanny devs  4096 Aug  3 10:00 deploy.sh
#  │└┬┘└┬┘└┬┘   └─┬─┘ └┬─┘
#  │ │  │  │      │    └── group
#  │ │  │  │      └─────── owner
#  │ │  │  └── other: r--  (4)
#  │ │  └───── group: r-x  (5)
#  │ └──────── owner: rwx  (7)
#  └── type: - file, d directory, l symlink

chmod 755 deploy.sh       # rwxr-xr-x — the usual for an executable
chmod 644 config.json     # rw-r--r-- — the usual for a data file
chmod 600 ~/.ssh/id_ed25519   # rw------- — required for private keys
chmod +x script.sh        # add execute for everyone
chmod -R 755 public/      # recursive
chown deploy:devs file    # change owner and group

# ⚠ ON DIRECTORIES THE BITS MEAN SOMETHING DIFFERENT
#   r  list the entries          w  create/delete entries INSIDE it
#   x  enter it / traverse through
#   Deleting a file needs WRITE ON THE DIRECTORY, not on the file. You
#   can delete a read-only file you do not own if you can write to its
#   directory — which is why /tmp has the sticky bit (chmod 1777) so
#   only a file's owner may remove it.

# ⚠ chmod 777 is almost never correct. It means anyone on the system
#   can modify the file. If something "only works with 777", the actual
#   problem is ownership or a missing x on a parent directory.

# ── SUDO ────────────────────────────────────────────────────────
sudo apt install ripgrep
sudo -u deploy whoami         # run as another user
sudo -i                       # a root login shell
visudo                        # edit sudoers SAFELY — it validates
                              # syntax before saving, which prevents
                              # locking yourself out

# ⚠ sudo does not carry your environment by default, which is why
#   "sudo npm" can fail to find node — its PATH is different.`,
      },
      {
        type: 'code',
        language: 'bash',
        title: 'Disks, services, and logs',
        content: `# ── DISK ────────────────────────────────────────────────────────
df -h                     # free space per filesystem
df -i                     # INODES — you can exhaust these while space
                          # remains, which produces a confusing
                          # "No space left on device" with a half-empty df
du -sh *                  # size of each item here
du -h --max-depth=1 / 2>/dev/null | sort -h    # find the big directories
ncdu                      # interactive disk usage browser, if available

# ⚠ df and du disagreeing usually means a deleted file is still held
#   open by a process. The name is gone (du cannot see it) but the
#   blocks are not freed (df still counts them):
lsof +L1                  # find them, then restart the holder

# ── SERVICES (systemd) ──────────────────────────────────────────
systemctl status nginx
sudo systemctl start|stop|restart nginx
sudo systemctl reload nginx      # re-read config WITHOUT dropping
                                 # connections — prefer this to restart
sudo systemctl enable nginx      # start automatically at boot
systemctl list-units --failed    # what is currently broken

# ⚠ enable and start are different. enable without start does nothing
#   until reboot; start without enable is lost at the next reboot.

# ── LOGS ────────────────────────────────────────────────────────
journalctl -u nginx -f           # follow one unit's logs
journalctl -u nginx --since "1 hour ago"
journalctl -p err -b             # errors from this boot only
tail -f /var/log/app.log         # classic file logs
tail -f app.log | grep --line-buffered ERROR   # ⚠ --line-buffered, or
                                 # grep buffers and you see nothing live

# ── USERS ───────────────────────────────────────────────────────
whoami; id                       # who am I, and which groups
sudo adduser deploy
sudo usermod -aG docker deploy   # ⚠ -a is APPEND. Without it you
                                 # REPLACE all their groups.
groups deploy
# Group changes only take effect on a new login session.

# ── QUICK HEALTH CHECK ──────────────────────────────────────────
uptime                    # load average — compare against core count
free -h                   # look at "available", not "free"
nproc                     # how many cores
systemctl list-units --failed`,
      },
      {
        type: 'warning',
        title: 'usermod without -a wipes group membership',
        content: '`usermod -G docker deploy` removes that user from every other group, which can silently remove their sudo access and lock them out on the next login. The flag you almost always want is `-aG` to append. This is a well-known way to lock yourself out of a server.',
      },
      {
        type: 'tip',
        title: 'Reach for reload before restart',
        content: 'systemctl reload tells a service to re-read its configuration without dropping existing connections, whereas restart terminates and relaunches it. For a web server handling live traffic that is the difference between a seamless config change and a visible blip.',
      },
      {
        type: 'keypoints',
        items: [
          'Permissions are read(4), write(2), execute(1) for owner, group, and other.',
          'On directories, write governs creating and deleting entries — deletion needs directory write, not file write.',
          'chmod 777 is almost never the right answer; the real problem is usually ownership or a missing x on a parent.',
          'df -i catches inode exhaustion, which looks like a full disk while space remains.',
          'df and du disagreeing means a deleted file is still open — find it with lsof +L1.',
          'systemctl enable and start are separate; reload avoids dropping connections.',
          'usermod needs -aG to append groups, or you replace every existing membership.',
        ],
      },
    ],
    exercises: [
      {
        id: 'term-9-ex1',
        title: 'Convert Permission Notation',
        description: 'Translate octal to symbolic. octalToSymbolic(octal) takes a three-digit number like 755 and returns the nine-character string "rwxr-xr-x". Each digit is the sum of read(4), write(2), and execute(1). Return "invalid" if any digit is above 7 or the input is not exactly three digits.',
        type: 'coding',
        starterCode: `function octalToSymbolic(octal) {
  // each digit -> rwx triple; invalid input -> "invalid"
}`,
        solution: `function octalToSymbolic(octal) {
  const s = String(octal);
  if (!/^[0-7]{3}$/.test(s)) return 'invalid';

  return s
    .split('')
    .map(d => {
      const n = Number(d);
      return (n & 4 ? 'r' : '-') + (n & 2 ? 'w' : '-') + (n & 1 ? 'x' : '-');
    })
    .join('');
}`,
        testCases: [
          { input: [755], expected: 'rwxr-xr-x', label: 'Typical executable' },
          { input: [644], expected: 'rw-r--r--', label: 'Typical data file' },
          { input: [600], expected: 'rw-------', label: 'Private — correct for an SSH key' },
          { input: [777], expected: 'rwxrwxrwx', label: 'Everything for everyone' },
          { input: [888], expected: 'invalid', label: 'Digit above 7' },
          { input: [75], expected: 'invalid', label: 'Not three digits' },
        ],
        hints: [
          'Validate with a regex before converting.',
          'Bitwise AND against 4, 2, and 1 tests each permission.',
          'Build each triple then join them.',
        ],
      },
      {
        id: 'term-9-ex2',
        title: 'Diagnose a Failing Script',
        description: 'Work out why a command will not run. diagnoseExecution(file) takes { exists, isExecutable, parentTraversable, owner, currentUser, ownerCanExecute } and returns the first matching problem: "not found" if exists is false; "parent directory not traversable" if parentTraversable is false; "not executable" if isExecutable is false; "owner lacks execute permission" if owner equals currentUser and ownerCanExecute is false; otherwise "ok".',
        type: 'coding',
        starterCode: `function diagnoseExecution(file) {
  // not found -> parent traversal -> executable bit -> owner bit -> ok
}`,
        solution: `function diagnoseExecution(file) {
  if (!file.exists) return 'not found';
  if (!file.parentTraversable) return 'parent directory not traversable';
  if (!file.isExecutable) return 'not executable';
  if (file.owner === file.currentUser && !file.ownerCanExecute) {
    return 'owner lacks execute permission';
  }
  return 'ok';
}`,
        testCases: [
          {
            input: [{ exists: true, isExecutable: true, parentTraversable: true, owner: 'fanny', currentUser: 'fanny', ownerCanExecute: true }],
            expected: 'ok',
            label: 'Runs fine',
          },
          {
            input: [{ exists: true, isExecutable: false, parentTraversable: true, owner: 'fanny', currentUser: 'fanny', ownerCanExecute: false }],
            expected: 'not executable',
            label: 'Missing the execute bit — needs chmod +x',
          },
          {
            input: [{ exists: true, isExecutable: true, parentTraversable: false, owner: 'fanny', currentUser: 'fanny', ownerCanExecute: true }],
            expected: 'parent directory not traversable',
            label: 'A parent directory is missing its x bit',
          },
          {
            input: [{ exists: false, isExecutable: false, parentTraversable: true, owner: '', currentUser: 'fanny', ownerCanExecute: false }],
            expected: 'not found',
            label: 'Wrong path',
          },
        ],
        hints: [
          'Return on the first match — the order reflects what to check first.',
          'A directory needs x to be traversed, which is a genuinely common cause.',
          'Permission denied on a file whose permissions look fine usually means a parent directory.',
        ],
      },
    ],
    quiz: [
      {
        question: 'A user can delete a file they do not own and which is read-only. How?',
        options: [
          'They must have root access',
          'Deleting modifies the DIRECTORY, so it requires write permission on the directory — the file\'s own permissions are irrelevant',
          'Read-only files can always be deleted',
          'The file system is misconfigured',
        ],
        correct: 1,
        explanation: 'Removing a file means removing its entry from the directory, which is a write to the directory. This is why /tmp carries the sticky bit — it restricts deletion in a world-writable directory to each file\'s owner.',
      },
      {
        question: 'df shows the disk is full but du finds far less data. What is going on?',
        options: [
          'The filesystem needs checking',
          'A deleted file is still held open by a running process — its name is gone so du cannot see it, but its blocks are not freed. Find it with lsof +L1',
          'du is not counting hidden files',
          'The disk is failing',
        ],
        correct: 1,
        explanation: 'Unlink removes the directory entry, but an open file descriptor is still a reference, so the blocks remain allocated. Deleting a large log while the application holds it open frees nothing. Restart the holder or truncate the file with `> logfile`.',
      },
      {
        type: 'fill_blank',
        question: 'Use usermod -[BLANK] to add a group without removing the user\'s existing memberships. Run df -[BLANK] to check inode exhaustion, which reports a full disk while space remains.',
        blanks: ['aG', 'i'],
        explanation: 'Omitting the append flag replaces every group the user belongs to, which can silently remove sudo access. Millions of small files can exhaust the inode table before the disk fills, producing "No space left on device" on a half-empty filesystem.',
      },
      {
        question: 'Why prefer `systemctl reload` over `restart` for a busy web server?',
        options: [
          'reload is faster to type',
          'reload re-reads the configuration without terminating the process, so existing connections are not dropped — restart stops and relaunches it',
          'restart requires root and reload does not',
          'They are equivalent',
        ],
        correct: 1,
        explanation: 'Restart kills the running process and starts a new one, so in-flight requests fail and there is a brief window with no listener. Reload signals the service to re-read its config in place, which most servers support and which is invisible to users.',
      },
    ],
  },

  // ── 6. PRODUCTIVITY ────────────────────────────────────────────────────────
  {
    id: 'term-10',
    title: 'Shell Productivity & Dotfiles',
    duration: '40 min',
    sections: [
      {
        type: 'text',
        content: 'You will spend thousands of hours in a terminal. A few hours spent on keyboard shortcuts, history search, and a configuration you can carry between machines pays that back many times over — and unlike most productivity advice, the gains here are immediate and permanent.',
      },
      {
        type: 'code',
        language: 'bash',
        title: 'The shortcuts and history tricks worth memorising',
        content: `# ── MOVING AND EDITING ON THE LINE ──────────────────────────────
#   Ctrl-A / Ctrl-E     start / end of line
#   Alt-B / Alt-F       back / forward one word
#   Ctrl-W              delete the word before the cursor
#   Ctrl-U / Ctrl-K     delete to start / to end of line
#   Ctrl-Y              paste what you just deleted
#   Ctrl-L              clear the screen (keeps the current line)
#   Ctrl-_              undo

# ── HISTORY — the single biggest win ────────────────────────────
#   Ctrl-R              REVERSE SEARCH. Type any fragment of a previous
#                       command; press Ctrl-R again to cycle. This
#                       replaces most retyping you currently do.
history | grep docker   # search history explicitly
!!                      # the previous command
sudo !!                 # rerun the last command with sudo — very common
!$                      # the last ARGUMENT of the previous command
!ssh                    # the most recent command starting with ssh

mkdir -p a/b/c && cd !$     # !$ expands to a/b/c
cd -                        # back to the previous directory

# ── EXPANSION ───────────────────────────────────────────────────
cp config.json{,.bak}       # -> cp config.json config.json.bak
mkdir -p src/{api,web,lib}  # three directories in one command
echo file{1..5}.txt         # file1.txt ... file5.txt

# ── ALIASES AND FUNCTIONS (in ~/.zshrc or ~/.bashrc) ────────────
alias ll='ls -lah'
alias gs='git status -sb'
alias ..='cd ..'
alias grep='grep --color=auto'

# A function when you need arguments:
mkcd() { mkdir -p "$1" && cd "$1"; }
gcm()  { git commit -m "$*"; }

# ⚠ ALWAYS QUOTE "$1". Without quotes, a path containing a space
#   becomes two arguments and the command does the wrong thing —
#   occasionally destructively.`,
      },
      {
        type: 'code',
        language: 'bash',
        title: 'Dotfiles, and tools worth installing',
        content: `# ── DOTFILES IN GIT ─────────────────────────────────────────────
# Your shell config, git config, editor settings, and aliases are work
# you do once and should never lose. Keep them in a repository and
# symlink them into place:
mkdir ~/dotfiles && cd ~/dotfiles && git init
mv ~/.zshrc ~/dotfiles/zshrc
ln -s ~/dotfiles/zshrc ~/.zshrc
# A new machine then becomes: clone, run an install script, done.
# Tools like GNU stow or chezmoi manage the symlinking for you.

# ⚠ NEVER commit secrets. Keep tokens in a separate untracked file that
#   your config sources if it exists:
#     [ -f ~/.secrets ] && source ~/.secrets

# ── MODERN REPLACEMENTS, all worth the install ──────────────────
#   rg      (ripgrep)  faster grep that respects .gitignore
#   fd                 friendlier find:  fd "\\.ts$"
#   bat                cat with syntax highlighting and line numbers
#   eza / exa          ls with colours, icons, and git status
#   fzf                FUZZY FINDER — the highest-impact one. Ctrl-R
#                      becomes an interactive fuzzy history search, and
#                      it pipes into anything:
#                        git branch | fzf | xargs git checkout
#   zoxide             smarter cd:  z proj  jumps to the project you
#                      visit most, from anywhere
#   jq                 query and reshape JSON
#   tldr               practical examples instead of full man pages
#   htop / btop        readable process viewers
#   delta              far better git diffs

# ── A FEW SETTINGS THAT HELP IMMEDIATELY ────────────────────────
export HISTSIZE=50000
export HISTFILESIZE=50000
export HISTCONTROL=ignoreboth:erasedups    # skip duplicates and
                                           # commands starting with a space
shopt -s histappend                        # do not clobber history
                                           # between concurrent shells
shopt -s cdspell                           # fix small typos in cd

# ── SAFETY NETS ─────────────────────────────────────────────────
alias rm='rm -i'          # confirm before deleting
alias cp='cp -i'
alias mv='mv -i'
# ⚠ Do not become dependent on these — they will not exist on a server
#   you SSH into, and muscle memory built on them is dangerous there.

# ── GETTING HELP ────────────────────────────────────────────────
man rsync                 # the full reference
tldr rsync                # practical examples — usually what you want
rsync --help | less
# explainshell.com breaks down an entire command including every flag.`,
      },
      {
        type: 'warning',
        title: 'Do not rely on safety aliases you cannot carry',
        content: 'Aliasing rm to rm -i is fine locally, but the habit it builds is dangerous. On a production server there is no confirmation prompt, and the command you type from muscle memory executes immediately. Build the habit of reading the command before pressing enter instead of depending on a prompt that may not be there.',
      },
      {
        type: 'tip',
        title: 'Learn Ctrl-R today',
        content: 'Reverse history search is the single highest-return shortcut in the terminal. Press Ctrl-R, type any fragment of a command you ran before, and it appears. It removes most of the retyping you currently do, and with fzf installed it becomes an interactive fuzzy search over your entire history.',
      },
      {
        type: 'keypoints',
        items: [
          'Ctrl-R reverse history search is the highest-value shortcut; Ctrl-A, Ctrl-E, and Ctrl-W follow.',
          '!! reruns the last command, sudo !! is extremely common, and !$ is its last argument.',
          'Brace expansion writes cp config.json{,.bak} and mkdir -p src/{api,web,lib}.',
          'Always quote "$1" in shell functions or paths with spaces break.',
          'Keep dotfiles in git and symlink them; never commit secrets.',
          'fzf, ripgrep, zoxide, and jq are the highest-impact modern tools.',
          'Do not depend on safety aliases that will not exist on a remote server.',
        ],
      },
    ],
    exercises: [
      {
        id: 'term-10-ex1',
        title: 'Expand Brace Patterns',
        description: 'Implement brace expansion. expandBraces(pattern) handles two forms: a comma list like "file{a,b,c}.txt" produces one result per item (an empty item is allowed, so "config.json{,.bak}" yields two results), and a numeric range like "file{1..3}.txt" produces one result per number. Return an array of expanded strings, or a single-element array containing the input when there are no braces.',
        type: 'coding',
        starterCode: `function expandBraces(pattern) {
  // {a,b,c} comma list, or {1..3} numeric range; no braces -> [pattern]
}`,
        solution: `function expandBraces(pattern) {
  const match = pattern.match(/^(.*)\\{([^}]*)\\}(.*)$/);
  if (!match) return [pattern];

  const [, prefix, body, suffix] = match;

  const range = body.match(/^(\\d+)\\.\\.(\\d+)$/);
  if (range) {
    const start = Number(range[1]);
    const end = Number(range[2]);
    const out = [];
    for (let i = start; i <= end; i++) out.push(\`\${prefix}\${i}\${suffix}\`);
    return out;
  }

  return body.split(',').map(item => \`\${prefix}\${item}\${suffix}\`);
}`,
        testCases: [
          {
            input: ['file{a,b,c}.txt'],
            expected: ['filea.txt', 'fileb.txt', 'filec.txt'],
            label: 'Comma list',
          },
          {
            input: ['config.json{,.bak}'],
            expected: ['config.json', 'config.json.bak'],
            label: 'The backup idiom — an empty first item',
          },
          {
            input: ['file{1..3}.txt'],
            expected: ['file1.txt', 'file2.txt', 'file3.txt'],
            label: 'Numeric range',
          },
          { input: ['plain.txt'], expected: ['plain.txt'], label: 'No braces' },
        ],
        hints: [
          'Capture the prefix, the brace body, and the suffix with one regex.',
          'Check for the ".." range form before splitting on commas.',
          'An empty item in the list is intentional — it is what makes the .bak idiom work.',
        ],
      },
      {
        id: 'term-10-ex2',
        title: 'Deduplicate Shell History',
        description: 'Implement HISTCONTROL=ignoreboth:erasedups. cleanHistory(commands) removes commands starting with a space (ignorespace), then removes earlier duplicates so only the LAST occurrence of each command survives (erasedups), preserving order. Return the resulting array.',
        type: 'coding',
        starterCode: `function cleanHistory(commands) {
  // drop leading-space commands, then keep only the last of each duplicate
}`,
        solution: `function cleanHistory(commands) {
  const kept = commands.filter(c => !c.startsWith(' '));

  const lastIndex = new Map();
  kept.forEach((c, i) => lastIndex.set(c, i));

  return kept.filter((c, i) => lastIndex.get(c) === i);
}`,
        testCases: [
          {
            input: [['ls', 'cd /tmp', 'ls']],
            expected: ['cd /tmp', 'ls'],
            label: 'Only the most recent ls survives',
          },
          {
            input: [['ls', ' secret-command', 'cd /tmp']],
            expected: ['ls', 'cd /tmp'],
            label: 'Leading space keeps it out of history',
          },
          {
            input: [['a', 'b', 'c']],
            expected: ['a', 'b', 'c'],
            label: 'No duplicates to remove',
          },
          { input: [[]], expected: [], label: 'Empty history' },
        ],
        hints: [
          'Filter the space-prefixed commands first.',
          'Record the LAST index of each command, then keep only entries at that index.',
          'The leading-space trick is how you keep a command containing a token out of history.',
        ],
      },
    ],
    quiz: [
      {
        question: 'What does Ctrl-R do in a shell?',
        options: [
          'Refreshes the terminal',
          'Reverse history search — type a fragment of any previous command and it appears, which eliminates most retyping',
          'Redoes the last edit',
          'Reruns the previous command',
        ],
        correct: 1,
        explanation: 'It searches backwards through your command history incrementally, and pressing Ctrl-R again cycles through older matches. With fzf installed it becomes an interactive fuzzy search over the entire history, which is why it is consistently the highest-value shortcut to learn.',
      },
      {
        question: 'Why must "$1" be quoted inside a shell function?',
        options: [
          'Quotes make it a string',
          'Without quotes, a value containing spaces is split into multiple arguments, so a path like "My Documents" is treated as two — occasionally with destructive results',
          'It is only a style convention',
          'Unquoted variables are slower',
        ],
        correct: 1,
        explanation: 'Word splitting is applied to unquoted expansions. A function doing `cd $1` with an argument of "My Documents" runs `cd My Documents`, which fails — and the same pattern with rm can delete something unintended. Quote every variable expansion by default.',
      },
      {
        type: 'fill_blank',
        question: 'Typing sudo [BLANK] reruns the previous command with elevated privileges. Keeping your shell configuration in [BLANK] and symlinking it means a new machine is set up with one clone.',
        blanks: ['!!', 'git'],
        explanation: 'Forgetting sudo is common enough that `sudo !!` is worth committing to memory. Dotfiles in version control turn machine setup into a repeatable operation and mean years of accumulated aliases and settings are never lost — just never commit secrets alongside them.',
      },
      {
        question: 'Why is aliasing rm to rm -i a mixed blessing?',
        options: [
          'It makes deletion slower',
          'It builds a habit that depends on a prompt which will not exist on remote servers, where the same muscle memory executes immediately',
          'The -i flag is deprecated',
          'It prevents deleting directories',
        ],
        correct: 1,
        explanation: 'The alias is only defined where you configured it. SSH into production and the confirmation is gone, but the reflex remains. Reading the command before pressing enter is the habit that transfers; a local safety net that does not follow you can be worse than none.',
      },
    ],
  },
];
