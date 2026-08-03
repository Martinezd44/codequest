import type { Lesson } from '../../types';

/**
 * Additional Low-Level Programming lessons, spread into lowLevelTopic.
 * Existing lessons cover C fundamentals, pointers and memory management,
 * assembly language, and embedded/bare-metal C.
 */
export const lowLevelExtraLessons: Lesson[] = [
  // ── 1. BUILD PIPELINE ──────────────────────────────────────────────────────
  {
    id: 'low-5',
    title: 'The Build Pipeline — Preprocessor, Compiler, Linker',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Typing "gcc main.c" hides four separate programs. When a build fails, knowing which stage produced the error tells you almost immediately what kind of mistake you made — and "undefined reference" versus "undeclared identifier" are completely different problems with completely different fixes.',
      },
      {
        type: 'code',
        language: 'bash',
        title: 'The four stages, and what each can fail on',
        content: `gcc -E main.c -o main.i      # 1. PREPROCESS — text substitution only
gcc -S main.i -o main.s      # 2. COMPILE    — C to assembly
gcc -c main.s -o main.o      # 3. ASSEMBLE   — assembly to machine code
gcc main.o utils.o -o app    # 4. LINK       — combine into an executable

# 1. PREPROCESSOR: pure text manipulation. It does not understand C.
#    #include pastes the entire header file in
#    #define does find-and-replace
#    #ifdef / #endif include or delete whole regions
#    Errors here: "No such file or directory" for a missing header.
#    Run gcc -E when a macro is misbehaving — you see exactly what the
#    compiler will actually receive, which usually ends the mystery.

# 2. COMPILER: parses, type-checks, optimises, emits assembly.
#    Errors here are about ONE FILE: syntax, types, undeclared
#    identifiers, "implicit declaration of function".
#    ⚠ "undeclared identifier" means the compiler never saw a
#      declaration — you forgot an #include or misspelled a name.

# 3. ASSEMBLER: mechanical translation to object code. Rarely errors.

# 4. LINKER: resolves every symbol across all object files and
#    libraries, and lays out the final binary.
#    ⚠ "undefined reference to foo" means the compiler was HAPPY —
#      it saw a declaration — but no definition exists anywhere in
#      what you linked. You declared it and never defined it, or you
#      forgot to link the file or library that contains it.
#    ⚠ "multiple definition of foo" means two object files each define
#      it. Usually a variable defined in a header included twice.

# THE DISTINCTION THAT SAVES THE MOST TIME:
#   compiler error  -> the problem is inside one file
#   linker error    -> the problem is which files you built together`,
      },
      {
        type: 'code',
        language: 'c',
        title: 'Headers, translation units, and the flags to actually use',
        content: `// A TRANSLATION UNIT is one .c file plus everything it includes.
// Each is compiled INDEPENDENTLY — the compiler sees nothing else.

// header.h — DECLARATIONS only (what exists)
#ifndef HEADER_H            // include guard: without it, including
#define HEADER_H            // this twice redefines everything
int add(int a, int b);      // declaration — no body
extern int global_count;    // "this exists somewhere else"
#endif

// impl.c — DEFINITIONS (the actual thing)
#include "header.h"
int global_count = 0;                       // definition, exactly once
int add(int a, int b) { return a + b; }

// ⚠ Putting a DEFINITION in a header and including it from two files
//   gives "multiple definition" at link time. Headers declare; .c
//   files define. The "static" keyword limits a definition to one translation
//   unit, which is how you make a helper file-local.

// ── FLAGS WORTH USING ALWAYS ────────────────────────────────────
// gcc -Wall -Wextra -Werror -std=c17 -g -O2 main.c
//   -Wall -Wextra   turn on the warnings that catch real bugs
//   -Werror         treat warnings as errors — C's defaults are far
//                   too permissive, and most C bugs are warned about
//   -g              debug symbols, so gdb shows source not addresses
//   -O0             no optimisation; predictable stepping in a debugger
//   -O2             the normal release level
//   -fsanitize=address,undefined
//                   ⚠ THE HIGHEST-VALUE FLAG IN C. Catches buffer
//                   overflows, use-after-free, and undefined behaviour
//                   at runtime with a precise report. Use it in every
//                   debug and test build.

// ── STATIC vs DYNAMIC LINKING ───────────────────────────────────
// static (.a)   copied into your binary. Larger file, no runtime
//               dependency, and a library fix needs a rebuild.
// dynamic (.so, .dll, .dylib)
//               loaded at run time. Smaller binary, shared between
//               programs, patchable without rebuilding — but the
//               library must be present and compatible on the target.
// ldd ./app     shows which shared libraries a binary needs
// ⚠ "error while loading shared libraries" at startup means the
//   linker found it at build time but the loader cannot find it now.`,
      },
      {
        type: 'warning',
        title: 'Undefined behaviour is not "whatever the compiler does"',
        content: 'Signed overflow, reading uninitialised memory, and out-of-bounds access are undefined — the compiler is permitted to assume they never happen and optimise on that basis. Code that works at -O0 can break at -O2 not because the optimiser is buggy, but because your program had no defined meaning. Build with sanitizers rather than trusting that it seemed to work.',
      },
      {
        type: 'tip',
        title: 'Read compiler errors from the top',
        content: 'One missing semicolon or unclosed brace can produce fifty errors. The first one is nearly always the real cause and the rest are the parser losing its place. Fix the top error, recompile, and repeat — reading the last error first is the most common way people waste an hour on C.',
      },
      {
        type: 'keypoints',
        items: [
          'Four stages: preprocess (text), compile (one file), assemble, link (all files together).',
          'A compiler error is inside one file; a linker error is about which files you built together.',
          '"Undefined reference" means declared but never defined, or the file was not linked.',
          'Headers declare, .c files define — a definition in a header causes multiple definition errors.',
          'Include guards prevent a header being pasted in twice.',
          'Always build with -Wall -Wextra -Werror, and use -fsanitize=address,undefined in debug builds.',
          'Undefined behaviour lets the optimiser assume it cannot happen, which is why -O2 can break working code.',
        ],
      },
    ],
    exercises: [
      {
        id: 'low-5-ex1',
        title: 'Identify the Failing Build Stage',
        description: 'Diagnose from the error text. buildStage(message) returns the stage that produced it: "preprocessor" when the message contains "No such file or directory"; "linker" when it contains "undefined reference" or "multiple definition"; "compiler" when it contains "expected", "undeclared", or "implicit declaration"; otherwise "unknown". Compare case-insensitively and check in that order.',
        type: 'coding',
        starterCode: `function buildStage(message) {
  // missing header -> preprocessor; symbol problems -> linker;
  // syntax/type problems -> compiler
}`,
        solution: `function buildStage(message) {
  const m = message.toLowerCase();
  if (m.includes('no such file or directory')) return 'preprocessor';
  if (m.includes('undefined reference') || m.includes('multiple definition')) return 'linker';
  if (m.includes('expected') || m.includes('undeclared') || m.includes('implicit declaration')) {
    return 'compiler';
  }
  return 'unknown';
}`,
        testCases: [
          {
            input: ["fatal error: stdio.h: No such file or directory"],
            expected: 'preprocessor',
            label: 'Missing header',
          },
          {
            input: ["undefined reference to `helper'"],
            expected: 'linker',
            label: 'Declared but never defined, or not linked',
          },
          {
            input: ["error: 'count' undeclared (first use in this function)"],
            expected: 'compiler',
            label: 'Missing declaration in this file',
          },
          {
            input: ['multiple definition of `global_count`'],
            expected: 'linker',
            label: 'A definition in a header included twice',
          },
          { input: ['segmentation fault'], expected: 'unknown', label: 'A runtime failure, not a build one' },
        ],
        hints: [
          'Lowercase the message once before testing.',
          'Symbol resolution happens at link time, syntax at compile time.',
          'Knowing the stage tells you whether the problem is one file or the whole build.',
        ],
      },
      {
        id: 'low-5-ex2',
        title: 'Detect Header Definition Problems',
        description: 'Catch link errors before they happen. checkHeader(lines) takes the lines of a header file and returns problems in this order: "missing include guard" when no line contains "#ifndef" and no line contains "#pragma once"; then, for each line that defines something (contains "=" and no "extern", or contains "{"), "definition in header: <trimmed line>" in file order. Ignore lines starting with "//".',
        type: 'coding',
        starterCode: `function checkHeader(lines) {
  // guard check first, then any definitions (which belong in a .c file)
}`,
        solution: `function checkHeader(lines) {
  const problems = [];
  const code = lines.filter(l => !l.trim().startsWith('//'));

  const hasGuard = code.some(l => l.includes('#ifndef') || l.includes('#pragma once'));
  if (!hasGuard) problems.push('missing include guard');

  for (const line of code) {
    const isDefinition =
      (line.includes('=') && !line.includes('extern')) || line.includes('{');
    if (isDefinition) problems.push(\`definition in header: \${line.trim()}\`);
  }
  return problems;
}`,
        testCases: [
          {
            input: [['#ifndef H', '#define H', 'int add(int a, int b);', '#endif']],
            expected: [],
            label: 'A correct header — declarations only',
          },
          {
            input: [['int add(int a, int b);']],
            expected: ['missing include guard'],
            label: 'No guard means double inclusion breaks it',
          },
          {
            input: [['#pragma once', 'int count = 0;']],
            expected: ['definition in header: int count = 0;'],
            label: 'A definition here causes multiple definition at link time',
          },
          {
            input: [['#pragma once', 'extern int count;']],
            expected: [],
            label: 'extern declares without defining',
          },
        ],
        hints: [
          'Either #ifndef or #pragma once counts as a guard.',
          'extern means "declared elsewhere", so it is not a definition.',
          'A brace suggests a function body, which belongs in a .c file.',
        ],
      },
    ],
    quiz: [
      {
        question: 'You get "undefined reference to foo". Which stage failed, and what does it mean?',
        options: [
          'The compiler — foo has a syntax error',
          'The linker — the compiler saw a declaration so it was satisfied, but no definition exists in anything you linked. You forgot to define it, or to link the file or library containing it',
          'The preprocessor — a header is missing',
          'Runtime — foo was called before it was initialised',
        ],
        correct: 1,
        explanation: 'A declaration is enough for the compiler: it just needs the signature to type-check the call. The linker is what must actually locate the machine code, and this error means it looked everywhere it was told to and found nothing.',
      },
      {
        question: 'Why must a header contain declarations rather than definitions?',
        options: [
          'Headers are read-only',
          'A header is pasted into every file that includes it, so a definition appears in multiple translation units and the linker reports "multiple definition"',
          'Definitions compile more slowly',
          'It is only a naming convention',
        ],
        correct: 1,
        explanation: 'The preprocessor performs literal text substitution, so including a header with `int count = 0;` from two .c files creates two definitions of the same symbol. Headers say what exists; exactly one .c file provides it.',
      },
      {
        type: 'fill_blank',
        question: 'An include [BLANK] stops a header being pasted in twice within one translation unit. Building with -f[BLANK]=address catches buffer overflows and use-after-free at runtime with a precise report.',
        blanks: ['guard', 'sanitize'],
        explanation: 'Without #ifndef or #pragma once, a header included through two paths redefines its contents and fails to compile. AddressSanitizer is the single highest-value flag in C development — it turns silent memory corruption into an immediate, readable error.',
      },
      {
        question: 'Code works at -O0 but breaks at -O2. What is the most likely explanation?',
        options: [
          'The optimiser has a bug',
          'The program has undefined behaviour — the compiler may assume UB never occurs and optimise accordingly, so code with no defined meaning can behave differently at different levels',
          '-O2 is unsafe and should be avoided',
          'The build cache is stale',
        ],
        correct: 1,
        explanation: 'Signed overflow, uninitialised reads, and out-of-bounds access are undefined, which permits the optimiser to reason as though they cannot happen. The code seeming to work unoptimised was luck, not correctness — sanitizers find the real cause.',
      },
    ],
  },

  // ── 2. DEBUGGING ───────────────────────────────────────────────────────────
  {
    id: 'low-6',
    title: 'Debugging C — gdb, Sanitizers & Crash Analysis',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'C gives you no runtime safety net: a mistake produces a segfault far from its cause, or silently corrupts memory and fails later somewhere unrelated. The tools that make this tractable are genuinely excellent, and most people writing C never learn them properly.',
      },
      {
        type: 'code',
        language: 'bash',
        title: 'gdb, the commands that matter',
        content: `gcc -g -O0 main.c -o app     # -g for symbols, -O0 so stepping matches
gdb ./app

# RUNNING
run              # or: run arg1 arg2
run < input.txt  # feed stdin

# WHEN IT CRASHES
bt               # BACKTRACE — the call stack. Always start here.
bt full          # ...with local variables at each frame
frame 2          # move to a specific frame
list             # source around the current line
info locals      # all locals in this frame
print var        # inspect anything: print *ptr, print arr[3], print p->next
print/x val      # in hex
x/16xb ptr       # examine 16 bytes of raw memory in hex
ptype var        # what type is this actually?

# BREAKPOINTS
break main.c:42
break process_order
break main.c:42 if count > 100      # ⚠ conditional — stop only on the
                                    # bad iteration instead of 10,000 times
watch total                         # stop when a VARIABLE CHANGES.
                                    # This is how you find what is
                                    # corrupting a value.
info breakpoints
delete 2

# STEPPING
next   (n)   # over the next line, not into calls
step   (s)   # into the call
finish       # run until the current function returns
continue (c) # until the next breakpoint

# POST-MORTEM from a core dump — no need to reproduce interactively
ulimit -c unlimited        # enable core dumps
gdb ./app core             # then: bt

# ⚠ "Optimized out" when printing a variable means you are debugging an
#   optimised build. Rebuild with -O0 -g.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Sanitizers, valgrind, and reading a crash',
        content: `SANITIZERS ARE THE FIRST THING TO REACH FOR — they turn silent
corruption into an immediate report with the exact line.

  gcc -g -fsanitize=address,undefined main.c -o app

  ASan (address)   heap and stack buffer overflow, use-after-free,
                   double free, memory leaks on exit
  UBSan (undefined) signed overflow, invalid shifts, null dereference,
                   misaligned access
  TSan (thread)    data races — cannot be combined with ASan
  MSan (memory)    reads of uninitialised memory

  A typical report names the operation, the exact byte offset, the
  allocation site, and the stack for both. It is dramatically more
  useful than a bare segfault, and the runtime cost (roughly 2x) is
  irrelevant for a test build.

VALGRIND needs no recompilation, which is useful for a binary you
cannot rebuild — but it is far slower than ASan:
  valgrind --leak-check=full --track-origins=yes ./app

READING A CRASH
  SIGSEGV   invalid memory access — a null or dangling pointer, an
            overflow, or a stack overflow from unbounded recursion
  SIGABRT   the program called abort(): a failed assert, a detected
            heap corruption, or an uncaught C++ exception
  SIGFPE    integer division by zero
  SIGBUS    misaligned access, or a truncated mmap

  THE METHOD
    1. Get a backtrace — from gdb live, or from a core dump.
    2. Find the FIRST frame in YOUR code. The crash often surfaces
       inside a library called with a bad argument you supplied.
    3. Inspect the arguments at that frame. Is a pointer null? Is a
       length wrong? Is an index out of range?
    4. Work backwards to where that value was produced.

  ⚠ THE CRASH SITE IS OFTEN NOT THE BUG SITE. Writing past the end of
    a buffer may corrupt an allocator structure that only fails on a
    LATER unrelated free(). If the crash looks impossible, the cause is
    almost always earlier corruption — which is exactly what ASan finds
    immediately and gdb alone does not.

PRINTF DEBUGGING is still legitimate, but flush it:
  fprintf(stderr, "count=%d\\n", count);   // stderr is unbuffered
  Buffered stdout is lost when the program crashes, which is why your
  last printf never appeared.`,
      },
      {
        type: 'warning',
        title: 'The crash location is frequently not the bug location',
        content: 'Heap corruption from an overflow may only manifest when an unrelated allocation is later freed, sometimes minutes and thousands of lines away. Chasing the reported line can waste hours on innocent code. Run under AddressSanitizer first — it reports the moment the invalid write happened, not the moment the damage surfaced.',
      },
      {
        type: 'tip',
        title: 'Learn conditional breakpoints and watchpoints',
        content: 'Stepping through ten thousand loop iterations to reach the bad one is not debugging. `break file.c:42 if id == 9173` stops exactly once, and `watch total` stops the instant a variable changes so you can see what corrupted it. These two commands make gdb genuinely fast to use.',
      },
      {
        type: 'keypoints',
        items: [
          'Build with -g -O0 for debugging; "optimized out" means you are on an optimised build.',
          'Start every crash investigation with a backtrace, then find the first frame in your own code.',
          'Conditional breakpoints and watchpoints turn gdb from tedious into fast.',
          'Sanitizers report the exact moment of invalid access, with allocation sites.',
          'Valgrind needs no rebuild but is much slower than ASan.',
          'The crash site is often not the bug site — earlier corruption surfaces later.',
          'Use stderr for debug printing; buffered stdout is lost on a crash.',
        ],
      },
    ],
    exercises: [
      {
        id: 'low-6-ex1',
        title: 'Diagnose From the Signal',
        description: 'Map a crash signal to its likely cause. diagnoseCrash(signal, context) returns the most likely cause: for "SIGSEGV", return "stack overflow" if context.deepRecursion is true, otherwise "null or dangling pointer"; for "SIGABRT", return "assertion failed" if context.assertionFailed is true, otherwise "heap corruption detected"; for "SIGFPE" return "divide by zero"; for "SIGBUS" return "misaligned access"; otherwise "unknown".',
        type: 'coding',
        starterCode: `function diagnoseCrash(signal, context) {
  // SIGSEGV and SIGABRT each have two common causes
}`,
        solution: `function diagnoseCrash(signal, context) {
  if (signal === 'SIGSEGV') {
    return context.deepRecursion ? 'stack overflow' : 'null or dangling pointer';
  }
  if (signal === 'SIGABRT') {
    return context.assertionFailed ? 'assertion failed' : 'heap corruption detected';
  }
  if (signal === 'SIGFPE') return 'divide by zero';
  if (signal === 'SIGBUS') return 'misaligned access';
  return 'unknown';
}`,
        testCases: [
          {
            input: ['SIGSEGV', { deepRecursion: false, assertionFailed: false }],
            expected: 'null or dangling pointer',
            label: 'The most common C crash',
          },
          {
            input: ['SIGSEGV', { deepRecursion: true, assertionFailed: false }],
            expected: 'stack overflow',
            label: 'Unbounded recursion also segfaults',
          },
          {
            input: ['SIGABRT', { deepRecursion: false, assertionFailed: true }],
            expected: 'assertion failed',
            label: 'A deliberate abort',
          },
          {
            input: ['SIGABRT', { deepRecursion: false, assertionFailed: false }],
            expected: 'heap corruption detected',
            label: 'The allocator noticed damage done earlier',
          },
          { input: ['SIGFPE', {}], expected: 'divide by zero', label: 'Integer division' },
        ],
        hints: [
          'Two signals need the context to disambiguate.',
          'A stack overflow is a segfault because the guard page is unmapped.',
          'SIGABRT without an assert usually means malloc detected corruption.',
        ],
      },
      {
        id: 'low-6-ex2',
        title: 'Find the First Frame in Your Code',
        description: 'Skip library noise in a backtrace. firstOwnFrame(frames, projectPrefix) takes frames ordered innermost-first as { function, file } and returns the function name of the first frame whose file starts with projectPrefix. Return null if none do — which itself means the bug is likely in how you called a library.',
        type: 'coding',
        starterCode: `function firstOwnFrame(frames, projectPrefix) {
  // innermost frame whose file belongs to the project
}`,
        solution: `function firstOwnFrame(frames, projectPrefix) {
  for (const frame of frames) {
    if (frame.file.startsWith(projectPrefix)) return frame.function;
  }
  return null;
}`,
        testCases: [
          {
            input: [[
              { function: 'memcpy', file: '/lib/string.c' },
              { function: 'copy_row', file: 'src/table.c' },
              { function: 'main', file: 'src/main.c' },
            ], 'src/'],
            expected: 'copy_row',
            label: 'Crash inside memcpy — the bug is the caller',
          },
          {
            input: [[{ function: 'main', file: 'src/main.c' }], 'src/'],
            expected: 'main',
            label: 'Crash directly in your code',
          },
          {
            input: [[{ function: 'malloc', file: '/lib/malloc.c' }], 'src/'],
            expected: null,
            label: 'No project frames — inspect the arguments you passed',
          },
          { input: [[], 'src/'], expected: null, label: 'Empty backtrace' },
        ],
        hints: [
          'Frames are innermost first, so the first match is the deepest one you wrote.',
          'A crash inside memcpy or malloc is nearly always a bad argument from your code.',
          'Returning null is informative, not a failure.',
        ],
      },
    ],
    quiz: [
      {
        question: 'A program crashes inside free() on a pointer that looks perfectly valid. What is the likely cause?',
        options: [
          'A bug in the standard library',
          'Earlier heap corruption — writing past the end of some other buffer damaged allocator metadata, and free() is only where the damage surfaced',
          'The pointer was freed twice',
          'Insufficient memory',
        ],
        correct: 1,
        explanation: 'Allocators store bookkeeping data alongside your blocks, so an overflow from an unrelated buffer corrupts it and the failure appears at the next operation touching that structure. This is precisely the case AddressSanitizer solves, by reporting the invalid write at the moment it occurs.',
      },
      {
        question: 'gdb prints "value optimized out" when you inspect a variable. Why?',
        options: [
          'The variable was never used',
          'You are debugging an optimised build — the compiler kept it in a register or eliminated it. Rebuild with -O0 -g',
          'gdb needs a newer version',
          'The variable is out of scope',
        ],
        correct: 1,
        explanation: 'Optimisation reorders code and discards variables that are not needed in memory, so there is nothing for the debugger to read. Debug builds should use -O0 so the executing code corresponds to the source line by line.',
      },
      {
        type: 'fill_blank',
        question: 'A gdb [BLANK]point stops execution the moment a variable changes value, which is how you find what is corrupting it. Print debug output to [BLANK] rather than stdout, because buffered output is lost when the program crashes.',
        blanks: ['watch', 'stderr'],
        explanation: 'Watchpoints answer "who wrote to this?" without stepping through everything. stderr is unbuffered by default, so the message appears before the crash — the reason your final printf so often never showed up.',
      },
      {
        question: 'Which tool should you reach for FIRST when a C program crashes mysteriously?',
        options: [
          'gdb, to step through the code',
          'A build with -fsanitize=address,undefined — it reports the exact invalid operation with the allocation site, rather than leaving you at the point where the damage surfaced',
          'printf statements',
          'valgrind, since it needs no rebuild',
        ],
        correct: 1,
        explanation: 'Sanitizers catch the mistake at the moment it happens, which is usually far from the crash. gdb is excellent once you know roughly where to look, and valgrind is useful when you cannot rebuild — but ASan gives the most direct answer fastest.',
      },
    ],
  },

  // ── 3. DATA REPRESENTATION ─────────────────────────────────────────────────
  {
    id: 'low-7',
    title: 'How Data Is Really Represented',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Every value is bytes, and the interpretation is a convention. Integer overflow, floating-point comparison failures, struct padding, and endianness bugs all come from the gap between what you meant and what the hardware actually stores — and they appear in interviews as well as in production.',
      },
      {
        type: 'code',
        language: 'c',
        title: 'Integers: two\'s complement and its consequences',
        content: `// SIGNED integers use TWO'S COMPLEMENT: negate by inverting the bits
// and adding one. This is why there is one more negative than positive.
//   int8_t range: -128 to +127
//   -1 is 11111111, which is why printing a negative as unsigned gives
//   a huge number.

int8_t x = 127;
x = x + 1;              // ⚠ UNDEFINED BEHAVIOUR for signed overflow.
                        //   In practice usually -128, but the compiler
                        //   may assume it cannot happen and optimise.

uint8_t u = 255;
u = u + 1;              // ✓ DEFINED: unsigned wraps to 0 by the standard.

// ⚠ SIGNED/UNSIGNED COMPARISON is a classic bug
int i = -1;
unsigned int n = 1;
if (i < n) { }          // FALSE — i is converted to unsigned, becoming
                        // 4294967295. Enable -Wsign-compare.

// ⚠ SIZES ARE NOT GUARANTEED. int is usually 32 bits but the standard
//   only requires 16. Use the exact-width types when it matters:
//     int8_t int16_t int32_t int64_t and their uint counterparts
//   size_t is unsigned and is the correct type for sizes and indices —
//   which means a reverse loop written as "for (size_t i = n-1; i >= 0; i--)"
//   never terminates, because i >= 0 is always true.

// BIT OPERATIONS
x & mask        // test
x | flag        // set
x & ~flag       // clear
x ^ flag        // toggle
x << 3          // multiply by 8   ⚠ shifting by >= the width is UB
x >> 1          // divide by 2 (implementation-defined for negatives)

// A useful identity: x & (x - 1) clears the lowest set bit, so
// (x & (x - 1)) == 0 tests for a power of two.`,
      },
      {
        type: 'code',
        language: 'c',
        title: 'Floats, structs, and endianness',
        content: `// ── FLOATING POINT (IEEE 754) ───────────────────────────────────
// A float is sign + exponent + mantissa. Most decimal fractions have
// no exact binary representation, exactly as 1/3 has none in decimal.

0.1 + 0.2 == 0.3        // FALSE — the sum is 0.30000000000000004
// ✓ compare with a tolerance instead:
fabs(a - b) < 1e-9

// ⚠ NEVER USE FLOATS FOR MONEY. Store integer cents, or a decimal type.
//   Accumulated rounding across millions of transactions is a real and
//   expensive class of bug.

// Special values: +0.0 and -0.0 (which compare equal), infinity, and
// NaN — which is not equal to anything INCLUDING ITSELF. That is
// actually how isnan() can be implemented: x != x.
// Precision: float ~7 significant digits, double ~15. Beyond that,
// integers stop being exactly representable.

// ── STRUCT PADDING ──────────────────────────────────────────────
struct Bad  { char a; int b; char c; };   // likely 12 bytes
struct Good { int b; char a; char c; };   // likely 8 bytes
// The compiler inserts padding so each member sits on its natural
// alignment. Ordering members largest-first reduces waste, which
// matters when you have millions of them.
// sizeof tells you the truth; offsetof tells you where each sits.
// ⚠ Never memcmp two structs to compare them — the padding bytes are
//   uninitialised and may differ even when every member matches.

// ── ENDIANNESS ──────────────────────────────────────────────────
// The 32-bit value 0x12345678 in memory:
//   little-endian (x86, ARM default):  78 56 34 12
//   big-endian    (network byte order): 12 34 56 78
// It only matters when bytes cross a boundary: a file format, a
// network protocol, or shared memory between different machines.
// Convert explicitly at the boundary: htons, htonl, ntohs, ntohl.
// ⚠ Writing a struct straight to a file or socket bakes in both your
//   padding and your endianness. Serialise field by field instead.`,
      },
      {
        type: 'warning',
        title: 'Signed overflow is undefined; unsigned overflow is not',
        content: 'Unsigned arithmetic wraps predictably by definition. Signed overflow is undefined behaviour, so the compiler may assume it never occurs — which means a check written as `if (x + 1 < x)` can be optimised away entirely. Check before the operation, or use an unsigned type or a checked-arithmetic builtin.',
      },
      {
        type: 'tip',
        title: 'Print the bytes when something makes no sense',
        content: 'When a value is inexplicable, look at it as raw memory: `x/16xb &value` in gdb, or a small loop printing each byte in hex. Endianness confusion, unexpected padding, and misinterpreted types all become obvious immediately, and it takes about thirty seconds.',
      },
      {
        type: 'keypoints',
        items: [
          'Two\'s complement gives one more negative value than positive; unsigned wrapping is defined, signed overflow is not.',
          'Mixing signed and unsigned in a comparison converts the signed value — enable -Wsign-compare.',
          'size_t is unsigned, so a reverse loop using >= 0 never terminates.',
          'Most decimals are inexact in binary; compare floats with a tolerance and never use them for money.',
          'NaN is not equal to itself, which is how isnan can be implemented.',
          'Structs contain padding for alignment; ordering members largest-first reduces size, and memcmp on structs is unsafe.',
          'Convert to network byte order at protocol boundaries; never write a raw struct to a file or socket.',
        ],
      },
    ],
    exercises: [
      {
        id: 'low-7-ex1',
        title: 'Compute Struct Size With Padding',
        description: 'Model alignment rules. structSize(members) takes { name, size } in declaration order (size is also the alignment) and returns the total size in bytes: place each member at the next offset that is a multiple of its size, then round the final total up to a multiple of the LARGEST member size. Return 0 for no members.',
        type: 'coding',
        starterCode: `function structSize(members) {
  // pad each member to its alignment, then pad the total to the largest
}`,
        solution: `function structSize(members) {
  if (members.length === 0) return 0;

  let offset = 0;
  let maxAlign = 1;
  for (const m of members) {
    if (m.size > maxAlign) maxAlign = m.size;
    const pad = offset % m.size === 0 ? 0 : m.size - (offset % m.size);
    offset += pad + m.size;
  }
  const tailPad = offset % maxAlign === 0 ? 0 : maxAlign - (offset % maxAlign);
  return offset + tailPad;
}`,
        testCases: [
          {
            input: [[{ name: 'a', size: 1 }, { name: 'b', size: 4 }, { name: 'c', size: 1 }]],
            expected: 12,
            label: 'char, int, char — three bytes wasted on padding',
          },
          {
            input: [[{ name: 'b', size: 4 }, { name: 'a', size: 1 }, { name: 'c', size: 1 }]],
            expected: 8,
            label: 'Same members reordered — a third smaller',
          },
          {
            input: [[{ name: 'x', size: 4 }, { name: 'y', size: 4 }]],
            expected: 8,
            label: 'Already aligned, no padding',
          },
          { input: [[]], expected: 0, label: 'Empty struct' },
        ],
        hints: [
          'A member at offset 5 with size 4 must move to offset 8.',
          'The trailing padding makes arrays of the struct stay aligned.',
          'Compare tests 1 and 2 — the only difference is declaration order.',
        ],
      },
      {
        id: 'low-7-ex2',
        title: 'Swap Byte Order',
        description: 'Convert between endiannesses. swapEndian32(value) takes a 32-bit unsigned integer and returns it with the byte order reversed. For example 0x12345678 becomes 0x78563412. Use bit shifting and masking, and make sure the result is treated as unsigned (JavaScript bitwise operations produce signed 32-bit values, so apply >>> 0 at the end).',
        type: 'coding',
        starterCode: `function swapEndian32(value) {
  // move byte 0 to byte 3, byte 1 to byte 2, and so on
}`,
        solution: `function swapEndian32(value) {
  return (
    ((value & 0x000000ff) << 24) |
    ((value & 0x0000ff00) << 8) |
    ((value & 0x00ff0000) >>> 8) |
    ((value & 0xff000000) >>> 24)
  ) >>> 0;
}`,
        testCases: [
          { input: [0x12345678], expected: 0x78563412, label: 'The classic example' },
          { input: [0x000000ff], expected: 0xff000000, label: 'Lowest byte to highest' },
          { input: [0x00000000], expected: 0, label: 'Zero is symmetric' },
          { input: [0xffffffff], expected: 0xffffffff, label: 'All bits set is symmetric' },
          { input: [0x0000ffff], expected: 0xffff0000, label: 'Lower half to upper half' },
        ],
        hints: [
          'Mask one byte at a time, then shift it to its new position.',
          'Use >>> for the right shifts so the sign bit does not propagate.',
          'The final >>> 0 converts the signed result back to unsigned.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why does `0.1 + 0.2 == 0.3` evaluate to false?',
        options: [
          'A floating-point bug in the language',
          'Neither 0.1 nor 0.2 has an exact binary representation, so the sum is very slightly off — compare with a tolerance instead of for equality',
          'The comparison operator does not work on floats',
          'It is only false in some languages',
        ],
        correct: 1,
        explanation: 'Binary fractions can only represent sums of powers of two, so 0.1 is stored as a nearby approximation exactly as 1/3 cannot be written exactly in decimal. This is IEEE 754 behaviour and is identical in every language using it, which is why money should use integer cents.',
      },
      {
        question: 'This loop never terminates. Why? `for (size_t i = n - 1; i >= 0; i--)`',
        options: [
          'n is too large',
          'size_t is unsigned, so i >= 0 is always true — when i reaches 0 and decrements it wraps to a huge positive value',
          'The decrement should be a pre-decrement',
          'size_t cannot be used in loops',
        ],
        correct: 1,
        explanation: 'An unsigned value can never be negative, so the condition is a tautology. Iterate downward with `for (size_t i = n; i-- > 0;)`, which tests before decrementing and terminates correctly.',
      },
      {
        type: 'fill_blank',
        question: 'Reordering struct members largest-first reduces size by minimising [BLANK] inserted for alignment. Convert multi-byte values to network byte order at a protocol boundary because machines differ in [BLANK].',
        blanks: ['padding', 'endianness'],
        explanation: 'Each member must sit at an offset that is a multiple of its alignment, so char-int-char wastes bytes that int-char-char does not. Endianness only matters when bytes cross between systems, which is why htonl and ntohl exist for exactly those boundaries.',
      },
      {
        question: 'Why is signed integer overflow more dangerous than unsigned overflow?',
        options: [
          'It produces larger errors',
          'Unsigned wrapping is defined by the standard, but signed overflow is undefined behaviour — the compiler may assume it cannot happen and optimise away your overflow check entirely',
          'Signed types are slower',
          'They are equally safe',
        ],
        correct: 1,
        explanation: 'Because signed overflow is undefined, a check written as `if (x + 1 < x)` can legally be removed by the optimiser, since it can only be true when UB has occurred. Check before the operation, or use unsigned types or a checked-arithmetic builtin.',
      },
    ],
  },

  // ── 4. CONCURRENCY ─────────────────────────────────────────────────────────
  {
    id: 'low-8',
    title: 'Threads, Locks & Memory Ordering',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Concurrency in C exposes everything higher-level languages hide: your compiler reorders instructions, your CPU reorders them again, and each core has its own cache. Code that looks obviously correct can fail on one machine and pass on another, which is why the rules matter more here than almost anywhere else.',
      },
      {
        type: 'code',
        language: 'c',
        title: 'Threads and mutexes',
        content: `#include <pthread.h>

void *worker(void *arg) {
    int id = *(int *)arg;
    return NULL;
}

pthread_t t;
pthread_create(&t, NULL, worker, &id);
pthread_join(t, NULL);          // wait for it, or detach it — a thread
                                // that is neither joined nor detached
                                // leaks its stack and bookkeeping

// ⚠ A CLASSIC BUG: passing a pointer to a loop variable
for (int i = 0; i < 4; i++) {
    pthread_create(&t[i], NULL, worker, &i);   // ✗ every thread reads
}                                              //   the SAME i, which
                                               //   keeps changing
// ✓ give each thread its own copy
int *arg = malloc(sizeof(int));
*arg = i;
pthread_create(&t[i], NULL, worker, arg);      // the thread frees it

// ── MUTEX ───────────────────────────────────────────────────────
pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

pthread_mutex_lock(&lock);
shared_counter++;               // counter++ is READ, ADD, WRITE —
pthread_mutex_unlock(&lock);    // three steps, interruptible between

// ⚠ EVERY return path must unlock. An early return or a longjmp that
//   skips the unlock deadlocks every other thread permanently.

// ── CONDITION VARIABLE: wait for a state change without spinning ──
pthread_mutex_lock(&lock);
while (queue_is_empty()) {                   // ⚠ WHILE, not if —
    pthread_cond_wait(&cond, &lock);         //   spurious wakeups are
}                                            //   permitted, and another
item = dequeue();                            //   thread may have taken
pthread_mutex_unlock(&lock);                 //   the item first
// The wait atomically releases the mutex and reacquires it on wake.

// ── DEADLOCK ────────────────────────────────────────────────────
// Thread A: lock(m1) then lock(m2)
// Thread B: lock(m2) then lock(m1)     -> both wait forever
// ✓ Always acquire locks in a consistent global order, and hold them
//   for as short a time as possible.`,
      },
      {
        type: 'code',
        language: 'c',
        title: 'Atomics, memory ordering, and what breaks silently',
        content: `// ⚠ THE CENTRAL PROBLEM: a data race is UNDEFINED BEHAVIOUR, not
//   merely "you get an old value". The compiler assumes no races
//   exist, so it may cache a variable in a register forever, reorder
//   your stores, or delete a loop entirely.

// ✗ BROKEN: the compiler may hoist the read out of the loop
bool done = false;
while (!done) { }               // can become while (true) { }

// ✓ ATOMIC — C11
#include <stdatomic.h>
atomic_bool done = false;
while (!atomic_load(&done)) { }

atomic_int counter = 0;
atomic_fetch_add(&counter, 1);  // a single indivisible operation

// ⚠ volatile IS NOT FOR THREADS. It prevents the compiler caching a
//   value in a register, which is what memory-mapped hardware
//   registers need — but it provides NO atomicity and NO ordering
//   guarantees between cores. Use atomics for threads and volatile
//   for hardware.

// ── MEMORY ORDERING ─────────────────────────────────────────────
// Each core has its own cache and store buffer, so writes become
// visible to other cores in an order you did not write.
//   memory_order_relaxed   atomic, but no ordering with other accesses
//                          — fine for a statistics counter
//   acquire / release      a release store is visible to any acquire
//                          load that reads it, along with everything
//                          written before it. This is the pairing you
//                          want for a lock or a flag.
//   seq_cst                one total order everyone agrees on. The
//                          DEFAULT, the easiest to reason about, and
//                          the slowest.
// Start with seq_cst. Only relax it with a benchmark proving it
// matters and a clear argument that it is still correct.

// ── FALSE SHARING: a performance trap, not a correctness one ─────
struct { int a; int b; } counters;    // ✗ likely the same cache line
// Two cores updating a and b independently still fight over the line,
// which can be dramatically slower than no sharing at all. Pad each
// counter to its own cache line (typically 64 bytes).

// ── THE TOOL THAT FINDS THESE ───────────────────────────────────
// gcc -fsanitize=thread          ThreadSanitizer detects real data
//                                races at runtime. Races are timing
//                                dependent and may not reproduce for
//                                months — TSan finds them deliberately.`,
      },
      {
        type: 'warning',
        title: 'volatile does not make code thread-safe',
        content: 'It is a persistent misconception. volatile tells the compiler not to cache a value in a register, which is exactly right for memory-mapped hardware registers that change outside the program. It provides no atomicity and no inter-core ordering, so a volatile counter incremented from two threads still loses updates. Use atomics for concurrency and volatile for hardware.',
      },
      {
        type: 'tip',
        title: 'Run your test suite under ThreadSanitizer',
        content: 'Data races are timing dependent and can pass thousands of runs before failing in production at the worst possible moment. TSan instruments memory accesses and reports a race the first time the pattern occurs, with both stacks — turning a bug you might chase for months into one you fix in an afternoon.',
      },
      {
        type: 'keypoints',
        items: [
          'A data race is undefined behaviour, so the compiler may cache, reorder, or eliminate your code.',
          'Threads must be joined or detached, and each needs its own copy of any per-thread argument.',
          'Every return path must unlock, or other threads deadlock permanently.',
          'Wait on a condition variable in a while loop — spurious wakeups are permitted.',
          'Acquire locks in a consistent global order to prevent deadlock.',
          'volatile is for hardware registers, not threads; use atomics for concurrency.',
          'Start with sequentially consistent ordering and only relax it with a benchmark and an argument.',
        ],
      },
    ],
    exercises: [
      {
        id: 'low-8-ex1',
        title: 'Detect Lock Ordering Deadlocks',
        description: 'Inconsistent lock order causes deadlock. hasDeadlockRisk(threads) takes { name, locks } where locks is the ordered list a thread acquires, and returns true if any two threads acquire the same PAIR of locks in opposite relative order. Compare every pair of locks within each thread against every other thread.',
        type: 'coding',
        starterCode: `function hasDeadlockRisk(threads) {
  // for each thread, record every (earlier, later) lock pair;
  // a reversed pair in another thread is a deadlock risk
}`,
        solution: `function hasDeadlockRisk(threads) {
  const pairs = new Set();

  for (const thread of threads) {
    const { locks } = thread;
    for (let i = 0; i < locks.length; i++) {
      for (let j = i + 1; j < locks.length; j++) {
        if (pairs.has(\`\${locks[j]}|\${locks[i]}\`)) return true;
        pairs.add(\`\${locks[i]}|\${locks[j]}\`);
      }
    }
  }
  return false;
}`,
        testCases: [
          {
            input: [[{ name: 'A', locks: ['m1', 'm2'] }, { name: 'B', locks: ['m2', 'm1'] }]],
            expected: true,
            label: 'The classic two-lock deadlock',
          },
          {
            input: [[{ name: 'A', locks: ['m1', 'm2'] }, { name: 'B', locks: ['m1', 'm2'] }]],
            expected: false,
            label: 'Consistent order is safe',
          },
          {
            input: [[
              { name: 'A', locks: ['m1', 'm2', 'm3'] },
              { name: 'B', locks: ['m3', 'm1'] },
            ]],
            expected: true,
            label: 'm1 before m3 in A, m3 before m1 in B',
          },
          {
            input: [[{ name: 'A', locks: ['m1'] }]],
            expected: false,
            label: 'A single lock cannot deadlock this way',
          },
        ],
        hints: [
          'Every pair (i, j) with i before j records an ordering constraint.',
          'Check for the reversed pair before adding the current one.',
          'This is exactly why "always lock in a consistent global order" works.',
        ],
      },
      {
        id: 'low-8-ex2',
        title: 'Model a Lost Update',
        description: 'Show why an unguarded increment loses data. simulateIncrement(operations, useLock) processes { thread, phase } entries where phase is "read", "add", or "write", modelling counter++ as three steps. Each thread keeps its own register value read from the shared counter. With useLock true, assume perfect mutual exclusion so the final value equals the number of complete write operations. Without it, a write stores that thread\'s register value. Return the final counter value, starting from 0.',
        type: 'coding',
        starterCode: `function simulateIncrement(operations, useLock) {
  // locked: every write counts
  // unlocked: a write stores that thread's own read value + 1
}`,
        solution: `function simulateIncrement(operations, useLock) {
  if (useLock) {
    return operations.filter(op => op.phase === 'write').length;
  }

  let counter = 0;
  const registers = new Map();

  for (const op of operations) {
    if (op.phase === 'read') registers.set(op.thread, counter);
    else if (op.phase === 'add') registers.set(op.thread, (registers.get(op.thread) ?? 0) + 1);
    else if (op.phase === 'write') counter = registers.get(op.thread) ?? counter;
  }
  return counter;
}`,
        testCases: [
          {
            input: [[
              { thread: 'A', phase: 'read' }, { thread: 'A', phase: 'add' }, { thread: 'A', phase: 'write' },
              { thread: 'B', phase: 'read' }, { thread: 'B', phase: 'add' }, { thread: 'B', phase: 'write' },
            ], false],
            expected: 2,
            label: 'No interleaving — both increments survive',
          },
          {
            input: [[
              { thread: 'A', phase: 'read' }, { thread: 'B', phase: 'read' },
              { thread: 'A', phase: 'add' }, { thread: 'B', phase: 'add' },
              { thread: 'A', phase: 'write' }, { thread: 'B', phase: 'write' },
            ], false],
            expected: 1,
            label: 'Interleaved — one increment is lost',
          },
          {
            input: [[
              { thread: 'A', phase: 'read' }, { thread: 'B', phase: 'read' },
              { thread: 'A', phase: 'add' }, { thread: 'B', phase: 'add' },
              { thread: 'A', phase: 'write' }, { thread: 'B', phase: 'write' },
            ], true],
            expected: 2,
            label: 'The lock prevents the loss',
          },
        ],
        hints: [
          'Each thread reads into its own register, so a stale read persists.',
          'The write stores whatever that thread computed, overwriting the other.',
          'Compare tests 2 and 3 — identical interleaving, different outcome.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why is `while (!done) { }` with a plain bool potentially an infinite loop even after another thread sets done?',
        options: [
          'The other thread never actually runs',
          'A data race is undefined behaviour, so the compiler may cache done in a register and never re-read it — making the loop unconditional',
          'Booleans cannot be shared between threads',
          'The loop needs a sleep call',
        ],
        correct: 1,
        explanation: 'Because the standard says no data races exist, the compiler may legally assume nothing else modifies done and hoist the read out of the loop. An atomic_bool with atomic_load forces a real read each iteration and provides the necessary ordering.',
      },
      {
        question: 'Why must a condition variable wait be inside a while loop rather than an if?',
        options: [
          'while is faster',
          'Spurious wakeups are permitted, and another thread may consume the state before you reacquire the lock — so the condition must be rechecked after waking',
          'if does not compile with pthreads',
          'It prevents deadlock',
        ],
        correct: 1,
        explanation: 'A wait can return without the condition being true, either spuriously or because a different waiter was woken first and took the item. Rechecking in a loop is the only correct pattern, and using if is one of the most common concurrency bugs in C.',
      },
      {
        type: 'fill_blank',
        question: '[BLANK] tells the compiler not to cache a value in a register and is meant for hardware registers, not thread safety. Two counters sharing a cache line cause [BLANK] sharing, which is a performance problem rather than a correctness one.',
        blanks: ['volatile', 'false'],
        explanation: 'volatile provides no atomicity or inter-core ordering, so a volatile counter still loses increments. False sharing occurs when independent variables occupy one cache line and cores repeatedly invalidate each other — padding each to its own line fixes it.',
      },
      {
        question: 'How do you reliably find data races in a C program?',
        options: [
          'Run the test suite many times and watch for failures',
          'Build with -fsanitize=thread — ThreadSanitizer instruments memory accesses and reports a race the first time the pattern occurs, with both stack traces',
          'Add more locks everywhere',
          'Code review alone',
        ],
        correct: 1,
        explanation: 'Races depend on timing and can pass thousands of runs before failing in production. TSan detects the unsynchronised access pattern itself rather than waiting for an unlucky schedule, which converts a months-long intermittent bug into a specific, reproducible report.',
      },
    ],
  },

  // ── 5. SYSTEMS PROGRAMMING ─────────────────────────────────────────────────
  {
    id: 'low-9',
    title: 'Systems Programming in C',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'C is the language the operating system speaks. Files, processes, sockets, and memory mapping are all reached through a small set of system calls with a consistent style — and once you know the conventions, unfamiliar ones become readable rather than intimidating.',
      },
      {
        type: 'code',
        language: 'c',
        title: 'File descriptors and the error convention',
        content: `#include <unistd.h>
#include <fcntl.h>
#include <errno.h>

int fd = open("data.txt", O_RDONLY);
if (fd == -1) {                      // ⚠ THE CONVENTION: -1 means error
    perror("open");                  // prints the message for errno
    return 1;
}

char buf[4096];
ssize_t n = read(fd, buf, sizeof(buf));
// ⚠ A SHORT READ IS NOT AN ERROR. read may return fewer bytes than
//   requested, especially on sockets and pipes. Loop until you have
//   what you need or hit end of file:
size_t total = 0;
while (total < want) {
    ssize_t r = read(fd, buf + total, want - total);
    if (r == 0) break;                       // end of file
    if (r == -1) {
        if (errno == EINTR) continue;        // interrupted by a signal —
        perror("read");                      // retry, do not fail
        break;
    }
    total += r;
}
close(fd);

// ⚠ errno is only meaningful IMMEDIATELY after a failure. Any
//   intervening library call may overwrite it, including printf.

// FILE DESCRIPTORS are small integers indexing a per-process table.
//   0 stdin, 1 stdout, 2 stderr. Files, sockets, and pipes are all
//   fds, which is why read and write work on all of them.
// ⚠ Leaking descriptors eventually exhausts the per-process limit and
//   every subsequent open fails. Close what you open.

// ── mmap: map a file into memory ────────────────────────────────
void *addr = mmap(NULL, len, PROT_READ, MAP_PRIVATE, fd, 0);
// Access it as ordinary memory with no read() calls. Excellent for
// large files and random access; poor for sequential streaming, and a
// page fault blocks invisibly with no syscall to observe.
munmap(addr, len);`,
      },
      {
        type: 'code',
        language: 'c',
        title: 'Processes, pipes, and sockets',
        content: `// ── fork and exec ───────────────────────────────────────────────
pid_t pid = fork();              // returns TWICE: 0 in the child,
if (pid == 0) {                  // the child's pid in the parent
    execlp("ls", "ls", "-l", NULL);   // REPLACES this process image
    _exit(127);                       // only reached if exec failed
} else if (pid > 0) {
    int status;
    waitpid(pid, &status, 0);         // ⚠ reap it, or it becomes a
    if (WIFEXITED(status)) {          //   zombie holding a pid
        int code = WEXITSTATUS(status);
    }
}
// fork is cheap because of copy-on-write: pages are shared read-only
// and duplicated only when written.

// ── PIPES: connect two processes ────────────────────────────────
int fds[2];
pipe(fds);                       // fds[0] read end, fds[1] write end
// ⚠ CLOSE THE ENDS YOU DO NOT USE. A reader that leaves the write end
//   open never sees end-of-file and hangs forever — one of the most
//   common pipe bugs.
// ⚠ Writing to a pipe whose read end is closed raises SIGPIPE, which
//   terminates the process by default. Handle or ignore it.

// ── SOCKETS: the same read/write on a network fd ────────────────
int s = socket(AF_INET, SOCK_STREAM, 0);
int opt = 1;
setsockopt(s, SOL_SOCKET, SO_REUSEADDR, &opt, sizeof(opt));
// ⚠ Without SO_REUSEADDR, restarting a server fails with "Address
//   already in use" while the old socket sits in TIME_WAIT.
bind(s, (struct sockaddr *)&addr, sizeof(addr));
listen(s, 128);
int client = accept(s, NULL, NULL);
// Then read and write exactly as with a file — and handle short
// writes, because write may also transfer fewer bytes than requested.

// ── SIGNALS ─────────────────────────────────────────────────────
signal(SIGINT, handler);         // prefer sigaction in real code
// ⚠ A handler may only call async-signal-safe functions. printf and
//   malloc are NOT safe: a signal can arrive while malloc holds its
//   internal lock, and calling it again deadlocks or corrupts the heap.
//   Set a volatile sig_atomic_t flag and act on it in the main loop.`,
      },
      {
        type: 'warning',
        title: 'Always check the return value of every system call',
        content: 'open, read, write, close, and malloc can all fail, and C will not stop you using the result. An unchecked -1 used as a file descriptor, or an unchecked NULL from malloc, produces a crash far from the cause. Checking every call is tedious and it is the single habit that separates robust C from fragile C.',
      },
      {
        type: 'tip',
        title: 'strace answers "what is it actually doing?"',
        content: 'Running `strace ./program` prints every system call with its arguments and result. When a program cannot find a config file, gets a permission error, or hangs, strace usually shows the exact path it tried and the exact errno within seconds — far faster than reading code.',
      },
      {
        type: 'keypoints',
        items: [
          'System calls return -1 on error and set errno, which is only valid immediately afterwards.',
          'Short reads and writes are normal — loop until complete, and retry on EINTR.',
          'File descriptors are integers; files, pipes, and sockets share the same read/write API.',
          'fork returns twice and is cheap through copy-on-write; exec replaces the process image.',
          'Reap children with waitpid or they become zombies holding pids.',
          'Close unused pipe ends, or the reader never sees end-of-file.',
          'Signal handlers may only call async-signal-safe functions — set a flag instead.',
        ],
      },
    ],
    exercises: [
      {
        id: 'low-9-ex1',
        title: 'Handle Short Reads Correctly',
        description: 'Implement a complete read loop. readFully(chunks, want) takes the sequence of values read() would return — a positive count, 0 for end of file, or -1 for an error — and returns { bytesRead, status }. Accumulate positive counts until you reach want (status "complete"), stop at 0 (status "eof"), and stop at -1 (status "error"). A -1 that appears as the value -2 represents EINTR and must be RETRIED, contributing nothing and not stopping the loop.',
        type: 'coding',
        starterCode: `function readFully(chunks, want) {
  // positive: accumulate. 0: eof. -1: error. -2: EINTR, retry.
}`,
        solution: `function readFully(chunks, want) {
  let bytesRead = 0;

  for (const r of chunks) {
    if (r === -2) continue;                  // EINTR: retry
    if (r === -1) return { bytesRead, status: 'error' };
    if (r === 0) return { bytesRead, status: 'eof' };
    bytesRead += r;
    if (bytesRead >= want) return { bytesRead, status: 'complete' };
  }
  return { bytesRead, status: bytesRead >= want ? 'complete' : 'eof' };
}`,
        testCases: [
          {
            input: [[100, 100, 100], 300],
            expected: { bytesRead: 300, status: 'complete' },
            label: 'Three short reads make a complete one',
          },
          {
            input: [[100, 0], 300],
            expected: { bytesRead: 100, status: 'eof' },
            label: 'End of file before the full amount',
          },
          {
            input: [[100, -2, 200], 300],
            expected: { bytesRead: 300, status: 'complete' },
            label: 'EINTR is retried, not treated as failure',
          },
          {
            input: [[100, -1], 300],
            expected: { bytesRead: 100, status: 'error' },
            label: 'A real error stops the loop',
          },
        ],
        hints: [
          'EINTR must be skipped without counting or failing.',
          'Check the accumulated total against want after each successful read.',
          'Treating a short read as an error is a very common C bug.',
        ],
      },
      {
        id: 'low-9-ex2',
        title: 'Track File Descriptor Leaks',
        description: 'Descriptor exhaustion breaks everything. trackDescriptors(operations, limit) processes ["open", name] and ["close", name] and returns { open, leaked, failedOpens } — the count currently open, the names still open at the end in first-opened order, and how many opens failed because the limit was already reached. A close of something not open is ignored.',
        type: 'coding',
        starterCode: `function trackDescriptors(operations, limit) {
  // opens fail once the limit is reached; anything still open at the
  // end has leaked
}`,
        solution: `function trackDescriptors(operations, limit) {
  const openSet = new Map();
  let failedOpens = 0;

  for (const [op, name] of operations) {
    if (op === 'open') {
      if (openSet.size >= limit) failedOpens++;
      else openSet.set(name, true);
    } else if (op === 'close') {
      openSet.delete(name);
    }
  }
  return { open: openSet.size, leaked: [...openSet.keys()], failedOpens };
}`,
        testCases: [
          {
            input: [[['open', 'a'], ['close', 'a']], 10],
            expected: { open: 0, leaked: [], failedOpens: 0 },
            label: 'Balanced open and close',
          },
          {
            input: [[['open', 'a'], ['open', 'b'], ['close', 'a']], 10],
            expected: { open: 1, leaked: ['b'], failedOpens: 0 },
            label: 'One descriptor leaked',
          },
          {
            input: [[['open', 'a'], ['open', 'b'], ['open', 'c']], 2],
            expected: { open: 2, leaked: ['a', 'b'], failedOpens: 1 },
            label: 'Limit reached — the third open fails',
          },
          {
            input: [[['close', 'ghost']], 10],
            expected: { open: 0, leaked: [], failedOpens: 0 },
            label: 'Closing something never opened',
          },
        ],
        hints: [
          'A Map preserves insertion order for the leaked list.',
          'Check the limit before recording the open.',
          'In a long-running server, leaked descriptors eventually break every new connection.',
        ],
      },
    ],
    quiz: [
      {
        question: 'read() returns 40 when you asked for 100 bytes. What does that mean?',
        options: [
          'An error occurred',
          'A short read, which is completely normal — especially on sockets and pipes. Loop until you have what you need or reach end of file',
          'The file is only 40 bytes',
          'The buffer was too small',
        ],
        correct: 1,
        explanation: 'read returns what is available now rather than blocking for the full amount. Treating this as an error or assuming the buffer is full is a very common bug that appears only under load or on slow connections. Correct code always loops.',
      },
      {
        question: 'A process reading from a pipe never sees end-of-file and hangs. What is the usual cause?',
        options: [
          'The writer is too slow',
          'The reader still has the WRITE end of the pipe open, so the kernel cannot signal that no writers remain. Close the ends you do not use',
          'The pipe buffer is too small',
          'A missing fflush call',
        ],
        correct: 1,
        errorNote: '',
        explanation: 'End-of-file on a pipe means every write descriptor has been closed. If the reading process inherited the write end from fork and never closed it, one writer always exists — itself — so the read blocks forever.',
      },
      {
        type: 'fill_blank',
        question: 'System calls signal failure by returning [BLANK] and setting errno, which is only meaningful immediately afterwards. Setting SO_[BLANK]ADDR lets a server rebind a port still lingering in TIME_WAIT after a restart.',
        blanks: ['-1', 'REUSE'],
        explanation: 'Any intervening library call, including printf, may overwrite errno, so capture it at once if you need it later. Without SO_REUSEADDR, restarting a server commonly fails with "Address already in use" for a minute or two after it stops.',
      },
      {
        question: 'Why can a signal handler not safely call printf or malloc?',
        options: [
          'They are too slow for a handler',
          'A signal can interrupt the program at any point, including while malloc holds its internal lock — calling it again from the handler can deadlock or corrupt the heap',
          'Handlers cannot perform I/O at all',
          'The compiler forbids it',
        ],
        correct: 1,
        explanation: 'Only async-signal-safe functions are guaranteed re-entrant. printf and malloc are not, and the failure is timing dependent so it may pass for months. The standard pattern is to set a volatile sig_atomic_t flag and do the real work in the main loop.',
      },
    ],
  },

  // ── 6. OPTIMIZATION ────────────────────────────────────────────────────────
  {
    id: 'low-10',
    title: 'Performance, Caches & Optimization',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'At this level performance is dominated by memory, not arithmetic. A cache miss costs roughly as much as hundreds of instructions, so how you lay data out usually matters far more than how clever your loop is — and this is exactly the intuition that low-level work builds and that transfers everywhere else.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The memory hierarchy is the whole story',
        content: `APPROXIMATE COSTS on a modern CPU
  register            0 cycles
  L1 cache          ~4 cycles       (~32-64 KB)
  L2 cache         ~12 cycles       (~256 KB - 1 MB)
  L3 cache         ~40 cycles       (~8-32 MB, shared)
  main memory     ~200-300 cycles   (~200x slower than L1)
  SSD              ~100,000+ cycles

  A main memory access costs roughly as much as a couple of hundred
  arithmetic instructions. THIS is why data layout dominates.

CACHE LINES: memory moves in 64-byte lines, never single bytes.
  Touching one byte pulls in 64. Use all of them or you are wasting
  most of every fetch.

⚠ ROW-MAJOR vs COLUMN-MAJOR — the canonical demonstration
  C stores 2D arrays row by row.
    for (i) for (j) sum += a[i][j];   // ✓ sequential — every line fully used
    for (j) for (i) sum += a[i][j];   // ✗ strided — a new cache line per
                                      //   access, often 5-10x slower
  Identical arithmetic. The only difference is memory order.

STRUCT OF ARRAYS vs ARRAY OF STRUCTS
  struct P { float x, y, z; int id; char name[64]; };
  struct P people[10000];
  // Summing every x pulls in the names too — most of each cache line
  // is wasted on data you did not want.
  struct { float x[10000], y[10000], z[10000]; } soa;
  // Now summing x touches only x. Often several times faster, and it
  // also enables vectorisation.

PREDICTABLE ACCESS IS PREFETCHABLE. The CPU detects sequential and
  fixed-stride patterns and fetches ahead. Pointer chasing through a
  linked list defeats this entirely, which is a large part of why an
  array often beats a linked list even for insertions.

BRANCH PREDICTION: a mispredicted branch costs ~15-20 cycles.
  Sorting data before a conditional loop can make it dramatically
  faster purely because the branch becomes predictable — a famous and
  genuinely surprising result. Branchless alternatives (arithmetic or
  conditional moves) help in hot loops.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Measuring, and what is actually worth doing',
        content: `⚠ MEASURE FIRST, ALWAYS. Intuition about performance is unreliable
  even for experienced engineers, and the bottleneck is regularly
  somewhere nobody expected.

  perf stat ./app          cycles, instructions, cache misses, branch
                           misses — the fastest overall picture
  perf record ./app        sample where time is spent
  perf report              browse it
  valgrind --tool=cachegrind ./app     precise cache simulation
  Flame graphs turn a profile into something readable at a glance.

  KEY RATIOS from perf stat
    IPC (instructions per cycle)  below ~1 suggests stalling on memory
    cache-miss rate               high means a layout problem
    branch-miss rate              high means unpredictable conditionals

WHAT ACTUALLY HELPS, in order
  1. A BETTER ALGORITHM. No amount of micro-optimisation beats
     changing the complexity class.
  2. BETTER DATA LAYOUT. Sequential access, structure of arrays,
     smaller structs, fewer pointers.
  3. LET THE COMPILER WORK. -O2 or -O3, and -march=native when you
     control the target. Modern compilers vectorise, inline, and unroll
     better than hand-written attempts.
  4. ONLY THEN micro-optimise the measured hot loop.

WHAT USUALLY DOES NOT HELP
  ✗ replacing multiplication with shifts — the compiler already does it
  ✗ the register keyword — ignored by modern compilers
  ✗ manual loop unrolling — usually worse than the compiler's version
  ✗ inline everywhere — code bloat evicts your instruction cache
  ✗ premature SIMD by hand before checking auto-vectorisation

RESTRICT is a genuine exception worth knowing:
  void add(int *restrict a, int *restrict b, int n);
  It promises the pointers do not alias, which lets the compiler
  vectorise a loop it otherwise cannot. ⚠ If they DO overlap, the
  behaviour is undefined and the result is silently wrong.

⚠ BENCHMARK HONESTLY: use realistic data sizes, warm up, run many
  iterations, and make sure the optimiser cannot delete the work you
  are timing because the result is unused. Microbenchmarks mislead
  constantly.`,
      },
      {
        type: 'warning',
        title: 'Optimising without measuring usually wastes the effort',
        content: 'Engineers routinely spend days on code that accounts for a small fraction of runtime while the real cost sits somewhere they never suspected. Profile first, fix what the profiler names, then measure again to confirm it actually helped. An unmeasured optimisation is a guess you now have to maintain.',
      },
      {
        type: 'tip',
        title: 'Try swapping the loop order first',
        content: 'When a loop over a 2D array is slow, check whether it walks memory sequentially. Exchanging the loop order so the innermost index is contiguous frequently produces a several-fold speedup for a one-line change, with no algorithmic work at all — and it demonstrates the memory hierarchy more convincingly than any explanation.',
      },
      {
        type: 'keypoints',
        items: [
          'Main memory is roughly 200x slower than L1, so data layout usually matters more than instruction count.',
          'Memory moves in 64-byte cache lines — use all of a line or you waste most of the fetch.',
          'Row-major traversal is sequential in C; the wrong loop order can be many times slower.',
          'Structure of arrays beats array of structs when you touch only some fields.',
          'Pointer chasing defeats hardware prefetching, which is why arrays often beat linked lists.',
          'Priority: better algorithm, better layout, let the compiler optimise, then micro-optimise what you measured.',
          'restrict enables vectorisation but is undefined behaviour if the pointers actually alias.',
        ],
      },
    ],
    exercises: [
      {
        id: 'low-10-ex1',
        title: 'Count Cache Lines Touched',
        description: 'Show why traversal order matters. cacheLinesTouched(rows, cols, elementSize, lineSize, order) returns how many distinct 64-byte-style lines are touched walking a row-major 2D array. For "row-major" order the access is sequential, so it is ceil(rows × cols × elementSize / lineSize). For "column-major" each access lands on a different line when the row stride is at least lineSize, giving rows × cols; if the row stride is smaller, fall back to the sequential count.',
        type: 'coding',
        starterCode: `function cacheLinesTouched(rows, cols, elementSize, lineSize, order) {
  // row-major: sequential. column-major: a new line per access when
  // the row stride is at least one line.
}`,
        solution: `function cacheLinesTouched(rows, cols, elementSize, lineSize, order) {
  const totalBytes = rows * cols * elementSize;
  const sequential = Math.ceil(totalBytes / lineSize);

  if (order === 'row-major') return sequential;

  const rowStride = cols * elementSize;
  return rowStride >= lineSize ? rows * cols : sequential;
}`,
        testCases: [
          {
            input: [1000, 1000, 4, 64, 'row-major'],
            expected: 62500,
            label: 'Sequential — 16 elements share each line',
          },
          {
            input: [1000, 1000, 4, 64, 'column-major'],
            expected: 1000000,
            label: 'Strided — a separate line for every access, 16x worse',
          },
          {
            input: [10, 4, 4, 64, 'column-major'],
            expected: 3,
            label: 'A tiny row fits inside one line, so striding costs nothing',
          },
        ],
        hints: [
          'Sequential access shares each line across lineSize/elementSize accesses.',
          'The row stride decides whether consecutive column accesses land on different lines.',
          'The ratio in tests 1 and 2 is the speedup from swapping loop order.',
        ],
      },
      {
        id: 'low-10-ex2',
        title: 'Compare Struct Layouts',
        description: 'Quantify structure-of-arrays. bytesFetched(count, structSize, fieldSize, lineSize, layout) returns how many bytes are pulled from memory to read ONE field from every element. For "aos" (array of structs) each element occupies structSize, so reading one field touches ceil(structSize / lineSize) lines per element when structSize is at least lineSize, otherwise the elements are packed and the total is ceil(count × structSize / lineSize) lines. For "soa" the fields are contiguous: ceil(count × fieldSize / lineSize) lines. Return the line count multiplied by lineSize.',
        type: 'coding',
        starterCode: `function bytesFetched(count, structSize, fieldSize, lineSize, layout) {
  // soa: only the field array is touched
  // aos: the whole struct is dragged in
}`,
        solution: `function bytesFetched(count, structSize, fieldSize, lineSize, layout) {
  let lines;
  if (layout === 'soa') {
    lines = Math.ceil((count * fieldSize) / lineSize);
  } else if (structSize >= lineSize) {
    lines = count * Math.ceil(structSize / lineSize);
  } else {
    lines = Math.ceil((count * structSize) / lineSize);
  }
  return lines * lineSize;
}`,
        testCases: [
          {
            input: [1000, 80, 4, 64, 'aos'],
            expected: 128000,
            label: 'Each 80-byte struct spans two lines',
          },
          {
            input: [1000, 80, 4, 64, 'soa'],
            expected: 4032,
            label: 'Only the field array is fetched — over 30x less',
          },
          {
            input: [1000, 16, 4, 64, 'aos'],
            expected: 16000,
            label: 'Small structs pack, so the penalty is smaller',
          },
          {
            input: [1000, 16, 4, 64, 'soa'],
            expected: 4032,
            label: 'Structure of arrays still wins',
          },
        ],
        hints: [
          'Structure of arrays only ever touches the field you asked for.',
          'A struct at least as large as a line means at least one line per element.',
          'Compare tests 1 and 2 — same data, a large difference in memory traffic.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Two loops sum the same 2D array with identical arithmetic, but one is far slower. Why?',
        options: [
          'The compiler optimises one better by chance',
          'One walks memory sequentially and the other strides across rows — C stores arrays row-major, so column-first access touches a new cache line on almost every read',
          'One uses more registers',
          'Integer versus floating-point addition',
        ],
        correct: 1,
        explanation: 'Memory is fetched in 64-byte lines. Row-major traversal uses every element of each line; column-major discards most of each fetch and returns for the next. The instruction count is the same — the memory traffic differs by an order of magnitude.',
      },
      {
        question: 'Roughly how much slower is a main memory access than an L1 cache hit?',
        options: ['About 2x', 'About 10x', 'About 200x', 'About the same'],
        correct: 2,
        explanation: 'L1 is around 4 cycles and main memory around 200-300. That gap is why data layout dominates performance at this level: a cache miss costs about as much as a couple of hundred arithmetic instructions, so avoiding misses beats avoiding work.',
      },
      {
        type: 'fill_blank',
        question: 'Memory is transferred in 64-byte cache [BLANK], so touching one byte fetches all of them. Marking pointers [BLANK] promises they do not alias, which lets the compiler vectorise — but it is undefined behaviour if they actually overlap.',
        blanks: ['lines', 'restrict'],
        explanation: 'Because whole lines are fetched, using all of a line is effectively free while scattering across many is expensive. restrict removes the compiler\'s obligation to assume two pointers might reference the same memory, unlocking optimisations it otherwise cannot apply safely.',
      },
      {
        question: 'Which optimisation is most likely to be worth your time?',
        options: [
          'Replacing multiplications with bit shifts',
          'Improving data layout so hot loops access memory sequentially',
          'Adding the register keyword to hot variables',
          'Manually unrolling loops',
        ],
        correct: 1,
        explanation: 'The compiler already converts multiplications to shifts, ignores register entirely, and unrolls better than hand-written attempts. Layout is something it cannot change for you, and it directly addresses the memory bottleneck that dominates at this level.',
      },
    ],
  },
];
