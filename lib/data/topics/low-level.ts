import type { Topic } from '../../types';
import { lowLevelExtraLessons } from './low-level-expanded';

export const lowLevelTopic: Topic = {
  id: 'low-level',
  title: 'Low-Level Programming',
  description: 'Go beneath the abstractions — learn C, pointers, memory management, assembly, and embedded systems programming.',
  icon: '⚙️',
  color: 'bg-orange-500/10',
  textColor: 'text-orange-400',
  borderColor: 'border-orange-500/30',
  difficulty: 'Advanced',
  tags: ['C', 'Assembly', 'Pointers', 'Embedded', 'Linking', 'gdb', 'Sanitizers', 'Concurrency', 'Syscalls', 'Caches'],
  lessons: [

    // ── LESSON 1: C FUNDAMENTALS ──────────────────────────────────────────────
    {
      id: 'low-1',
      title: 'C Programming Fundamentals',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'C is the foundation of modern computing. The Linux kernel, Python interpreter, SQLite, Redis, and virtually every operating system are written in C. Learning C teaches you what every higher-level language is actually doing under the hood: how memory is laid out, what a function call really costs, and why data types have sizes. C gives you complete control — and complete responsibility.',
        },
        {
          type: 'text',
          content: 'C is a compiled language. Your source code (.c files) goes through a preprocessor, compiler, assembler, and linker before becoming machine code. Unlike Python or JavaScript, there is no garbage collector, no runtime safety net, and no exceptions — just you, the hardware, and the C standard library.',
        },
        {
          type: 'code',
          language: 'c',
          title: 'Types, variables, and the compilation pipeline',
          content: `// Every C program starts with #include for library headers
#include <stdio.h>    // printf, scanf, fgets
#include <stdlib.h>   // malloc, free, exit
#include <string.h>   // strlen, strcpy, memcpy

// Primitive types — sizes matter in C (platform-dependent)
int    i = 42;         // typically 4 bytes, signed
long   l = 1234567890L;
char   c = 'A';        // 1 byte — stores ASCII value (65)
float  f = 3.14f;      // 4 bytes, single precision
double d = 3.14159265; // 8 bytes, double precision

// Fixed-width types from <stdint.h> — always exact size
#include <stdint.h>
uint8_t  byte = 255;      // 0–255
int32_t  word = -2147483648;
uint64_t big  = 18446744073709551615ULL;

// sizeof() — crucial for portable code
printf("int:    %zu bytes\\n", sizeof(int));     // usually 4
printf("long:   %zu bytes\\n", sizeof(long));    // 8 on 64-bit
printf("char:   %zu bytes\\n", sizeof(char));    // always 1
printf("double: %zu bytes\\n", sizeof(double));  // usually 8

// Arrays — contiguous block of same type in memory
int scores[5] = {95, 87, 78, 92, 88};
printf("scores[2] = %d\\n", scores[2]);   // 78
printf("array size = %zu\\n", sizeof(scores) / sizeof(scores[0]));  // 5

// C strings — null-terminated character arrays
char name[] = "Alice";    // {'A','l','i','c','e','\\0'} — 6 bytes
char buf[64];             // buffer for user input
printf("Name: %s (length: %zu)\\n", name, strlen(name));  // 5 (excludes \\0)`,
        },
        {
          type: 'code',
          language: 'c',
          title: 'Structs — defining your own types',
          content: `#include <stdio.h>
#include <string.h>

// Struct — groups related fields into one type
typedef struct {
    char   name[64];
    int    age;
    double gpa;
} Student;

// Function taking a struct by VALUE (a copy is made)
void print_student(Student s) {
    printf("Name: %s, Age: %d, GPA: %.2f\\n", s.name, s.age, s.gpa);
}

// Function taking a struct by POINTER (no copy, can modify original)
void set_gpa(Student *s, double gpa) {
    s->gpa = gpa;   // arrow operator: dereference pointer, then access field
}

// Enum — named integer constants
typedef enum { FRESHMAN, SOPHOMORE, JUNIOR, SENIOR } Year;

int main(void) {
    Student alice;
    strncpy(alice.name, "Alice", sizeof(alice.name) - 1);
    alice.age = 20;
    alice.gpa = 3.5;

    print_student(alice);              // pass by value
    set_gpa(&alice, 3.9);             // pass by pointer (&alice = address of alice)
    print_student(alice);              // gpa is now 3.9

    printf("Struct size: %zu bytes\\n", sizeof(Student));  // 64 + 4 + (padding) + 8

    Year year = JUNIOR;
    printf("Year: %d\\n", year);   // 2 (enum values start at 0)

    return 0;   // return 0 = success (exit code)
}`,
        },
        {
          type: 'code',
          language: 'c',
          title: 'Functions, scope, and the call stack',
          content: `#include <stdio.h>

// Function declaration (prototype) before use
int factorial(int n);
void swap(int *a, int *b);

int main(void) {
    // Local variables live on the STACK — automatically freed when function returns
    int x = 5, y = 10;
    printf("Before swap: x=%d, y=%d\\n", x, y);

    swap(&x, &y);   // pass ADDRESSES so the function can modify the originals
    printf("After swap:  x=%d, y=%d\\n", x, y);

    printf("5! = %d\\n", factorial(5));   // 120
    return 0;
}

// Passing by pointer lets the function modify the caller's variables
void swap(int *a, int *b) {
    int temp = *a;  // dereference: read the value AT address a
    *a = *b;
    *b = temp;
}

// Recursive function — each call gets its own stack frame
int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}
// factorial(5) → factorial(4) → factorial(3) → ... → 1
// Stack grows with each recursive call, shrinks on return

// Static variables — persist across function calls (live in .data segment)
int count_calls(void) {
    static int count = 0;   // initialized once, not on each call
    return ++count;
}`,
        },
        {
          type: 'tip',
          content: 'To compile and run C: save as hello.c, then run "gcc -Wall -Wextra -o hello hello.c && ./hello". The -Wall -Wextra flags enable all warnings — treat warnings as errors when learning. They catch most beginner mistakes before the program even runs.',
        },
        {
          type: 'warning',
          content: 'C has no bounds checking. Accessing scores[10] on a 5-element array does not crash with a nice error — it silently reads garbage memory or corrupts data. This class of bug (buffer overflow) is responsible for the majority of real-world security vulnerabilities. Always know the size of your arrays.',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'C Fundamentals',
          items: [
            'C is compiled directly to machine code — no virtual machine or interpreter. Compile with: gcc -Wall -o program program.c',
            'Every type has a fixed size: char=1, int=4, double=8 bytes (typically). Use sizeof() and <stdint.h> for portability.',
            'Structs pack fields together in memory. Pass by pointer (Student *s) to avoid copying and to allow mutation.',
            'Local variables live on the stack — fast, but limited size and automatically freed. Global/static live in the data segment.',
            'C has no bounds checking, no garbage collector, no exceptions. You own the memory you allocate.',
          ],
        },
      ],
      exercises: [
        {
          id: 'low-1-ex1',
          title: 'Struct Field Access',
          description: 'Simulate C struct behavior: given an array of student objects with name, age, and gpa fields, return the name of the student with the highest GPA.',
          type: 'coding',
          starterCode: `function topStudent(students) {
  // students: [{ name: string, age: number, gpa: number }]
  // Return the name of the student with the highest gpa
}`,
          solution: `function topStudent(students) {
  if (students.length === 0) return null;
  return students.reduce((best, s) => s.gpa > best.gpa ? s : best).name;
}`,
          testCases: [
            { input: [[{ name: 'Alice', age: 20, gpa: 3.9 }, { name: 'Bob', age: 21, gpa: 3.5 }, { name: 'Carol', age: 19, gpa: 3.7 }]], expected: 'Alice' },
            { input: [[{ name: 'Dave', age: 22, gpa: 2.8 }]], expected: 'Dave' },
            { input: [[{ name: 'Eve', age: 20, gpa: 4.0 }, { name: 'Frank', age: 23, gpa: 4.0 }]], expected: 'Eve' },
          ],
          hints: ['Use reduce to find the student with the max GPA', 'Return only the name, not the whole object'],
        },
        {
          id: 'low-1-ex2',
          title: 'sizeof Calculation',
          description: 'In C, sizeof(array) / sizeof(array[0]) gives the element count. Implement this: given an array and the size of one element in bytes, return the number of elements.',
          type: 'coding',
          starterCode: `function arrayLength(totalBytes, elementBytes) {
  // Equivalent to sizeof(arr) / sizeof(arr[0]) in C
  // Return the number of elements
}`,
          solution: `function arrayLength(totalBytes, elementBytes) {
  return Math.floor(totalBytes / elementBytes);
}`,
          testCases: [
            { input: [20, 4], expected: 5 },
            { input: [24, 8], expected: 3 },
            { input: [100, 1], expected: 100 },
          ],
          hints: ['Integer division: total / element size', 'In C: int arr[5] → sizeof(arr)=20, sizeof(arr[0])=4, so 20/4=5'],
        },
      ],
      quiz: [
        {
          type: 'multiple_choice',
          question: 'Why does C require you to specify the size of arrays explicitly (e.g., char buf[64]) rather than letting them grow dynamically like Python lists?',
          options: [
            'C is an older language and the feature was never added',
            'C allocates arrays on the stack at compile time. The compiler needs the exact size to calculate the stack frame layout. Dynamic resizing would require heap allocation and a separate management layer — which is exactly what std::vector in C++ and lists in Python provide on top of C\'s fixed arrays.',
            'C arrays can only hold numbers',
            'Dynamic arrays are too slow for systems programming',
          ],
          correct: 1,
          explanation: 'Stack allocation in C is determined at compile time — the compiler calculates how many bytes each function needs for its local variables and reserves that exact amount when the function is called. There\'s no runtime mechanism to resize a stack array. For dynamic sizing you use malloc() on the heap, which is exactly what higher-level languages do internally for their "growable" list types.',
        },
        {
          type: 'fill_blank',
          question: 'In C, to pass a variable to a function so the function can modify the original (not a copy), you pass its [BLANK] using the & operator. Inside the function, you read or write through the pointer using the [BLANK] operator.',
          blanks: ['address (pointer)', 'dereference (*)'],
          explanation: '&variable gives the memory address of the variable, creating a pointer. Inside the function, *pointer reads or writes the value at that address — this is called dereferencing. This is C\'s equivalent of "pass by reference" in other languages.',
        },
      ],
    },

    // ── LESSON 2: POINTERS & MEMORY ───────────────────────────────────────────
    {
      id: 'low-2',
      title: 'Pointers & Memory Management',
      duration: '45 min',
      sections: [
        {
          type: 'text',
          content: 'Pointers are the most powerful — and most misunderstood — feature of C. A pointer is simply a variable that holds a memory address. Every piece of data in your program lives at some address in RAM, and a pointer lets you work with data by its location rather than by its value. Mastering pointers unlocks manual memory management, data structures, and systems programming.',
        },
        {
          type: 'code',
          language: 'c',
          title: 'Pointer basics — declaration, address-of, dereference',
          content: `#include <stdio.h>

int main(void) {
    int x = 42;
    int *p = &x;   // p is a pointer to int. & gives the ADDRESS of x.

    printf("Value of x:       %d\\n",  x);    // 42
    printf("Address of x:     %p\\n",  &x);   // 0x7ffd... (stack address)
    printf("Value of p:       %p\\n",  p);    // same address as &x
    printf("Value at *p:      %d\\n",  *p);   // 42  (dereference: read value AT address)

    *p = 100;   // write through the pointer — modifies x directly
    printf("x after *p=100:  %d\\n",  x);    // 100

    // Pointer arithmetic — moves by sizeof(type), not by 1 byte
    int arr[] = {10, 20, 30, 40, 50};
    int *ptr = arr;   // array name decays to pointer to first element

    printf("ptr[0] = %d\\n",  *ptr);       // 10
    printf("ptr[1] = %d\\n",  *(ptr + 1)); // 20  (advances 4 bytes on 32-bit int)
    printf("ptr[2] = %d\\n",  *(ptr + 2)); // 30

    ptr++;   // now points to arr[1]
    printf("after ptr++: %d\\n", *ptr);    // 20

    // Pointer difference — number of ELEMENTS between two pointers
    int *start = arr;
    int *end   = arr + 5;
    printf("distance: %td elements\\n", end - start);  // 5

    return 0;
}`,
        },
        {
          type: 'code',
          language: 'c',
          title: 'Stack vs Heap — where memory lives',
          content: `#include <stdio.h>
#include <stdlib.h>

// STACK: fast, automatic, limited size (~1–8 MB)
// Variables declared inside functions live here
// Freed automatically when the function returns
void stack_example(void) {
    int local = 42;                // stack — gone after this function returns
    char buf[1024];                // 1KB on the stack — fine
    // char huge[10000000];        // 10MB on stack — STACK OVERFLOW!
}

// HEAP: large, manual, slower
// malloc() reserves heap memory; free() releases it
// Heap allocation survives beyond the function that created it
int *heap_example(int n) {
    int *arr = malloc(n * sizeof(int));   // allocate n ints on heap
    if (arr == NULL) {                    // ALWAYS check for NULL — malloc can fail
        fprintf(stderr, "Out of memory!\\n");
        exit(1);
    }

    for (int i = 0; i < n; i++) {
        arr[i] = i * i;   // pointer indexing works like arrays
    }

    return arr;   // safe! heap memory persists after function returns
                  // (unlike stack memory, which is invalid after return)
}

int main(void) {
    int *squares = heap_example(5);

    for (int i = 0; i < 5; i++) {
        printf("%d ", squares[i]);   // 0 1 4 9 16
    }
    printf("\\n");

    free(squares);   // MANDATORY — every malloc() must have a matching free()
    squares = NULL;  // good practice: null the pointer after freeing
                     // prevents use-after-free bugs

    return 0;
}`,
        },
        {
          type: 'code',
          language: 'c',
          title: 'Common pointer bugs and how to avoid them',
          content: `#include <stdio.h>
#include <stdlib.h>

// BUG 1: Dangling pointer — using memory after free()
void dangling_pointer(void) {
    int *p = malloc(sizeof(int));
    *p = 42;
    free(p);
    // printf("%d\\n", *p);  // UNDEFINED BEHAVIOR — freed memory
    p = NULL;              // fix: set to NULL after free
}

// BUG 2: Memory leak — forgetting to free()
void memory_leak(void) {
    for (int i = 0; i < 1000; i++) {
        int *p = malloc(sizeof(int));
        *p = i;
        // free(p);  // oops — 1000 malloc() calls, 0 free() calls
    }
}

// BUG 3: Double free — freeing the same pointer twice
void double_free(void) {
    int *p = malloc(sizeof(int));
    free(p);
    // free(p);  // CRASH — heap corruption
}

// BUG 4: Buffer overflow — writing past array end
void buffer_overflow(void) {
    char buf[8];
    // strcpy(buf, "This is way too long!");  // writes past buf[7] — corrupts stack
    strncpy(buf, "Hello!", sizeof(buf) - 1);  // fix: limit copy length
    buf[sizeof(buf) - 1] = '\\0';             // always null-terminate manually
}

// CORRECT PATTERN: allocate, check, use, free
char *safe_strdup(const char *src) {
    if (src == NULL) return NULL;
    size_t len = strlen(src) + 1;        // +1 for null terminator
    char *copy = malloc(len);
    if (copy == NULL) return NULL;
    memcpy(copy, src, len);
    return copy;   // caller is responsible for free()
}`,
        },
        {
          type: 'code',
          language: 'c',
          title: 'Pointers to functions and void pointers',
          content: `#include <stdio.h>
#include <stdlib.h>

// Function pointer — stores the address of a function
// Syntax: returnType (*name)(paramTypes)
int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }

int apply(int (*op)(int, int), int x, int y) {
    return op(x, y);   // call the function through the pointer
}

// qsort() uses a function pointer for comparison — generic sorting in C
int cmp_int_asc(const void *a, const void *b) {
    return *(int *)a - *(int *)b;   // cast void* back to int* then dereference
}

// void* — generic pointer, can point to anything
// qsort works on ANY type because it uses void*
void generic_example(void) {
    int nums[] = {5, 2, 8, 1, 9, 3};
    int n = sizeof(nums) / sizeof(nums[0]);

    qsort(nums, n, sizeof(int), cmp_int_asc);
    for (int i = 0; i < n; i++) printf("%d ", nums[i]);  // 1 2 3 5 8 9
}

int main(void) {
    printf("%d\\n", apply(add, 3, 4));  // 7
    printf("%d\\n", apply(mul, 3, 4));  // 12
    generic_example();
    return 0;
}`,
        },
        {
          type: 'warning',
          content: 'Use Valgrind (Linux/Mac) to detect memory errors: "valgrind --leak-check=full ./program". It reports every memory leak, dangling pointer access, and double free. On Windows, use AddressSanitizer by compiling with: gcc -fsanitize=address -g -o program program.c',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Pointers & Memory',
          items: [
            'A pointer stores a memory address. int *p = &x; makes p point to x. *p reads/writes the value at that address.',
            'Stack: fast, automatic, small (~8 MB). Heap: large, manual. malloc() allocates; free() releases.',
            'Every malloc() MUST have exactly one free(). No free = memory leak. Two frees = crash (double free).',
            'After free(p), set p = NULL to prevent dangling pointer bugs.',
            'Pointer arithmetic moves in units of sizeof(type): ptr+1 on int* advances 4 bytes, not 1.',
          ],
        },
      ],
      exercises: [
        {
          id: 'low-2-ex1',
          title: 'Pointer Arithmetic Simulation',
          description: 'Simulate C pointer arithmetic: given an array and a starting index, return the values at ptr, ptr+1, ptr+2, and ptr-1 (or null if out of bounds).',
          type: 'coding',
          starterCode: `function pointerArithmetic(arr, startIndex) {
  // Return { current, next, twoAhead, prev }
  // Use null for out-of-bounds accesses (like undefined behavior in C)
}`,
          solution: `function pointerArithmetic(arr, startIndex) {
  const get = (i) => (i >= 0 && i < arr.length) ? arr[i] : null;
  return {
    current:  get(startIndex),
    next:     get(startIndex + 1),
    twoAhead: get(startIndex + 2),
    prev:     get(startIndex - 1),
  };
}`,
          testCases: [
            { input: [[10, 20, 30, 40, 50], 2], expected: { current: 30, next: 40, twoAhead: 50, prev: 20 } },
            { input: [[10, 20, 30], 0], expected: { current: 10, next: 20, twoAhead: 30, prev: null } },
            { input: [[10, 20, 30], 2], expected: { current: 30, next: null, twoAhead: null, prev: 20 } },
          ],
          hints: ['Return null for indices outside [0, arr.length-1]', 'This mirrors how C pointer arithmetic moves by element size'],
        },
        {
          id: 'low-2-ex2',
          title: 'Memory Leak Detector',
          description: 'Simulate malloc/free tracking. Given a list of operations [{op: "malloc"|"free", id: number}], return the IDs of all allocations that were never freed (memory leaks).',
          type: 'coding',
          starterCode: `function findLeaks(operations) {
  // Track allocations and frees
  // Return sorted array of IDs that were malloc'd but never free'd
}`,
          solution: `function findLeaks(operations) {
  const allocated = new Set();
  for (const { op, id } of operations) {
    if (op === 'malloc') allocated.add(id);
    else if (op === 'free') allocated.delete(id);
  }
  return [...allocated].sort((a, b) => a - b);
}`,
          testCases: [
            { input: [[{ op: 'malloc', id: 1 }, { op: 'malloc', id: 2 }, { op: 'free', id: 1 }, { op: 'malloc', id: 3 }]], expected: [2, 3] },
            { input: [[{ op: 'malloc', id: 1 }, { op: 'free', id: 1 }]], expected: [] },
            { input: [[{ op: 'malloc', id: 5 }, { op: 'malloc', id: 3 }]], expected: [3, 5] },
          ],
          hints: ['Use a Set to track live allocations', 'malloc adds to the set, free removes. Remaining entries = leaks.'],
        },
      ],
      quiz: [
        {
          type: 'multiple_choice',
          question: 'Why is it a bug to return a pointer to a local variable from a C function?',
          options: [
            'Local variables cannot be pointed to',
            'The local variable lives on the stack frame of that function. When the function returns, that stack frame is deallocated and the memory is reused for future function calls. The returned pointer now points to invalid memory — reading it produces garbage, writing it corrupts the stack.',
            'Pointers cannot be returned from functions in C',
            'The compiler automatically frees local variables before returning',
          ],
          correct: 1,
          explanation: 'Stack frames are allocated when a function is called and released when it returns. A pointer to a local variable is a pointer to that stack frame\'s memory, which the OS can immediately reuse for the next function call. This is called a "dangling pointer" — it points to memory that no longer belongs to you. The fix: allocate on the heap with malloc() (caller must free), use a static variable (one shared instance), or pass in a buffer from the caller.',
        },
        {
          type: 'code_predict',
          question: 'What does this C code print? (Pointer arithmetic)',
          code: `int arr[] = {10, 20, 30, 40, 50};
int *p = arr + 2;
printf("%d %d %d\\n", *p, *(p-1), *(p+2));`,
          expected: '30 20 50',
          explanation: 'arr+2 points to arr[2]=30. *(p-1) is arr[1]=20. *(p+2) is arr[4]=50. Pointer arithmetic moves in units of sizeof(int)=4 bytes, so +1 advances 4 bytes in memory.',
        },
      ],
    },

    // ── LESSON 3: ASSEMBLY LANGUAGE ───────────────────────────────────────────
    {
      id: 'low-3',
      title: 'Assembly Language',
      duration: '45 min',
      sections: [
        {
          type: 'text',
          content: 'Assembly language is a human-readable representation of machine code — the actual instructions your CPU executes. Every C function compiles to assembly, every Python bytecode eventually becomes assembly, and every security vulnerability can be understood at the assembly level. You do not need to write production code in assembly, but being able to read it makes you a dramatically better systems programmer and debugger.',
        },
        {
          type: 'text',
          content: 'We will focus on x86-64 assembly (the instruction set used by Intel and AMD processors). There are two syntax styles: Intel syntax (used by NASM, MASM, Windows) and AT&T syntax (used by GAS, the GNU Assembler, and what gcc outputs). We will use Intel syntax as it is more readable.',
        },
        {
          type: 'code',
          language: 'nasm',
          title: 'Registers — the CPU\'s ultra-fast storage',
          content: `; x86-64 has 16 general-purpose 64-bit registers:
; rax, rbx, rcx, rdx   — general purpose, rax is often the return value
; rsi, rdi             — function argument registers (6th and 7th args)
; rsp                  — stack pointer (points to top of stack)
; rbp                  — base pointer (points to current stack frame)
; r8–r15               — additional general-purpose registers

; Each 64-bit register has smaller views:
; rax (64-bit) → eax (lower 32) → ax (lower 16) → al (lower 8)

; Linux x86-64 calling convention (System V ABI):
; Arguments in order: rdi, rsi, rdx, rcx, r8, r9 (then stack)
; Return value:       rax
; Caller-saved:       rax, rcx, rdx, rdi, rsi, r8-r11 (can be destroyed by callee)
; Callee-saved:       rbx, rbp, r12-r15 (callee must preserve these)

; A simple function: int add(int a, int b)
; Compiles to roughly:
add_ints:
    mov  eax, edi   ; move first arg (edi) into return register (eax)
    add  eax, esi   ; add second arg (esi) to eax
    ret             ; return — caller reads result from eax/rax`,
        },
        {
          type: 'code',
          language: 'nasm',
          title: 'Core instructions — MOV, arithmetic, jumps',
          content: `; ── Data movement ────────────────────────────────────────────────────
mov  rax, 42        ; rax = 42 (immediate value)
mov  rbx, rax       ; rbx = rax (register to register)
mov  [rbp-8], rax   ; store rax to memory at address rbp-8 (local variable!)
mov  rax, [rbp-8]   ; load from memory into rax

; ── Arithmetic ────────────────────────────────────────────────────────
add  rax, rbx       ; rax = rax + rbx
sub  rax, 5         ; rax = rax - 5
imul rax, rbx       ; rax = rax * rbx (signed multiply)
idiv rcx            ; rdx:rax / rcx → quotient in rax, remainder in rdx

inc  rax            ; rax++
dec  rbx            ; rbx--
neg  rax            ; rax = -rax
not  rax            ; rax = ~rax (bitwise NOT)

; ── Logical / bitwise ────────────────────────────────────────────────
and  rax, rbx       ; rax = rax & rbx
or   rax, rbx       ; rax = rax | rbx
xor  rax, rax       ; rax = 0  (XOR with itself — fastest way to zero a register)
shl  rax, 3         ; rax <<= 3  (multiply by 8)
shr  rax, 1         ; rax >>= 1  (divide by 2, logical shift)

; ── Comparison and conditional jumps ─────────────────────────────────
cmp  rax, rbx       ; sets flags (ZF, SF, CF) based on rax - rbx (doesn't store result)
je   .equal         ; jump if equal (ZF=1)
jne  .not_equal     ; jump if not equal
jl   .less          ; jump if less (signed)
jg   .greater       ; jump if greater (signed)
jmp  .unconditional ; always jump

; ── Stack operations ──────────────────────────────────────────────────
push rax            ; rsp -= 8; [rsp] = rax  (stack grows DOWN)
pop  rbx            ; rbx = [rsp]; rsp += 8`,
        },
        {
          type: 'code',
          language: 'nasm',
          title: 'Reading compiler output — C to Assembly',
          content: `; C source:
;   int square(int x) { return x * x; }
;
; Compile: gcc -O0 -S -masm=intel square.c
; Output (simplified):

square:
    push   rbp              ; save caller's base pointer
    mov    rbp, rsp         ; set up our stack frame
    mov    DWORD PTR [rbp-4], edi   ; store arg x on stack (local copy)
    mov    eax, DWORD PTR [rbp-4]   ; load x into eax
    imul   eax, DWORD PTR [rbp-4]   ; eax = eax * x
    pop    rbp              ; restore caller's base pointer
    ret                     ; return (eax holds the result)

; With optimization (-O2), GCC simplifies this to:
square_optimized:
    imul   edi, edi         ; edi = edi * edi (x * x)
    mov    eax, edi         ; move result to return register
    ret

; ── Reading assembly in GDB ───────────────────────────────────────────
; Compile: gcc -g -o prog prog.c
; Debug:   gdb prog
; (gdb) disassemble main      → show assembly for main()
; (gdb) info registers        → show all register values
; (gdb) x/10i $rip            → show next 10 instructions
; (gdb) stepi                 → execute ONE assembly instruction`,
        },
        {
          type: 'code',
          language: 'nasm',
          title: 'Writing a Hello World in NASM (Linux x86-64)',
          content: `; Assemble: nasm -f elf64 hello.asm -o hello.o
; Link:     ld hello.o -o hello
; Run:      ./hello

section .data
    msg db "Hello, Assembly!", 10  ; string + newline (ASCII 10)
    len equ $ - msg                ; length = current position - start of msg

section .text
    global _start

_start:
    ; write(1, msg, len) — system call number 1 on Linux
    mov rax, 1        ; syscall number: sys_write
    mov rdi, 1        ; file descriptor: 1 = stdout
    mov rsi, msg      ; pointer to message string
    mov rdx, len      ; number of bytes to write
    syscall           ; invoke the kernel

    ; exit(0) — system call number 60 on Linux
    mov rax, 60       ; syscall number: sys_exit
    xor rdi, rdi      ; exit code: 0 (xor with itself = 0)
    syscall`,
        },
        {
          type: 'tip',
          content: 'The fastest way to learn assembly is to read what your compiler produces. Write a C function, compile with "gcc -O0 -S -masm=intel file.c", and read file.s. Try to trace exactly which C statement produced each assembly instruction. Use the Compiler Explorer at godbolt.org for an interactive side-by-side view.',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Assembly Essentials',
          items: [
            'Registers are the CPU\'s fastest storage — no memory access. x86-64 has 16 general-purpose 64-bit registers.',
            'Linux calling convention: function args go in rdi, rsi, rdx, rcx, r8, r9. Return value in rax.',
            'MOV copies data. ADD/SUB/IMUL/IDIV do arithmetic. CMP sets flags. Jxx jumps based on flags.',
            'PUSH decrements rsp, then writes. POP reads, then increments rsp. Stack grows toward lower addresses.',
            'Read assembly output with: gcc -S -masm=intel file.c. Use godbolt.org for interactive exploration.',
          ],
        },
      ],
      exercises: [
        {
          id: 'low-3-ex1',
          title: 'Register Simulation',
          description: 'Simulate a simple set of assembly instructions on virtual registers. Given a list of instructions like ["mov rax 5", "add rax 3", "mov rbx rax"], return the final register state.',
          type: 'coding',
          starterCode: `function simulateASM(instructions) {
  // Registers: rax, rbx, rcx, rdx (all start at 0)
  // Supported: "mov dst src", "add dst src", "sub dst src", "xor dst src"
  // src can be a register name or an integer literal
  // Return the final { rax, rbx, rcx, rdx } state
}`,
          solution: `function simulateASM(instructions) {
  const regs = { rax: 0, rbx: 0, rcx: 0, rdx: 0 };
  const val = (s) => regs.hasOwnProperty(s) ? regs[s] : parseInt(s);
  for (const line of instructions) {
    const [op, dst, src] = line.trim().split(/\\s+/);
    if (op === 'mov') regs[dst] = val(src);
    else if (op === 'add') regs[dst] += val(src);
    else if (op === 'sub') regs[dst] -= val(src);
    else if (op === 'xor') regs[dst] ^= val(src);
  }
  return regs;
}`,
          testCases: [
            { input: [['mov rax 10', 'mov rbx 3', 'add rax rbx']], expected: { rax: 13, rbx: 3, rcx: 0, rdx: 0 } },
            { input: [['mov rax 5', 'xor rax rax']], expected: { rax: 0, rbx: 0, rcx: 0, rdx: 0 } },
            { input: [['mov rax 7', 'mov rbx rax', 'sub rbx 2']], expected: { rax: 7, rbx: 5, rcx: 0, rdx: 0 } },
          ],
          hints: ['Check if src is a register name or a number literal', 'xor rax rax zeroes rax — classic assembly idiom'],
        },
        {
          id: 'low-3-ex2',
          title: 'Stack Push/Pop Simulation',
          description: 'Simulate x86-64 stack operations. The stack pointer (rsp) starts at 100. PUSH decrements rsp by 8 then stores the value. POP reads the value then increments rsp by 8.',
          type: 'coding',
          starterCode: `function simulateStack(operations) {
  // operations: [{ op: 'push'|'pop', value?: number }]
  // Return { rsp, memory } where memory is { [address]: value }
  let rsp = 100;
  const memory = {};
  // implement push and pop
}`,
          solution: `function simulateStack(operations) {
  let rsp = 100;
  const memory = {};
  for (const { op, value } of operations) {
    if (op === 'push') {
      rsp -= 8;
      memory[rsp] = value;
    } else if (op === 'pop') {
      delete memory[rsp];
      rsp += 8;
    }
  }
  return { rsp, memory };
}`,
          testCases: [
            { input: [[{ op: 'push', value: 42 }, { op: 'push', value: 99 }]], expected: { rsp: 84, memory: { 84: 99, 92: 42 } } },
            { input: [[{ op: 'push', value: 10 }, { op: 'pop' }]], expected: { rsp: 100, memory: {} } },
          ],
          hints: ['Stack grows downward: push decrements rsp, pop increments it', 'Store value at the NEW rsp after decrementing'],
        },
      ],
      quiz: [
        {
          type: 'multiple_choice',
          question: 'In x86-64 Linux, where does a function\'s return value get stored?',
          options: [
            'In the rdi register',
            'In the rax register — the caller reads the return value from rax after the function returns',
            'On the top of the stack (at rsp)',
            'In a global memory location agreed upon by caller and callee',
          ],
          correct: 1,
          explanation: 'The System V AMD64 ABI (calling convention for Linux x86-64) specifies: integer and pointer return values go in rax. Floating-point return values go in xmm0. This is why you will always see "mov eax, ..." near the end of compiled C functions — that is the line setting the return value.',
        },
        {
          type: 'fill_blank',
          question: 'In x86-64 assembly, the instruction [BLANK] rax sets rax to zero in one instruction and is preferred over "mov rax, 0" because it produces a shorter encoding. The stack pointer register is called [BLANK] and the stack grows toward [BLANK] addresses.',
          blanks: ['xor rax,', 'rsp', 'lower (decreasing)'],
          explanation: '"xor rax, rax" XORs the register with itself, always producing 0. It encodes in 3 bytes vs 7 bytes for "mov rax, 0" — compilers prefer it for code size. rsp is the stack pointer. x86 stacks grow downward: PUSH decrements rsp, POP increments it.',
        },
      ],
    },

    // ── LESSON 4: EMBEDDED SYSTEMS ────────────────────────────────────────────
    {
      id: 'low-4',
      title: 'Embedded Systems & Bare-Metal C',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'Embedded systems are computers with dedicated functions built into larger devices: microcontrollers in your thermostat, the chip in your car\'s ABS brakes, the processor in a smart watch. Unlike a desktop OS, embedded systems often run bare-metal (no OS) or on a lightweight RTOS. You program them in C (or sometimes C++) directly against the hardware registers — no standard library, no printf, no malloc by default.',
        },
        {
          type: 'code',
          language: 'c',
          title: 'GPIO — talking directly to hardware registers',
          content: `// On a microcontroller (e.g., STM32), peripherals are memory-mapped:
// specific memory addresses map to hardware registers.
// Write to address 0x40020000 → configures a GPIO port.
// This is why embedded C uses volatile and pointer casts to hardware addresses.

// ── Arduino-style (high-level abstraction layer) ──────────────────────
// Arduino.h abstracts the hardware for beginner friendliness

void setup() {
    pinMode(13, OUTPUT);          // configure pin 13 as output
}

void loop() {
    digitalWrite(13, HIGH);       // pin 13 = 3.3V (LED on)
    delay(1000);                  // wait 1 second
    digitalWrite(13, LOW);        // pin 13 = 0V  (LED off)
    delay(1000);
}

// ── Bare-metal STM32 (what Arduino abstracts away) ─────────────────────
// Direct register access — no library, just the Reference Manual

#define RCC_AHB1ENR   (*((volatile uint32_t *)0x40023830))  // clock enable
#define GPIOA_MODER   (*((volatile uint32_t *)0x40020000))  // pin mode
#define GPIOA_ODR     (*((volatile uint32_t *)0x40020014))  // output data

void bare_metal_blink(void) {
    // Enable clock for GPIOA peripheral
    RCC_AHB1ENR |= (1 << 0);      // set bit 0

    // Configure PA5 as output (MODER bits 11:10 = 01)
    GPIOA_MODER &= ~(3 << 10);    // clear bits 11:10
    GPIOA_MODER |=  (1 << 10);    // set bit 10 (output mode)

    while (1) {
        GPIOA_ODR |=  (1 << 5);   // set PA5 HIGH (LED on)
        for (volatile int i = 0; i < 100000; i++);  // busy-wait delay
        GPIOA_ODR &= ~(1 << 5);   // set PA5 LOW (LED off)
        for (volatile int i = 0; i < 100000; i++);
    }
}`,
        },
        {
          type: 'code',
          language: 'c',
          title: 'Interrupts — reacting to hardware events',
          content: `// Interrupts let the CPU respond to hardware events (button press, timer,
// UART byte received) without polling in a busy loop.
// When the interrupt fires, the CPU pauses the main loop and runs the ISR.

// ── Arduino interrupt example ────────────────────────────────────────

volatile int button_count = 0;   // volatile: tells compiler "this can change
                                  // outside normal program flow" — don't optimize away

// ISR = Interrupt Service Routine — must be FAST, no delays, no malloc
void IRAM_ATTR on_button_press(void) {
    button_count++;   // increment counter when button is pressed
}

void setup() {
    Serial.begin(115200);
    pinMode(2, INPUT_PULLUP);
    // Trigger ISR on FALLING edge (button pulled LOW when pressed)
    attachInterrupt(digitalPinToInterrupt(2), on_button_press, FALLING);
}

void loop() {
    // Main loop continues running; ISR fires independently
    Serial.print("Button presses: ");
    Serial.println(button_count);
    delay(500);
}

// ── Critical section — protecting shared data ─────────────────────────
// If main() reads button_count while ISR is writing it, we get a race condition.
// Fix: disable interrupts while reading the shared variable.

void safe_read(void) {
    noInterrupts();                // disable all interrupts
    int count = button_count;      // atomic read
    interrupts();                  // re-enable interrupts

    Serial.println(count);
}`,
        },
        {
          type: 'code',
          language: 'c',
          title: 'UART communication — sending data from microcontroller to PC',
          content: `// UART (Universal Asynchronous Receiver/Transmitter) is the protocol
// used for serial communication between a microcontroller and a host PC.
// Baud rate must match on both ends (115200 bps is common).

// ── Arduino serial (abstracts the UART hardware) ─────────────────────
void serial_demo(void) {
    Serial.begin(115200);           // init UART at 115200 baud
    Serial.println("Boot!");

    // Read a command from the PC
    if (Serial.available() > 0) {   // bytes waiting in RX buffer?
        String cmd = Serial.readStringUntil('\\n');
        cmd.trim();

        if (cmd == "ping") {
            Serial.println("pong");
        } else if (cmd.startsWith("led ")) {
            int val = cmd.substring(4).toInt();
            analogWrite(LED_PIN, val);
            Serial.print("LED set to ");
            Serial.println(val);
        } else {
            Serial.println("Unknown command");
        }
    }
}

// ── Bare-metal UART on STM32 ──────────────────────────────────────────
#define USART2_SR   (*((volatile uint32_t *)0x40004400))  // status register
#define USART2_DR   (*((volatile uint32_t *)0x40004404))  // data register
#define USART2_TXE  (1 << 7)   // TX Empty flag

void uart_putchar(char c) {
    while (!(USART2_SR & USART2_TXE));  // wait until TX buffer empty
    USART2_DR = c;                       // write character to data register
}

void uart_puts(const char *s) {
    while (*s) uart_putchar(*s++);
    uart_putchar('\\r');
    uart_putchar('\\n');
}`,
        },
        {
          type: 'code',
          language: 'c',
          title: 'Bit manipulation in embedded — the bread and butter of hardware control',
          content: `// In embedded C, every operation on hardware registers uses bit manipulation.
// You need to set, clear, or toggle individual bits without touching others.

// Set bit N:       reg |=  (1 << N)
// Clear bit N:     reg &= ~(1 << N)
// Toggle bit N:    reg ^=  (1 << N)
// Check bit N:     reg &   (1 << N)  (nonzero = set)

#define LED_PIN 5    // LED connected to bit 5 of PORTA

typedef struct {
    uint32_t MODER;    // mode register
    uint32_t OTYPER;   // output type
    uint32_t ODR;      // output data register
} GPIO_TypeDef;

volatile GPIO_TypeDef *GPIOA = (GPIO_TypeDef *)0x40020000;

void gpio_set(uint8_t pin)    { GPIOA->ODR |=  (1 << pin); }
void gpio_clear(uint8_t pin)  { GPIOA->ODR &= ~(1 << pin); }
void gpio_toggle(uint8_t pin) { GPIOA->ODR ^=  (1 << pin); }
int  gpio_read(uint8_t pin)   { return (GPIOA->ODR >> pin) & 1; }

// Reading a sensor value packed into register bits
// Suppose temperature sensor stores 12-bit value in bits [15:4]
uint16_t read_temp_raw(uint32_t sensor_reg) {
    return (sensor_reg >> 4) & 0x0FFF;   // shift right 4, mask 12 bits
}

// Convert raw ADC value to voltage
// ADC is 12-bit (0–4095), Vref = 3.3V
float adc_to_voltage(uint16_t raw) {
    return (raw / 4095.0f) * 3.3f;
}`,
        },
        {
          type: 'tip',
          content: 'Start embedded development with an Arduino Uno or ESP32 (both under $10). The Arduino IDE and ESP-IDF have massive communities and thousands of examples. Once comfortable, try bare-metal programming on an STM32 Nucleo board — write C directly against the hardware registers using only the reference manual.',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Embedded Systems Key Concepts',
          items: [
            'Memory-mapped I/O: peripherals (GPIO, UART, timers) are controlled by writing to specific memory addresses cast to volatile pointers.',
            'volatile tells the compiler "this memory can change outside normal program flow" — essential for hardware registers and ISR-shared variables.',
            'ISRs (Interrupt Service Routines) must be short and fast. No delays, no malloc, no blocking calls. Set a flag; let main() handle the work.',
            'Every register operation uses bitwise ops: |= to set, &= ~ to clear, ^= to toggle, & to test.',
            'Baud rate, clock speed, and timing are hardware constraints — being off by 1% can cause communication failures.',
          ],
        },
      ],
      exercises: [
        {
          id: 'low-4-ex1',
          title: 'Hardware Register Bit Operations',
          entryFn: 'gpioDemo',
          description: 'Simulate embedded hardware register manipulation. Implement setPin, clearPin, togglePin, and readPin functions that operate on individual bits of a 32-bit register value. The gpioDemo driver is already complete — the tests exercise all four functions through it.',
          type: 'coding',
          starterCode: `function setPin(reg, pin)    { /* set bit 'pin' in reg */ }
function clearPin(reg, pin)  { /* clear bit 'pin' in reg */ }
function togglePin(reg, pin) { /* toggle bit 'pin' in reg */ }
function readPin(reg, pin)   { /* return 0 or 1 */ }

// Test driver (already complete — do not modify):
function gpioDemo(reg, pin) {
  return {
    set: setPin(reg, pin),
    clear: clearPin(reg, pin),
    toggle: togglePin(reg, pin),
    read: readPin(reg, pin),
  };
}`,
          solution: `function setPin(reg, pin)    { return reg | (1 << pin); }
function clearPin(reg, pin)  { return reg & ~(1 << pin); }
function togglePin(reg, pin) { return reg ^ (1 << pin); }
function readPin(reg, pin)   { return (reg >> pin) & 1; }

function gpioDemo(reg, pin) {
  return {
    set: setPin(reg, pin),
    clear: clearPin(reg, pin),
    toggle: togglePin(reg, pin),
    read: readPin(reg, pin),
  };
}`,
          testCases: [
            { input: [0b00000000, 3], expected: { set: 8, clear: 0, toggle: 8, read: 0 }, label: 'Bit 3 on empty register' },
            { input: [0b11111111, 3], expected: { set: 255, clear: 247, toggle: 247, read: 1 }, label: 'Bit 3 on full register' },
            { input: [0b00001000, 0], expected: { set: 9, clear: 8, toggle: 9, read: 0 }, label: 'Bit 0' },
          ],
          hints: ['setPin: reg | (1 << pin)', 'clearPin: reg & ~(1 << pin)', 'togglePin: reg ^ (1 << pin)', 'readPin: (reg >> pin) & 1'],
        },
        {
          id: 'low-4-ex2',
          title: 'ADC Raw-to-Voltage Conversion',
          description: 'A 12-bit ADC (range 0–4095) measures voltage between 0V and 3.3V. Implement a function that converts a raw ADC reading to voltage, rounded to 2 decimal places.',
          type: 'coding',
          starterCode: `function adcToVoltage(raw, vref = 3.3, resolution = 12) {
  // Convert raw ADC value to voltage
  // max value = 2^resolution - 1
}`,
          solution: `function adcToVoltage(raw, vref = 3.3, resolution = 12) {
  const maxVal = Math.pow(2, resolution) - 1;
  return Math.round((raw / maxVal) * vref * 100) / 100;
}`,
          testCases: [
            { input: [0, 3.3, 12], expected: 0 },
            { input: [4095, 3.3, 12], expected: 3.3 },
            { input: [2048, 3.3, 12], expected: 1.65 },
          ],
          hints: ['max ADC value = 2^resolution - 1 = 4095 for 12-bit', 'voltage = (raw / maxVal) * vref'],
        },
      ],
      quiz: [
        {
          type: 'multiple_choice',
          question: 'Why must variables shared between an ISR and the main program loop be declared volatile in C?',
          options: [
            'volatile makes the variable faster to access',
            'Without volatile, the compiler may optimize away reads of the variable — caching its value in a register and never re-reading from memory. volatile tells the compiler "this can change at any time outside normal control flow" so it must always read from and write to actual memory.',
            'volatile allocates the variable in flash memory instead of RAM',
            'volatile prevents the variable from being modified by the ISR',
          ],
          correct: 1,
          explanation: 'C compilers aggressively optimize code. If you have a loop that reads "button_count" in every iteration and the compiler sees no code in that loop that modifies it, it may load it into a register once and never re-read from memory — making changes written by the ISR invisible to the main loop. The volatile keyword disables this optimization for that variable, forcing every access to go through actual memory.',
        },
        {
          type: 'debug',
          question: 'This embedded C code to read a 12-bit sensor value from bits [15:4] of a register is wrong. What is the bug?',
          code: `uint16_t read_sensor(uint32_t reg) {
    return reg & 0x0FFF;
}`,
          options: [
            'The return type should be uint32_t',
            'The code masks the bottom 12 bits (bits [11:0]) instead of extracting bits [15:4]. It should first shift right by 4: return (reg >> 4) & 0x0FFF;',
            '0x0FFF is the wrong mask — it should be 0xFFFF',
            'reg should be declared volatile',
          ],
          correct: 1,
          explanation: 'The sensor value is in bits [15:4], not bits [11:0]. To extract it: first shift the register right by 4 bits (moving the value to bits [11:0]), then mask with 0x0FFF to keep only those 12 bits. Without the shift, you read the wrong bits — a very common embedded bug when bit fields are not at position 0.',
        },
      ],
    },
    ...lowLevelExtraLessons,
  ],
};
