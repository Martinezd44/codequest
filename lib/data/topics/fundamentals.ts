import type { Topic } from '../../types';
import { fundamentalsExtraLessons } from './extra-lessons';

export const fundamentalsTopic: Topic = {
  id: 'fundamentals',
  title: 'Programming Fundamentals',
  description: 'Core concepts every programmer must know: variables, logic, loops, functions, and OOP.',
  icon: '⚡',
  color: 'bg-blue-500/10',
  textColor: 'text-blue-400',
  borderColor: 'border-blue-500/30',
  difficulty: 'Beginner',
  tags: ['Python', 'JavaScript', 'Core'],
  lessons: [
    {
      id: 'fund-1',
      title: 'Variables & Data Types',
      duration: '25 min',
      sections: [
        {
          type: 'text',
          content: 'A variable is a named location in memory that stores a value. Think of RAM as a massive grid of boxes — each box holds a piece of data. A variable is the label you stick on a box so you can find it again. When you write x = 5, your program reserves a small chunk of memory, stores the number 5 there, and registers the name "x" as the address to that chunk.',
        },
        {
          type: 'text',
          content: 'Every value has a type — an agreement about how many bytes it occupies and how those bits should be interpreted. The number 65 stored as an integer is just 65. Stored as a character (ASCII), those same bits represent the letter "A". The type tells your program which interpretation to use.',
        },
        {
          type: 'code',
          language: 'python',
          title: 'Python — primitives and type inspection',
          content: `# Integers — whole numbers, arbitrary size in Python
age = 25
big = 10 ** 100   # Python handles this — no overflow!

# Floats — IEEE 754 double precision (64-bit)
pi = 3.14159
# WARNING: floating point is not exact
print(0.1 + 0.2)  # 0.30000000000000004  <-- this is real!

# Strings — immutable sequences of Unicode characters
name = "Fanny"
multiline = """
Line one
Line two
"""
# Common string operations
print(name.upper())         # FANNY
print(name[0])              # F  (indexing)
print(name[1:3])            # an (slicing)
print(len(name))            # 5
print("an" in name)         # True

# Booleans — exactly True or False
is_logged_in = True
has_admin = False
# In Python, booleans ARE integers: True == 1, False == 0
print(True + True)          # 2 (!) — Python quirk

# None — the null value, means "nothing here"
result = None

# Check types
print(type(age))            # <class 'int'>
print(isinstance(age, int)) # True
print(isinstance(age, (int, float)))  # True — check multiple types`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'JavaScript — let/const, typeof, type coercion',
          content: `// JavaScript has 7 primitive types
let age = 25;                    // number (int + float unified)
let pi = 3.14;                   // also number
let name = "Fanny";              // string
let active = true;               // boolean
let nothing = null;              // null (intentional absence)
let notDeclared;                 // undefined (unassigned)
let id = Symbol("userId");       // symbol (unique identifier)

// const vs let vs var
const MAX_SIZE = 100;    // cannot be reassigned
let counter = 0;         // can be reassigned
// var is function-scoped (old, avoid it)

// CRITICAL: const does NOT mean immutable
const user = { name: "Fanny" };
user.name = "Updated";    // ALLOWED — object contents can change
// user = {};             // ERROR — can't reassign the binding

// Type coercion — JavaScript's most confusing feature
console.log("5" + 3);    // "53"  (string concat)
console.log("5" - 3);    // 2     (numeric subtraction)
console.log(true + 1);   // 2
console.log(null + 1);   // 1
console.log(undefined + 1); // NaN

// typeof operator
console.log(typeof 42);        // "number"
console.log(typeof "hello");   // "string"
console.log(typeof true);      // "boolean"
console.log(typeof null);      // "object" <-- famous bug in JS!
console.log(typeof undefined); // "undefined"
console.log(typeof {});        // "object"
console.log(typeof []);        // "object" (arrays are objects!)

// Safer null check
const val = null;
console.log(val === null);  // true (use === not typeof)`,
        },
        {
          type: 'text',
          content: 'Primitive vs Reference types is one of the most important distinctions in programming. Primitives (numbers, strings, booleans) are copied by value — when you assign one to another variable, you get an independent copy. Objects and arrays are copied by reference — both variables point to the same data in memory. This causes a major category of bugs in every language.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Value vs Reference — the most common source of bugs',
          content: `// PRIMITIVES — copied by value
let a = 10;
let b = a;    // b gets a copy of the VALUE
b = 20;
console.log(a); // 10 — unchanged!

// OBJECTS — copied by reference
let obj1 = { score: 10 };
let obj2 = obj1;   // obj2 points to the SAME object
obj2.score = 99;
console.log(obj1.score); // 99 — CHANGED! Same object in memory

// Arrays have the same behavior
let arr1 = [1, 2, 3];
let arr2 = arr1;
arr2.push(4);
console.log(arr1); // [1, 2, 3, 4] — both changed!

// How to actually copy an object/array
let safeArr = [...arr1];        // spread operator — shallow copy
let safeObj = { ...obj1 };      // spread for objects
let deepCopy = JSON.parse(JSON.stringify(obj1)); // deep copy (for nested)`,
        },
        {
          type: 'warning',
          title: 'Floating Point Precision',
          content: '0.1 + 0.2 does NOT equal 0.3 in any language using IEEE 754. It equals 0.30000000000000004. Never compare floats with === for exact equality. Instead, check if the difference is smaller than a tiny epsilon: Math.abs(a - b) < 0.000001. For money/finance, use integers (store cents, not dollars).',
        },
        {
          type: 'tip',
          title: 'Naming Variables Like a Professional',
          content: 'Use camelCase in JavaScript (userAge, firstName), snake_case in Python (user_age, first_name). Name variables after what they CONTAIN, not what type they are. "userList" is bad — "activeAdmins" is good. Constants should be SCREAMING_SNAKE_CASE. Never use single letters except as loop counters (i, j, k).',
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'Variables are named memory locations — labels pointing to data stored in RAM.',
            'Primitive types (number, string, bool) are copied by value; objects/arrays by reference.',
            'const prevents reassignment, NOT mutation — objects and arrays can still be changed.',
            'JavaScript\'s type coercion is automatic and often surprising — use === always.',
            'Floating point arithmetic is never perfectly precise — never compare with === for decimals.',
            'Python integers are arbitrary precision; JavaScript numbers are always 64-bit floats.',
          ],
        },
      ],
      exercises: [
        {
          id: 'fund-1-ex1',
          type: 'coding',
          title: 'Temperature Converter',
          description: `Write a function celsiusToFahrenheit(c) that converts a Celsius temperature to Fahrenheit.

Formula: F = (C × 9/5) + 32

Examples:
• celsiusToFahrenheit(0)   → 32
• celsiusToFahrenheit(100) → 212
• celsiusToFahrenheit(-40) → -40  (they're equal at -40!)`,
          starterCode: `function celsiusToFahrenheit(c) {
  // your code here
}`,
          solution: `function celsiusToFahrenheit(c) {
  return (c * 9 / 5) + 32;
}`,
          testCases: [
            { input: [0], expected: 32, label: 'Freezing point (0°C → 32°F)' },
            { input: [100], expected: 212, label: 'Boiling point (100°C → 212°F)' },
            { input: [-40], expected: -40, label: 'Crossover point (-40°C → -40°F)' },
            { input: [37], expected: 98.6, label: 'Body temp (37°C → 98.6°F)' },
          ],
          hints: [
            'Multiply c by 9, then divide by 5, then add 32.',
            'Order of operations matters: do the multiplication and division before adding 32.',
          ],
        },
        {
          id: 'fund-1-ex2',
          type: 'coding',
          title: 'Type Checker',
          description: `Write a function getType(value) that returns a string describing the type of the value. It should return one of: "number", "string", "boolean", "null", "undefined", "array", or "object".

Note: typeof [] returns "object" in JS — you need to handle arrays separately!

Examples:
• getType(42)        → "number"
• getType("hello")  → "string"
• getType(null)     → "null"  (typeof null is "object" — handle it!)
• getType([1,2,3])  → "array" (typeof [] is "object" — handle it!)
• getType({})       → "object"`,
          starterCode: `function getType(value) {
  // Remember: typeof null === "object" (JS bug)
  // Remember: typeof [] === "object" (arrays are objects)
  // Handle these special cases first!
}`,
          solution: `function getType(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}`,
          testCases: [
            { input: [42], expected: 'number' },
            { input: ['hello'], expected: 'string' },
            { input: [true], expected: 'boolean' },
            { input: [null], expected: 'null' },
            { input: [undefined], expected: 'undefined' },
            { input: [[1, 2, 3]], expected: 'array' },
            { input: [{ a: 1 }], expected: 'object' },
          ],
          hints: [
            'Check for null first with value === null before using typeof.',
            'Use Array.isArray(value) to check for arrays.',
            'For everything else, typeof works correctly.',
          ],
        },
        {
          id: 'fund-1-ex3',
          type: 'coding',
          title: 'Safe Number Parser',
          description: `Write a function parseNumber(str) that attempts to convert a string to a number.
- If the string is a valid number, return the number.
- If it is not a valid number (or NaN), return null.

Examples:
• parseNumber("42")     → 42
• parseNumber("3.14")   → 3.14
• parseNumber("hello")  → null
• parseNumber("")       → null`,
          starterCode: `function parseNumber(str) {
  // Hint: Number("42") converts a string to number
  // Hint: isNaN() checks if something is Not a Number
}`,
          solution: `function parseNumber(str) {
  if (str === "" || str === null || str === undefined) return null;
  const n = Number(str);
  return isNaN(n) ? null : n;
}`,
          testCases: [
            { input: ['42'], expected: 42 },
            { input: ['3.14'], expected: 3.14 },
            { input: ['hello'], expected: null },
            { input: [''], expected: null },
            { input: ['-7'], expected: -7 },
          ],
          hints: [
            'Number("42") returns 42. Number("hello") returns NaN.',
            'Use isNaN() to check if the conversion failed.',
            'Handle empty string separately — Number("") returns 0 which is valid!',
          ],
        },
      ],
      quiz: [
        {
          question: 'What does const user = { name: "Fanny" }; user.name = "Max"; do?',
          options: ['Throws an error — const is immutable', 'Works fine — const prevents reassignment of the variable, not mutation of the object', 'Creates a copy of user', 'Deletes the user variable'],
          correct: 1,
          explanation: 'const prevents you from writing user = something_else, but the object itself is still mutable. You can freely change its properties.',
        },
        {
          question: 'What is the result of "5" - 3 in JavaScript?',
          options: ['"53"', '2', '"5-3"', 'NaN'],
          correct: 1,
          explanation: 'The - operator has no string version, so JavaScript coerces "5" to the number 5, giving 5 - 3 = 2. The + operator is different — it also does string concatenation.',
        },
        {
          question: 'Which statement correctly deep-copies an object in JavaScript?',
          options: ['let b = a', 'let b = { ...a }', 'let b = JSON.parse(JSON.stringify(a))', 'let b = Object.create(a)'],
          correct: 2,
          explanation: 'Spread ({ ...a }) is a shallow copy — nested objects are still shared. JSON.parse(JSON.stringify(a)) creates a true deep copy, though it fails on functions, undefined, and circular references.',
        },
        {
          question: 'Why should you never compare floats with === for equality?',
          options: ['Floats are always integers', 'Floating point arithmetic has precision errors (0.1 + 0.2 !== 0.3)', 'JavaScript does not support floats', '=== only works with integers'],
          correct: 1,
          explanation: 'IEEE 754 floating point cannot represent most decimal numbers exactly. 0.1 + 0.2 = 0.30000000000000004 in JavaScript. Use Math.abs(a - b) < epsilon instead.',
        },
      ],
    },
    {
      id: 'fund-2-ops',
      title: 'Operators & Expressions',
      duration: '25 min',
      sections: [
        {
          type: 'text',
          content: 'An expression is any piece of code that produces a value. Operators are the symbols that combine values into expressions: +, -, *, /, ===, &&, and many more. Mastering operators means understanding not just what they do, but which ones JavaScript uses automatically to convert types — a major source of both bugs and clever tricks.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Arithmetic & Assignment Operators',
          content: `// Basic arithmetic
console.log(10 + 3);   // 13
console.log(10 - 3);   // 7
console.log(10 * 3);   // 30
console.log(10 / 3);   // 3.333...
console.log(10 % 3);   // 1  (remainder/modulo)
console.log(10 ** 3);  // 1000 (exponent: 10 cubed)

// Assignment operators — shorthand for updating variables
let x = 10;
x += 5;   // same as x = x + 5  → 15
x -= 3;   // x = x - 3           → 12
x *= 2;   // x = x * 2           → 24
x /= 4;   // x = x / 4           → 6
x **= 2;  // x = x ** 2          → 36
x %= 10;  // x = x % 10          → 6

// Increment / decrement
let count = 0;
count++;  // post-increment: returns 0, then count becomes 1
++count;  // pre-increment: count becomes 2, returns 2
count--;  // post-decrement: returns 2, then count becomes 1`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Comparison Operators — == vs ===',
          content: `// ALWAYS use === (strict equality) — checks value AND type
console.log(5 === 5);      // true
console.log(5 === "5");    // false — different types!
console.log(5 !== "5");    // true

// AVOID == (loose equality) — coerces types, causes surprises
console.log(5 == "5");     // true  (string "5" converted to number)
console.log(0 == false);   // true  (both are "falsy")
console.log(null == undefined); // true (special exception)
console.log([] == false);  // true  (empty array is falsy)

// Relational comparisons
console.log(10 > 5);    // true
console.log(10 >= 10);  // true
console.log("banana" > "apple"); // true (alphabetical comparison)`,
        },
        {
          type: 'warning',
          title: 'The == Trap',
          content: 'Using == (double equals) in JavaScript performs type coercion — it converts values to the same type before comparing. This causes endless bugs: [] == false is true, 0 == "" is true, null == undefined is true. Always use === (triple equals) unless you specifically need loose comparison (which is very rare).',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Logical Operators & Short-Circuit Evaluation',
          content: `// && (AND) — true if BOTH sides are true
console.log(true && true);   // true
console.log(true && false);  // false

// || (OR) — true if EITHER side is true
console.log(false || true);  // true
console.log(false || false); // false

// ! (NOT) — flips the boolean
console.log(!true);   // false
console.log(!0);      // true (0 is falsy)

// Short-circuit evaluation — JS stops early when result is known
const user = null;
const name = user && user.name;   // null (stops at user, never reads .name)

// ?? (nullish coalescing) — falls back ONLY for null/undefined
const score = 0;
console.log(score || 100);   // 100 (WRONG! 0 is falsy, treated as "no value")
console.log(score ?? 100);   // 0   (correct! 0 is a valid value)

// ?. (optional chaining) — safe access through possibly-null objects
const profile = { city: 'NYC' };
console.log(profile?.city);         // 'NYC'
console.log(profile?.settings?.theme ?? 'dark'); // 'dark' (safe fallback)`,
        },
        {
          type: 'tip',
          title: 'Use ?? Instead of || for Default Values',
          content: 'When providing a default value, ?? (nullish coalescing) is safer than ||. The || operator treats 0, "", and false as "missing". Use count ?? defaultCount so that 0 is kept as a valid value, not replaced by the default.',
        },
        {
          type: 'keypoints',
          title: 'Operator Essentials',
          content: '',
          items: [
            'Always use === for equality — never == unless you explicitly need type coercion',
            '% (modulo) gives the remainder: 7 % 3 = 1. Use n % 2 === 0 to check even/odd',
            '?? only falls back on null/undefined — safer than || when 0 or "" are valid values',
            '?. safely navigates nested properties without crashing on null/undefined',
            'Short-circuit: && stops at first falsy value, || stops at first truthy value',
            'Operator precedence: * and / before + and -; use parentheses when unsure',
          ],
        },
      ],
      exercises: [
        {
          id: 'fund-2-ex1',
          type: 'coding',
          title: 'Grade Calculator',
          description: `Write a function getLetterGrade(score) that converts a numeric score (0–100) to a letter grade.

Rules:
• 90–100 → 'A'
• 80–89  → 'B'
• 70–79  → 'C'
• 60–69  → 'D'
• 0–59   → 'F'

Examples:
• getLetterGrade(95) → 'A'
• getLetterGrade(83) → 'B'
• getLetterGrade(55) → 'F'`,
          starterCode: `function getLetterGrade(score) {
  // Use comparison operators and if/else
}`,
          solution: `function getLetterGrade(score) {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}`,
          testCases: [
            { input: [95], expected: 'A' },
            { input: [83], expected: 'B' },
            { input: [72], expected: 'C' },
            { input: [61], expected: 'D' },
            { input: [55], expected: 'F' },
            { input: [100], expected: 'A' },
          ],
          hints: [
            'Check from highest to lowest — once you return, no more checks run.',
            'score >= 90 covers 90, 91, 92 ... all the way to 100.',
          ],
        },
        {
          id: 'fund-2-ex2',
          type: 'coding',
          title: 'Even or Odd',
          description: `Write a function isEven(n) that returns true if n is even, false if odd.

Use the modulo operator %. A number is even if n % 2 === 0.

Examples:
• isEven(4)  → true
• isEven(7)  → false
• isEven(0)  → true`,
          starterCode: `function isEven(n) {
  // Hint: use % (modulo)
}`,
          solution: `function isEven(n) {
  return n % 2 === 0;
}`,
          testCases: [
            { input: [4], expected: true },
            { input: [7], expected: false },
            { input: [0], expected: true },
            { input: [1], expected: false },
            { input: [100], expected: true },
          ],
          hints: [
            'n % 2 gives the remainder when dividing by 2.',
            'If the remainder is 0, the number is even.',
          ],
        },
      ],
      quiz: [
        {
          question: 'What is the result of 5 === "5" in JavaScript?',
          options: ['true', 'false', 'NaN', 'TypeError'],
          correct: 1,
          explanation: '=== (strict equality) checks both value AND type. 5 is a number, "5" is a string — different types, so the result is false. == (loose equality) would return true due to type coercion.',
        },
        {
          question: 'What does 0 ?? "default" evaluate to?',
          options: ['"default"', '0', 'null', 'undefined'],
          correct: 1,
          explanation: '?? (nullish coalescing) only falls back when the left side is null or undefined. 0 is neither — it is a valid value — so 0 ?? "default" returns 0. Using 0 || "default" would wrongly return "default".',
        },
        {
          question: 'What is 17 % 5?',
          options: ['3', '2', '1', '4'],
          correct: 1,
          explanation: '% returns the remainder after division. 17 ÷ 5 = 3 with remainder 2. So 17 % 5 = 2.',
        },
      ],
    },
    {
      id: 'fund-2',
      title: 'Control Flow: Decisions & Branching',
      duration: '30 min',
      sections: [
        {
          type: 'text',
          content: 'Control flow is the order in which a program executes statements. By default, code runs top to bottom, line by line. Control flow structures like if/else, switch, and ternary operators let you branch — execute different code depending on conditions. This is what makes programs intelligent rather than just calculators.',
        },
        {
          type: 'text',
          content: 'Every condition in an if statement evaluates to either true or false. But JavaScript goes further — it has the concept of "truthy" and "falsy" values. Every value, not just booleans, can be used in a condition. This is both powerful and a frequent source of bugs.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Truthy, Falsy, and Short-Circuit Evaluation',
          content: `// The SIX falsy values in JavaScript — memorize these!
if (false)     { } // false
if (0)         { } // zero
if ("")        { } // empty string
if (null)      { } // null
if (undefined) { } // undefined
if (NaN)       { } // NaN (Not a Number)

// EVERYTHING else is truthy — including:
if ("0")       { console.log("runs!") } // non-empty string is truthy
if ([])        { console.log("runs!") } // empty array is truthy!
if ({})        { console.log("runs!") } // empty object is truthy!
if (-1)        { console.log("runs!") } // negative numbers are truthy

// Short-circuit evaluation — && and || don't just return true/false
// They return the ACTUAL VALUE that determined the result

// && returns first falsy value, or last value if all truthy
console.log(1 && 2 && 3);       // 3 (all truthy, returns last)
console.log(1 && null && 3);    // null (first falsy)

// || returns first truthy value, or last value if all falsy
console.log(null || undefined || "default");  // "default"
console.log("Fanny" || "default");            // "Fanny"

// Real-world use: default values
function greet(name) {
  const displayName = name || "Guest"; // if name is falsy, use "Guest"
  return "Hello, " + displayName;
}

// Nullish coalescing (??) — only falls back for null/undefined
// Safer than || because 0 and "" are often valid values!
const score = 0;
console.log(score || 100);  // 100 — WRONG! 0 is valid but falsy
console.log(score ?? 100);  // 0 — CORRECT! ?? only triggers for null/undefined

// Optional chaining (?.) — safe property access
const user = null;
console.log(user?.profile?.avatar); // undefined (no crash!)
// Without it: console.log(user.profile.avatar) — TypeError crash`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Python control flow — elif, match, walrus operator',
          content: `# Python if/elif/else
def get_grade(score):
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    elif score >= 70:
        return "C"
    elif score >= 60:
        return "D"
    else:
        return "F"

# Guard clauses — fail fast, avoid deep nesting
def process_order(order):
    # BAD: deeply nested
    # if order is not None:
    #     if order.is_paid:
    #         if order.items:
    #             # actual logic buried here

    # GOOD: guard clauses at the top
    if order is None:
        raise ValueError("Order cannot be None")
    if not order.is_paid:
        return "Payment required"
    if not order.items:
        return "Order is empty"

    # Now we know the order is valid — main logic is clear
    return process_items(order.items)

# Match statement (Python 3.10+) — like switch but more powerful
def handle_command(command):
    match command:
        case "quit":
            return "Goodbye!"
        case "help":
            return "Available commands: quit, help, list"
        case str(c) if c.startswith("go "):
            return f"Going to {c[3:]}"
        case _:          # default case
            return f"Unknown command: {command}"

# Walrus operator := (Python 3.8+) — assign and test in one step
import re
data = "Error: file not found on line 42"
if (match := re.search(r"line (\\d+)", data)):
    print(f"Found error on line {match.group(1)}")`,
        },
        {
          type: 'tip',
          title: 'Guard Clauses Over Nested If/Else',
          content: 'Deeply nested if/else blocks are hard to read. The "guard clause" pattern returns early for invalid cases at the top of the function, keeping the main logic at the base indentation level. If you find yourself indenting 4+ levels, refactor with guard clauses. Clean code reads like a story — you should be able to understand what a function does by reading it top to bottom.',
        },
        {
          type: 'warning',
          title: '=== vs == in JavaScript',
          content: 'Always use === (strict equality). The == operator performs type coercion: 0 == false is true, "" == false is true, null == undefined is true. These cause subtle bugs that are hard to track down. There is no reason to use == in modern JavaScript. Set up ESLint with the eqeqeq rule to enforce this automatically.',
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'Six falsy values in JS: false, 0, "", null, undefined, NaN. Everything else is truthy.',
            '&& returns first falsy value; || returns first truthy value — they return values, not just booleans.',
            'Use ?? (nullish coalescing) instead of || when 0 or "" are valid values.',
            'Use ?. (optional chaining) to safely access nested properties without crashing.',
            'Guard clauses: handle edge cases and invalid inputs first, keeping the happy path at the left margin.',
            'Never use == in JavaScript. Always use ===.',
          ],
        },
      ],
      exercises: [
        {
          id: 'fund-2-ex1',
          type: 'coding',
          title: 'Grade Calculator',
          description: `Write a function getLetterGrade(score) that converts a numeric score (0-100) to a letter grade.

Rules:
• 90-100 → "A"
• 80-89  → "B"
• 70-79  → "C"
• 60-69  → "D"
• 0-59   → "F"
• Below 0 or above 100 → "Invalid"`,
          starterCode: `function getLetterGrade(score) {
  // your code here
}`,
          solution: `function getLetterGrade(score) {
  if (score < 0 || score > 100) return "Invalid";
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}`,
          testCases: [
            { input: [95], expected: 'A', label: '95 → A' },
            { input: [85], expected: 'B', label: '85 → B' },
            { input: [75], expected: 'C', label: '75 → C' },
            { input: [65], expected: 'D', label: '65 → D' },
            { input: [50], expected: 'F', label: '50 → F' },
            { input: [101], expected: 'Invalid', label: '101 → Invalid' },
            { input: [-1], expected: 'Invalid', label: '-1 → Invalid' },
            { input: [90], expected: 'A', label: '90 → A (boundary)' },
          ],
          hints: [
            'Check for invalid input FIRST (guard clause).',
            'Then check from highest to lowest — if score >= 90 comes before >= 80, the ranges work correctly.',
          ],
        },
        {
          id: 'fund-2-ex2',
          type: 'coding',
          title: 'Leap Year Checker',
          description: `Write a function isLeapYear(year) that returns true if the year is a leap year, false otherwise.

A year is a leap year if:
1. It is divisible by 4, AND
2. It is NOT divisible by 100, UNLESS
3. It is also divisible by 400

Examples:
• 2024 → true  (divisible by 4)
• 1900 → false (divisible by 100 but NOT 400)
• 2000 → true  (divisible by 400)
• 2023 → false (not divisible by 4)`,
          starterCode: `function isLeapYear(year) {
  // Remember: divisible by 400 → YES
  //           divisible by 100 (but not 400) → NO
  //           divisible by 4   → YES
  //           otherwise        → NO
}`,
          solution: `function isLeapYear(year) {
  return (year % 400 === 0) || (year % 4 === 0 && year % 100 !== 0);
}`,
          testCases: [
            { input: [2024], expected: true, label: '2024 (div by 4)' },
            { input: [2000], expected: true, label: '2000 (div by 400)' },
            { input: [1900], expected: false, label: '1900 (div by 100, not 400)' },
            { input: [2023], expected: false, label: '2023 (not div by 4)' },
            { input: [1600], expected: true, label: '1600 (div by 400)' },
          ],
          hints: [
            'Check divisible by 400 first — this overrides the century rule.',
            'Then check divisible by 4 AND NOT divisible by 100.',
            'Use % (modulo) operator to check divisibility: year % 4 === 0',
          ],
        },
        {
          id: 'fund-2-ex3',
          type: 'coding',
          title: 'FizzBuzz (Classic Interview Warmup)',
          description: `Write a function fizzBuzz(n) that returns an array of strings for numbers 1 through n:
- "FizzBuzz" if the number is divisible by both 3 and 5
- "Fizz" if divisible by 3
- "Buzz" if divisible by 5
- The number as a string otherwise

fizzBuzz(15) → ["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]`,
          starterCode: `function fizzBuzz(n) {
  const result = [];
  // loop from 1 to n
  // check divisibility and push to result
  return result;
}`,
          solution: `function fizzBuzz(n) {
  const result = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) result.push("FizzBuzz");
    else if (i % 3 === 0) result.push("Fizz");
    else if (i % 5 === 0) result.push("Buzz");
    else result.push(String(i));
  }
  return result;
}`,
          testCases: [
            { input: [5], expected: ['1', '2', 'Fizz', '4', 'Buzz'] },
            { input: [15], expected: ['1','2','Fizz','4','Buzz','Fizz','7','8','Fizz','Buzz','11','Fizz','13','14','FizzBuzz'] },
            { input: [1], expected: ['1'] },
          ],
          hints: [
            'Check divisible by 15 (both 3 and 5) FIRST, otherwise you\'ll never reach FizzBuzz.',
            'i % 3 === 0 checks if i is divisible by 3 (no remainder).',
          ],
        },
      ],
      quiz: [
        {
          question: 'Which of these values is TRUTHY in JavaScript?',
          options: ['0', '""', '[]', 'null'],
          correct: 2,
          explanation: 'An empty array [] is truthy in JavaScript! Only 6 values are falsy: false, 0, "", null, undefined, NaN. Everything else — including empty arrays and empty objects — is truthy.',
        },
        {
          question: 'What does score ?? 100 return when score is 0?',
          options: ['100 (0 is falsy)', '0 (nullish coalescing only triggers for null/undefined)', 'NaN', 'undefined'],
          correct: 1,
          explanation: 'The ?? operator only falls back to the right side when the left side is null or undefined. Since 0 is neither, score ?? 100 returns 0. This is why ?? is safer than || for default values when 0 is a valid result.',
        },
        {
          question: 'What does user?.profile?.name return if user is null?',
          options: ['Throws a TypeError', 'null', 'undefined', '""'],
          correct: 2,
          explanation: 'Optional chaining (?.) short-circuits and returns undefined if the value before it is null or undefined, instead of throwing a TypeError.',
        },
      ],
    },
    {
      id: 'fund-3',
      title: 'Loops & Iteration',
      duration: '30 min',
      sections: [
        {
          type: 'text',
          content: 'Loops let you repeat a block of code multiple times without rewriting it. But loops are also one of the most expensive constructs in programming — every extra nested loop multiplies the work. A beginner loops; an engineer understands the time complexity of every loop and knows when to replace one with a hash map lookup.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'All loop types + when to use each',
          content: `// for loop — when you know the count ahead of time
for (let i = 0; i < 5; i++) {
  console.log(i); // 0, 1, 2, 3, 4
}

// while — when you don't know the count (event-driven loops)
let input = getUserInput();
while (input !== "quit") {
  process(input);
  input = getUserInput();
}

// do...while — guarantees at least ONE execution
let attempts = 0;
do {
  attempts++;
  result = tryConnection();
} while (!result && attempts < 3);

// for...of — iterate over any iterable (arrays, strings, Sets, Maps)
const fruits = ["apple", "banana", "cherry"];
for (const fruit of fruits) {
  console.log(fruit);
}
for (const char of "hello") {
  console.log(char); // h, e, l, l, o
}

// for...in — iterate over OBJECT KEYS (avoid for arrays!)
const person = { name: "Fanny", age: 25, city: "NY" };
for (const key in person) {
  console.log(\`\${key}: \${person[key]}\`);
}

// Array functional methods — prefer these over for loops
const numbers = [1, 2, 3, 4, 5];

// map — transform every element, returns new array
const doubled = numbers.map(n => n * 2);  // [2, 4, 6, 8, 10]

// filter — keep elements matching a condition
const evens = numbers.filter(n => n % 2 === 0);  // [2, 4]

// reduce — collapse to a single value
const sum = numbers.reduce((acc, n) => acc + n, 0);  // 15

// find — first matching element (or undefined)
const firstBig = numbers.find(n => n > 3);  // 4

// some — true if ANY element matches
const hasNegative = numbers.some(n => n < 0);  // false

// every — true if ALL elements match
const allPositive = numbers.every(n => n > 0);  // true`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Python loops — comprehensions and itertools',
          content: `# Standard loops
for i in range(10):        # 0-9
    print(i)

for i in range(2, 10, 2): # 2, 4, 6, 8 (start, stop, step)
    print(i)

# enumerate — get index AND value (use this over range(len(arr)))
fruits = ["apple", "banana", "cherry"]
for index, fruit in enumerate(fruits):
    print(f"{index}: {fruit}")

# zip — iterate over two lists in parallel
names = ["Alice", "Bob", "Carol"]
scores = [95, 87, 91]
for name, score in zip(names, scores):
    print(f"{name}: {score}")

# List comprehensions — concise, fast, Pythonic
squares = [x**2 for x in range(10)]
# [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]

# With condition (filter)
even_squares = [x**2 for x in range(10) if x % 2 == 0]
# [0, 4, 16, 36, 64]

# Dict comprehension
word_lengths = {word: len(word) for word in ["apple", "banana", "cherry"]}
# {"apple": 5, "banana": 6, "cherry": 6}

# Set comprehension
unique_lengths = {len(word) for word in ["apple", "banana", "cherry"]}
# {5, 6}

# Generator expression — lazy evaluation, saves memory
total = sum(x**2 for x in range(1_000_000))  # no list in memory!`,
        },
        {
          type: 'warning',
          title: 'Never Modify a Collection While Iterating It',
          content: 'Adding or removing items from a list/array while you\'re looping over it causes unpredictable behavior — items get skipped or you get index errors. Instead, build a new collection and replace the old one, or iterate over a copy: for item in list[:]: in Python, or iterate over [...array] in JavaScript.',
        },
        {
          type: 'tip',
          title: 'Prefer .map()/.filter()/.reduce() in JavaScript',
          content: 'Functional array methods are more readable than for loops, don\'t mutate the original array, and communicate intent clearly. map = transform, filter = keep matching, reduce = aggregate. When you see numbers.filter(n => n > 0).map(n => n * 2), you immediately know what it does without tracing a loop.',
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'for — known iterations; while — unknown iterations; do...while — at least once.',
            'for...of iterates VALUES; for...in iterates KEYS. Avoid for...in on arrays.',
            'map (transform), filter (select), reduce (aggregate) are cleaner than for loops for arrays.',
            'Never modify an array/list while iterating it — iterate a copy or build a new collection.',
            'Nested loops multiply complexity: one loop = O(n), two nested = O(n²), three = O(n³).',
            'Python comprehensions are fast, readable, and Pythonic — prefer them over for+append.',
          ],
        },
      ],
      exercises: [
        {
          id: 'fund-3-ex1',
          type: 'coding',
          title: 'Array Statistics',
          description: `Write a function arrayStats(arr) that takes an array of numbers and returns an object with:
- min: smallest number
- max: largest number
- sum: total of all numbers
- average: arithmetic mean (sum / count)

Do NOT use Math.min/Math.max — implement the comparisons yourself using a loop.

Example: arrayStats([3, 1, 4, 1, 5, 9]) → { min: 1, max: 9, sum: 23, average: 3.8333... }`,
          starterCode: `function arrayStats(arr) {
  // Loop through arr and track min, max, sum
  // Return { min, max, sum, average }
}`,
          solution: `function arrayStats(arr) {
  let min = arr[0], max = arr[0], sum = 0;
  for (const n of arr) {
    if (n < min) min = n;
    if (n > max) max = n;
    sum += n;
  }
  return { min, max, sum, average: sum / arr.length };
}`,
          testCases: [
            { input: [[3, 1, 4, 1, 5, 9]], expected: { min: 1, max: 9, sum: 23, average: 23/6 } },
            { input: [[10]], expected: { min: 10, max: 10, sum: 10, average: 10 } },
            { input: [[-3, -1, -4]], expected: { min: -4, max: -1, sum: -8, average: -8/3 } },
          ],
          hints: [
            'Initialize min and max to arr[0], then compare each element.',
            'Sum: add each number to a running total.',
            'Average: sum / arr.length.',
          ],
        },
        {
          id: 'fund-3-ex2',
          type: 'coding',
          title: 'Count Vowels',
          description: `Write a function countVowels(str) that returns the count of vowel characters (a, e, i, o, u) in a string. It should be case-insensitive.

Examples:
• countVowels("hello")       → 2 (e, o)
• countVowels("Programming") → 3 (o, a, i)
• countVowels("rhythm")      → 0`,
          starterCode: `function countVowels(str) {
  // Loop through each character
  // Check if it's a vowel (case insensitive)
}`,
          solution: `function countVowels(str) {
  const vowels = new Set("aeiou");
  let count = 0;
  for (const char of str.toLowerCase()) {
    if (vowels.has(char)) count++;
  }
  return count;
}`,
          testCases: [
            { input: ['hello'], expected: 2 },
            { input: ['Programming'], expected: 3 },
            { input: ['rhythm'], expected: 0 },
            { input: ['AEIOU'], expected: 5 },
            { input: [''], expected: 0 },
          ],
          hints: [
            'Convert the string to lowercase first so you only check lowercase vowels.',
            'Loop through each character with for...of.',
            'Check if the character is in "aeiou" using includes() or a Set.',
          ],
        },
        {
          id: 'fund-3-ex3',
          type: 'coding',
          title: 'Flatten One Level',
          description: `Write a function flattenOne(arr) that flattens exactly ONE level of nesting in an array. Do NOT use Array.prototype.flat().

Examples:
• flattenOne([1, [2, 3], [4, 5]])    → [1, 2, 3, 4, 5]
• flattenOne([[1, 2], [3, [4, 5]]])  → [1, 2, 3, [4, 5]]  (nested [4,5] stays)
• flattenOne([1, 2, 3])              → [1, 2, 3]`,
          starterCode: `function flattenOne(arr) {
  const result = [];
  // For each element: if it's an array, spread its items
  // If it's not an array, push it directly
  return result;
}`,
          solution: `function flattenOne(arr) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item)) {
      for (const subItem of item) result.push(subItem);
    } else {
      result.push(item);
    }
  }
  return result;
}`,
          testCases: [
            { input: [[1, [2, 3], [4, 5]]], expected: [1, 2, 3, 4, 5] },
            { input: [[[1, 2], [3, [4, 5]]]], expected: [1, 2, 3, [4, 5]] },
            { input: [[1, 2, 3]], expected: [1, 2, 3] },
          ],
          hints: [
            'Loop through the outer array.',
            'For each element, check if it\'s an array with Array.isArray().',
            'If it is an array, loop through its items and push them. If not, push the item directly.',
          ],
        },
      ],
      quiz: [
        {
          question: 'What is the difference between for...of and for...in in JavaScript?',
          options: [
            'They are identical',
            'for...of iterates VALUES of iterables; for...in iterates KEYS/indices of objects',
            'for...in is faster',
            'for...of only works on arrays',
          ],
          correct: 1,
          explanation: 'for...of gets values: for (const val of [1,2,3]) gives 1, 2, 3. for...in gets keys: for (const key in {a:1, b:2}) gives "a", "b". Avoid for...in on arrays — it iterates inherited properties too.',
        },
        {
          question: 'What does [1,2,3,4,5].filter(n => n % 2 === 0) return?',
          options: ['[1, 3, 5]', '[2, 4]', '[true, false, true, false, true]', '2'],
          correct: 1,
          explanation: 'filter() returns a new array containing only elements where the callback returns true. n % 2 === 0 is true for even numbers (2, 4).',
        },
        {
          question: 'What does [1,2,3].reduce((acc, n) => acc + n, 0) return?',
          options: ['[1,2,3]', '6', '0', '123'],
          correct: 1,
          explanation: 'reduce() starts with accumulator = 0, then adds each element: 0+1=1, 1+2=3, 3+3=6. Returns 6.',
        },
      ],
    },
    {
      id: 'fund-5-arr',
      title: 'Arrays & Collections',
      duration: '30 min',
      sections: [
        {
          type: 'text',
          content: 'Arrays are ordered lists that can hold any mix of values. They are the most fundamental data structure — you will use them in virtually every program you write. JavaScript arrays are dynamic (no fixed size), zero-indexed, and come packed with powerful built-in methods for transforming, searching, and combining data.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Array Basics — Create, Access, Modify',
          content: `// Creating arrays
const fruits = ['apple', 'banana', 'cherry'];
const matrix = [[1, 2], [3, 4]];  // 2D array

// Accessing elements — zero-indexed
console.log(fruits[0]);    // 'apple'
console.log(fruits[2]);    // 'cherry'
console.log(fruits[10]);   // undefined (no error)
console.log(fruits.at(-1)); // 'cherry' — last element

// Adding and removing
fruits.push('date');      // add to end
fruits.pop();             // remove from end → returns 'date'
fruits.unshift('acai');   // add to beginning
fruits.shift();           // remove from beginning → returns 'acai'
console.log(fruits.length); // 3`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Transforming Arrays — map, filter, reduce',
          content: `const numbers = [1, 2, 3, 4, 5];

// map() — transform each element, returns NEW array (original unchanged)
const doubled = numbers.map(n => n * 2);
console.log(doubled);  // [2, 4, 6, 8, 10]

// filter() — keep elements that pass a test, returns NEW array
const evens = numbers.filter(n => n % 2 === 0);
console.log(evens);  // [2, 4]

// reduce() — collapse to a single value
const sum = numbers.reduce((acc, n) => acc + n, 0);
console.log(sum);  // 15

// Chaining — the real power of functional array methods
const result = numbers
  .filter(n => n % 2 !== 0)     // [1, 3, 5] odd numbers only
  .map(n => n * n)               // [1, 9, 25] squared
  .reduce((acc, n) => acc + n, 0); // 35 total
console.log(result);  // 35`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Searching, Slicing & Sorting',
          content: `const scores = [45, 72, 88, 91, 34];

// find() — first element matching condition
const firstPass = scores.find(s => s >= 70);     // 72
const passIdx  = scores.findIndex(s => s >= 70); // 1

// some() and every()
console.log(scores.some(s => s >= 90));   // true (at least one)
console.log(scores.every(s => s >= 70));  // false (not all)

// includes() for simple checks
console.log(scores.includes(88)); // true

// slice() — extract a portion, NON-mutating
const top3 = scores.slice(1, 4);  // [72, 88, 91]
const last2 = scores.slice(-2);   // [91, 34]

// Sorting — ALWAYS pass a comparator for numbers!
const nums = [10, 1, 5, 2];
nums.sort();                  // [1, 10, 2, 5] WRONG — alphabetical
nums.sort((a, b) => a - b);  // [1, 2, 5, 10] correct ascending
nums.sort((a, b) => b - a);  // [10, 5, 2, 1] descending`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Spread Operator & Destructuring',
          content: `// Spread — copy or merge arrays safely
const a = [1, 2, 3];
const b = [4, 5, 6];
const merged = [...a, ...b]; // [1, 2, 3, 4, 5, 6]
const copy = [...a];         // independent copy (not a reference!)

// Array destructuring — unpack values by position
const [first, second, ...rest] = [10, 20, 30, 40, 50];
console.log(first);   // 10
console.log(second);  // 20
console.log(rest);    // [30, 40, 50]

// Useful patterns
const [min, max] = [Math.min(...a), Math.max(...a)]; // 1, 3
const unique = [...new Set([1, 2, 2, 3, 3, 3])];    // [1, 2, 3] remove duplicates

// Array.from() — create array from any iterable
const chars  = Array.from('hello');                       // ['h','e','l','l','o']
const range  = Array.from({ length: 5 }, (_, i) => i + 1); // [1,2,3,4,5]`,
        },
        {
          type: 'tip',
          title: 'Non-Mutating vs Mutating Methods',
          content: 'map(), filter(), slice(), and find() return NEW arrays/values and leave the original unchanged. push(), pop(), splice(), sort(), and reverse() MUTATE the original in place. Prefer non-mutating methods — they prevent accidental bugs when an array is shared across your code.',
        },
        {
          type: 'keypoints',
          title: 'Array Essentials',
          content: '',
          items: [
            'Arrays are zero-indexed — first element is [0], last is [arr.length - 1], or use .at(-1)',
            'map() transforms, filter() selects, reduce() collapses — the three most important array methods',
            'find() returns the element; findIndex() returns its index; both return undefined/-1 if not found',
            'slice() is safe (no mutation); splice() modifies the original — know the difference',
            'Always use .sort((a, b) => a - b) for numeric sorting — default sort is alphabetical',
            'Spread [...arr] makes a shallow copy; use Set to remove duplicates: [...new Set(arr)]',
          ],
        },
      ],
      exercises: [
        {
          id: 'fund-5-ex1',
          type: 'coding',
          title: 'Array Sum & Average',
          description: `Write a function arrayStats(numbers) that returns an object with the sum and average of the array.

Examples:
• arrayStats([1, 2, 3, 4, 5]) → { sum: 15, average: 3 }
• arrayStats([10, 20])        → { sum: 30, average: 15 }
• arrayStats([7])             → { sum: 7, average: 7 }`,
          starterCode: `function arrayStats(numbers) {
  // Use reduce() for sum, then compute average
}`,
          solution: `function arrayStats(numbers) {
  const sum = numbers.reduce((acc, n) => acc + n, 0);
  const average = sum / numbers.length;
  return { sum, average };
}`,
          testCases: [
            { input: [[1, 2, 3, 4, 5]], expected: { sum: 15, average: 3 } },
            { input: [[10, 20]], expected: { sum: 30, average: 15 } },
            { input: [[7]], expected: { sum: 7, average: 7 } },
          ],
          hints: [
            'Use numbers.reduce((acc, n) => acc + n, 0) to get the sum.',
            'Average = sum / numbers.length.',
            'Return an object: return { sum, average };',
          ],
        },
        {
          id: 'fund-5-ex2',
          type: 'coding',
          title: 'Filter Adults',
          description: `Write a function filterAdults(people) that takes an array of objects with name and age, and returns a new array of just the names of people aged 18 or older.

Example:
• filterAdults([
    { name: 'Alice', age: 25 },
    { name: 'Bob', age: 16 },
    { name: 'Charlie', age: 18 }
  ]) → ['Alice', 'Charlie']`,
          starterCode: `function filterAdults(people) {
  // Chain filter() and map()
}`,
          solution: `function filterAdults(people) {
  return people.filter(p => p.age >= 18).map(p => p.name);
}`,
          testCases: [
            {
              input: [[{ name: 'Alice', age: 25 }, { name: 'Bob', age: 16 }, { name: 'Charlie', age: 18 }]],
              expected: ['Alice', 'Charlie'],
            },
            {
              input: [[{ name: 'Dan', age: 12 }]],
              expected: [],
            },
          ],
          hints: [
            'Use filter(p => p.age >= 18) to keep only adults.',
            'Then chain .map(p => p.name) to extract just the names.',
          ],
        },
      ],
      quiz: [
        {
          question: 'What does [1, 2, 3].map(n => n * 2) return?',
          options: ['[1, 2, 3]', '[2, 4, 6]', '6', 'undefined'],
          correct: 1,
          explanation: 'map() creates a new array by applying the callback to each element. 1→2, 2→4, 3→6 gives [2, 4, 6]. The original array is unchanged.',
        },
        {
          question: 'Which method returns the FIRST element in an array that is greater than 10?',
          options: ['filter()', 'find()', 'indexOf()', 'reduce()'],
          correct: 1,
          explanation: 'find() returns the first element that satisfies the condition and stops searching. filter() returns ALL matching elements. find() is the right choice when you only need the first match.',
        },
        {
          question: 'What is wrong with [10, 1, 5, 2].sort()?',
          options: [
            'sort() does not exist on arrays',
            'It sorts alphabetically by default, giving [1, 10, 2, 5] instead of [1, 2, 5, 10]',
            'It throws an error for numbers',
            'Nothing — it correctly returns [1, 2, 5, 10]',
          ],
          correct: 1,
          explanation: "JavaScript's sort() converts elements to strings by default and sorts alphabetically. So 10 comes before 2 because '1' < '2'. For numeric sorting, always pass a comparator: .sort((a, b) => a - b).",
        },
      ],
    },
    {
      id: 'fund-4',
      title: 'Functions & Closures',
      duration: '35 min',
      sections: [
        {
          type: 'text',
          content: 'Functions are the single most important abstraction in programming. They let you name a concept, reuse it, test it in isolation, and compose it with other functions. The DRY principle (Don\'t Repeat Yourself) exists because of functions — any code you write twice should become a function.',
        },
        {
          type: 'text',
          content: 'In JavaScript, functions are "first-class citizens" — they can be stored in variables, passed as arguments, returned from other functions, and put in arrays or objects. This unlocks patterns like callbacks, higher-order functions, and closures that are foundational to modern JavaScript.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Function forms + first-class functions',
          content: `// 1. Function declaration — hoisted to top of scope
function add(a, b) { return a + b; }

// 2. Function expression — not hoisted
const add = function(a, b) { return a + b; };

// 3. Arrow function — shorter syntax, no own 'this'
const add = (a, b) => a + b;

// Default parameters
function greet(name = "World", greeting = "Hello") {
  return \`\${greeting}, \${name}!\`;
}

// Rest parameters — collect extra args into an array
function sum(...numbers) {
  return numbers.reduce((acc, n) => acc + n, 0);
}
console.log(sum(1, 2, 3, 4, 5)); // 15

// Functions as arguments (callbacks)
function doTwice(fn, value) {
  return fn(fn(value));
}
console.log(doTwice(n => n * 2, 3)); // 12 (3 → 6 → 12)

// Functions returning functions (higher-order functions)
function makeMultiplier(factor) {
  return function(number) {
    return number * factor;  // 'factor' is captured by closure
  };
}
const double = makeMultiplier(2);
const triple = makeMultiplier(3);
console.log(double(5));  // 10
console.log(triple(5));  // 15

// Function composition
const compose = (f, g) => x => f(g(x));
const addOne = x => x + 1;
const square = x => x * x;
const squareThenAddOne = compose(addOne, square);
console.log(squareThenAddOne(4)); // 17 (4² + 1)`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Closures — the most powerful (and confusing) JS concept',
          content: `// A closure is a function that remembers variables from
// the scope where it was CREATED, even after that scope exits.

function makeCounter(initialValue = 0) {
  let count = initialValue; // this variable lives in the closure

  return {
    increment() { count++; },
    decrement() { count--; },
    reset()     { count = initialValue; },
    getValue()  { return count; },
  };
}

const counter = makeCounter(10);
counter.increment(); // count: 11
counter.increment(); // count: 12
counter.decrement(); // count: 11
console.log(counter.getValue()); // 11
// 'count' is private — you can't access it from outside!

// Practical use: memoization (cache results of expensive functions)
function memoize(fn) {
  const cache = {};  // cache lives in the closure

  return function(...args) {
    const key = JSON.stringify(args);
    if (key in cache) {
      console.log("Cache hit!");
      return cache[key];
    }
    cache[key] = fn(...args);
    return cache[key];
  };
}

const expensiveSquare = memoize(n => {
  // imagine this takes a long time
  return n * n;
});

expensiveSquare(4);  // computed: 16
expensiveSquare(4);  // Cache hit! 16 (instant)
expensiveSquare(5);  // computed: 25

// Classic closure trap in loops (IMPORTANT for interviews)
// WRONG — all callbacks share the same 'i' variable
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100); // prints 3, 3, 3
}

// CORRECT — use let (block-scoped, new i each iteration)
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100); // prints 0, 1, 2
}`,
        },
        {
          type: 'tip',
          title: 'Pure Functions Make Code Reliable',
          content: 'A pure function always returns the same output for the same input and has no side effects (doesn\'t modify external state). Pure functions are the easiest to test, debug, and reason about. Always prefer pure functions. When you must have side effects (network calls, file I/O, DOM updates), isolate them from your core logic.',
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'Functions are first-class in JS — store them, pass them, return them.',
            'A closure is a function that captures variables from its defining scope.',
            'Use rest parameters (...args) to accept any number of arguments.',
            'Higher-order functions take or return functions — the foundation of functional programming.',
            'Pure functions: same input → same output, no side effects. Prefer them.',
            'Memoization caches function results to avoid recomputing expensive operations.',
            'Use let (not var) in loops to avoid the classic closure trap.',
          ],
        },
      ],
      exercises: [
        {
          id: 'fund-4-ex1',
          type: 'coding',
          title: 'Make Multiplier (Closure)',
          description: `Write a function makeMultiplier(factor) that returns a NEW function. The returned function takes a number and multiplies it by factor.

This exercises closures — the returned function must "remember" factor.

Examples:
• const double = makeMultiplier(2); double(5) → 10
• const triple = makeMultiplier(3); triple(7) → 21
• makeMultiplier(10)(4) → 40`,
          starterCode: `function makeMultiplier(factor) {
  // return a function that multiplies its argument by factor
}`,
          solution: `function makeMultiplier(factor) {
  return function(number) {
    return number * factor;
  };
}`,
          testCases: [
            { input: [2], thenCall: [5], expected: 10, label: 'makeMultiplier(2)(5)' },
            { input: [3], thenCall: [7], expected: 21, label: 'makeMultiplier(3)(7)' },
            { input: [10], thenCall: [4], expected: 40, label: 'makeMultiplier(10)(4)' },
          ],
          hints: ['Return a function (not a value) from makeMultiplier.', 'The inner function closes over the factor variable.'],
        },
        {
          id: 'fund-4-ex2',
          type: 'coding',
          title: 'Memoize Function',
          description: `Write a function memoize(fn) that wraps a function and caches its results. When called with the same arguments again, return the cached result instead of calling fn again.

The cache key should be JSON.stringify of the arguments.

Example:
const slowSquare = memoize(n => n * n);
slowSquare(4) // computes 16
slowSquare(4) // returns cached 16 (fn not called again)`,
          starterCode: `function memoize(fn) {
  const cache = {};
  return function(...args) {
    // Check cache first
    // If miss, compute and store in cache
  };
}`,
          solution: `function memoize(fn) {
  const cache = {};
  return function(...args) {
    const key = JSON.stringify(args);
    if (key in cache) return cache[key];
    cache[key] = fn(...args);
    return cache[key];
  };
}`,
          testCases: [
            { input: [(n: number) => n * n], thenCall: [4], expected: 16, label: 'memoize(square)(4)' },
            { input: [(a: number, b: number) => a + b], thenCall: [2, 3], expected: 5, label: 'memoize(add)(2, 3)' },
          ],
          hints: ['Use JSON.stringify(args) as the cache key.', 'Check if key in cache before computing.', 'Store the result in cache[key] after computing.'],
        },
        {
          id: 'fund-4-ex3',
          type: 'coding',
          title: 'Function Pipeline',
          description: `Write a function pipeline(...fns) that takes any number of functions and returns a NEW function. When the new function is called with a value, it passes that value through all functions in order, left to right.

pipeline(f, g, h)(x) should equal h(g(f(x)))

Examples:
const process = pipeline(
  x => x * 2,     // double
  x => x + 10,    // add 10
  x => x * x      // square
);
process(3) → ((3 * 2) + 10)^2 = 16^2 = 256`,
          starterCode: `function pipeline(...fns) {
  return function(value) {
    // Apply each function in fns to value in order
    // Hint: this is a perfect use case for reduce!
  };
}`,
          solution: `function pipeline(...fns) {
  return function(value) {
    return fns.reduce((acc, fn) => fn(acc), value);
  };
}`,
          testCases: [
            { input: [(x: number) => x * 2, (x: number) => x + 10, (x: number) => x * x], thenCall: [3], expected: 256, label: 'double → +10 → square' },
            { input: [(x: number) => x + 1], thenCall: [41], expected: 42, label: 'Single function' },
            { input: [], thenCall: [7], expected: 7, label: 'No functions returns the value unchanged' },
          ],
          hints: [
            'Use fns.reduce((acc, fn) => fn(acc), initialValue) to apply functions in sequence.',
            'The initial value for reduce is the input value.',
          ],
        },
      ],
      quiz: [
        {
          question: 'What is a closure in JavaScript?',
          options: [
            'A function that is immediately invoked',
            'A function that captures and remembers variables from its outer scope',
            'A way to close a browser window',
            'A function with no return value',
          ],
          correct: 1,
          explanation: 'A closure is created when a function is defined inside another function and accesses variables from the outer function. The inner function "closes over" those variables, keeping them alive even after the outer function returns.',
        },
        {
          question: 'What is a pure function?',
          options: [
            'A function written in pure JavaScript with no libraries',
            'A function that always returns the same output for the same input and has no side effects',
            'A function with only one parameter',
            'A function that uses const instead of let',
          ],
          correct: 1,
          explanation: 'Pure functions are predictable and testable. They don\'t modify external state, don\'t depend on external state, and always return the same result for the same arguments.',
        },
      ],
    },
    {
      id: 'fund-5',
      title: 'Object-Oriented Programming',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'Object-Oriented Programming (OOP) is a paradigm that organizes code around "objects" — bundles of data (properties) and behavior (methods). Rather than writing procedures that act on data, you model the world as interacting objects. OOP was the dominant paradigm in industry for decades and remains essential for understanding large codebases.',
        },
        {
          type: 'text',
          content: 'The four pillars of OOP — Encapsulation, Inheritance, Polymorphism, and Abstraction — form the vocabulary of software design interviews. Understanding them deeply (not just memorizing definitions) separates junior developers from engineers.',
        },
        {
          type: 'code',
          language: 'python',
          title: 'Python Classes — encapsulation and dunder methods',
          content: `class BankAccount:
    """Encapsulates balance and controls all access to it."""

    # Class variable — shared by ALL instances
    interest_rate = 0.05

    def __init__(self, owner, initial_balance=0):
        self.owner = owner
        self._balance = initial_balance  # _ = "private by convention"
        self._transactions = []

    # Property — getter/setter disguised as an attribute
    @property
    def balance(self):
        return self._balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("Deposit must be positive")
        self._balance += amount
        self._transactions.append(f"+{amount}")
        return self  # return self enables method chaining

    def withdraw(self, amount):
        if amount > self._balance:
            raise ValueError("Insufficient funds")
        self._balance -= amount
        self._transactions.append(f"-{amount}")
        return self

    def apply_interest(self):
        interest = self._balance * self.interest_rate
        self.deposit(interest)
        return self

    # __str__ — called by print() and str()
    def __str__(self):
        return f"Account({self.owner}, \${self._balance:.2f})"

    # __repr__ — unambiguous, for debugging
    def __repr__(self):
        return f"BankAccount(owner={self.owner!r}, balance={self._balance})"

    # __len__, __add__, __eq__ can also be implemented

# Method chaining: deposit().withdraw().apply_interest()
account = BankAccount("Fanny", 1000)
account.deposit(500).withdraw(200).apply_interest()
print(account)  # Account(Fanny, $1365.00)`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Inheritance and Polymorphism',
          content: `class Animal:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def speak(self):
        raise NotImplementedError("Subclasses must implement speak()")

    def describe(self):
        return f"I am {self.name}, age {self.age}"


class Dog(Animal):
    def __init__(self, name, age, breed):
        super().__init__(name, age)   # call parent __init__
        self.breed = breed

    def speak(self):                  # Override parent method
        return f"{self.name} says: Woof!"

    def fetch(self, item):
        return f"{self.name} fetches the {item}!"


class Cat(Animal):
    def speak(self):
        return f"{self.name} says: Meow!"

    def purr(self):
        return f"{self.name} purrs..."


# Polymorphism — same method call, different behavior
animals = [Dog("Rex", 3, "Lab"), Cat("Luna", 2), Dog("Buddy", 5, "Poodle")]

for animal in animals:
    print(animal.speak())  # each class has its own speak()
# Rex says: Woof!
# Luna says: Meow!
# Buddy says: Woof!

# isinstance() — check type safely
print(isinstance(animals[0], Dog))    # True
print(isinstance(animals[0], Animal)) # True (Dog IS-AN Animal)
print(isinstance(animals[1], Dog))    # False

# Multiple inheritance is possible in Python (use carefully)
class FlyingFish(Fish, Bird):  # Diamond problem!
    pass`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'JavaScript classes + the prototype chain',
          content: `class Vehicle {
  #mileage = 0;  // private field (ES2022)

  constructor(make, model, year) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  drive(miles) {
    this.#mileage += miles;
    return this;
  }

  get mileage() { return this.#mileage; }

  toString() {
    return \`\${this.year} \${this.make} \${this.model} (\${this.#mileage}mi)\`;
  }

  // Static methods belong to the CLASS, not instances
  static compare(v1, v2) {
    return v1.year - v2.year;
  }
}

class ElectricVehicle extends Vehicle {
  #batteryLevel = 100;

  constructor(make, model, year, range) {
    super(make, model, year);  // must call super() first
    this.range = range;
  }

  charge() {
    this.#batteryLevel = 100;
    return this;
  }

  drive(miles) {
    this.#batteryLevel -= (miles / this.range) * 100;
    return super.drive(miles);  // call parent method
  }

  get batteryLevel() { return Math.round(this.#batteryLevel); }
}

const tesla = new ElectricVehicle("Tesla", "Model 3", 2024, 358);
tesla.drive(100).drive(50);
console.log(tesla.toString()); // 2024 Tesla Model 3 (150mi)
console.log(tesla.batteryLevel); // ~58%

// IMPORTANT: JS classes are syntactic sugar over prototypes
// Every object has a [[Prototype]] chain for method lookup
console.log(tesla instanceof ElectricVehicle); // true
console.log(tesla instanceof Vehicle);          // true`,
        },
        {
          type: 'tip',
          title: 'Composition Over Inheritance',
          content: 'Deep inheritance chains ("AbstractAnimalFactoryBean") are a code smell. Prefer composition — giving an object other objects as properties — over inheritance when the IS-A relationship is not obvious. A "FlyingCar" that extends both "Car" and "Airplane" is better modeled as a Car that HAS-A FlightSystem. This is the "Composition over Inheritance" principle from Design Patterns.',
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'Encapsulation: bundle data + methods, hide internal state (private fields/properties).',
            'Inheritance: child class extends parent, uses super() to call parent constructor.',
            'Polymorphism: same method name behaves differently per subclass.',
            'Abstraction: expose only what\'s necessary; hide complexity behind clean interfaces.',
            'Python uses _ prefix for "private by convention"; JS uses # for truly private fields.',
            'Static methods belong to the class itself, not to instances.',
            'Prefer composition over deep inheritance hierarchies.',
          ],
        },
      ],
      exercises: [
        {
          id: 'fund-5-oop-ex1',
          type: 'coding',
          title: 'Stack Data Structure',
          entryFn: 'stackDemo',
          description: `Implement a Stack class in JavaScript with these methods:
- push(item)    — add item to the top
- pop()         — remove and return top item (return null if empty)
- peek()        — return top item without removing (return null if empty)
- isEmpty()     — return true if no items
- size()        — return number of items

A stack is Last In, First Out (LIFO) — like a stack of plates.
The stackDemo function below is already written — the tests drive your class through it.`,
          starterCode: `class Stack {
  constructor() {
    this.items = [];
  }

  push(item) {
    // add to top
  }

  pop() {
    // remove and return top (null if empty)
  }

  peek() {
    // return top without removing (null if empty)
  }

  isEmpty() {
    // return true if empty
  }

  size() {
    // return number of items
  }
}

// Test driver (already complete — do not modify):
// runs a list of operations and records each result.
function stackDemo(ops) {
  const s = new Stack();
  const out = [];
  for (const [op, val] of ops) {
    if (op === 'push') s.push(val);
    else out.push(s[op]());
  }
  return out;
}`,
          solution: `class Stack {
  constructor() {
    this.items = [];
  }
  push(item) { this.items.push(item); }
  pop() { return this.items.length === 0 ? null : this.items.pop(); }
  peek() { return this.items.length === 0 ? null : this.items[this.items.length - 1]; }
  isEmpty() { return this.items.length === 0; }
  size() { return this.items.length; }
}

function stackDemo(ops) {
  const s = new Stack();
  const out = [];
  for (const [op, val] of ops) {
    if (op === 'push') s.push(val);
    else out.push(s[op]());
  }
  return out;
}`,
          testCases: [
            { input: [[['push', 1], ['push', 2], ['peek'], ['size'], ['pop'], ['pop'], ['isEmpty']]], expected: [2, 2, 2, 1, true], label: 'LIFO order' },
            { input: [[['pop'], ['peek'], ['isEmpty']]], expected: [null, null, true], label: 'Empty stack returns null' },
          ],
          hints: [
            'Use an internal array this.items to store elements.',
            'push() adds to end; pop() removes from end — arrays support both natively.',
            'peek() returns the last item: this.items[this.items.length - 1]',
          ],
        },
        {
          id: 'fund-5-oop-ex2',
          type: 'coding',
          title: 'Bank Account Class',
          entryFn: 'accountDemo',
          description: `Implement a BankAccount class with:
- constructor(owner, initialBalance = 0)
- deposit(amount) — add to balance, return new balance. Throw an Error for amounts <= 0.
- withdraw(amount) — subtract from balance, return new balance. Throw an Error if amount > balance.
- getBalance() — return current balance
- getOwner() — return owner name

The _balance should NOT be directly accessible (keep it internal).
The accountDemo driver below is already complete — the tests drive your class through it.`,
          starterCode: `class BankAccount {
  constructor(owner, initialBalance = 0) {
    // initialize owner and balance
  }

  deposit(amount) {
    // validate amount > 0, add to balance, return new balance
  }

  withdraw(amount) {
    // validate amount <= balance, subtract, return new balance
  }

  getBalance() { }

  getOwner() { }
}

// Test driver (already complete — do not modify):
function accountDemo(owner, initialBalance, depositAmt, withdrawAmt) {
  const acct = new BankAccount(owner, initialBalance);
  acct.deposit(depositAmt);
  let error = null;
  try {
    acct.withdraw(withdrawAmt);
  } catch (e) {
    error = 'rejected';
  }
  return { owner: acct.getOwner(), balance: acct.getBalance(), error };
}`,
          solution: `class BankAccount {
  constructor(owner, initialBalance = 0) {
    this._owner = owner;
    this._balance = initialBalance;
  }
  deposit(amount) {
    if (amount <= 0) throw new Error("Amount must be positive");
    this._balance += amount;
    return this._balance;
  }
  withdraw(amount) {
    if (amount > this._balance) throw new Error("Insufficient funds");
    this._balance -= amount;
    return this._balance;
  }
  getBalance() { return this._balance; }
  getOwner() { return this._owner; }
}

function accountDemo(owner, initialBalance, depositAmt, withdrawAmt) {
  const acct = new BankAccount(owner, initialBalance);
  acct.deposit(depositAmt);
  let error = null;
  try {
    acct.withdraw(withdrawAmt);
  } catch (e) {
    error = 'rejected';
  }
  return { owner: acct.getOwner(), balance: acct.getBalance(), error };
}`,
          testCases: [
            { input: ['Fanny', 100, 50, 30], expected: { owner: 'Fanny', balance: 120, error: null }, label: 'Normal deposit + withdraw' },
            { input: ['Alex', 10, 5, 500], expected: { owner: 'Alex', balance: 15, error: 'rejected' }, label: 'Overdraw is rejected' },
          ],
          hints: [
            'Store balance in this._balance (convention for "private").',
            'Throw an error for invalid operations — use throw new Error("message").',
            'Return the new balance after deposit/withdraw.',
          ],
        },
      ],
      quiz: [
        {
          question: 'What does the "super()" call do in a subclass constructor?',
          options: [
            'Calls the superuser method',
            'Calls the parent class\'s constructor to set up inherited properties',
            'Creates a new instance of the parent class',
            'Deletes the child class',
          ],
          correct: 1,
          explanation: 'super() invokes the parent class\'s constructor. In JavaScript, you MUST call super() before accessing "this" in a derived class constructor. It sets up the inherited parts of the object.',
        },
        {
          question: 'What is encapsulation?',
          options: [
            'Putting code in a capsule file',
            'Bundling data and methods together, and hiding internal state from outside access',
            'A way to inherit from multiple classes',
            'Making all properties public',
          ],
          correct: 1,
          explanation: 'Encapsulation bundles related data and behavior into one unit (a class), and restricts direct access to internal state. You interact through a controlled interface (methods), not raw properties.',
        },
      ],
    },
    {
      id: 'fund-8-err',
      title: 'Error Handling & Debugging',
      duration: '30 min',
      sections: [
        {
          type: 'text',
          content: 'Errors are not failures — they are information. Every bug you encounter is your program telling you something about how it actually works vs how you thought it worked. Learning to read error messages, use the debugger, and write defensive code is what separates beginners from professional developers.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Error Types — What the Message Means',
          content: `// SyntaxError — invalid code that can't be parsed
// const x = ;  // SyntaxError: Unexpected token

// ReferenceError — using a variable that doesn't exist
// console.log(foo);  // ReferenceError: foo is not defined

// TypeError — wrong type for an operation
// null.toString();  // TypeError: Cannot read properties of null

// RangeError — value out of allowed range
// new Array(-1);  // RangeError: Invalid array length

// Custom Error — throw your own
throw new Error('User not found');
// Error: User not found
// Stack trace shows exactly where it happened`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'try / catch / finally',
          content: `// Basic pattern
try {
  const data = JSON.parse('invalid json {{{');  // will throw
  console.log(data);
} catch (err) {
  console.error('Parse failed:', err.message);  // handle it
} finally {
  console.log('This always runs — cleanup code goes here');
}

// Throwing custom errors
function divide(a, b) {
  if (b === 0) throw new Error('Cannot divide by zero');
  return a / b;
}

try {
  console.log(divide(10, 2));  // 5
  console.log(divide(10, 0));  // throws!
} catch (err) {
  console.error(err.message);  // 'Cannot divide by zero'
}

// Async error handling
async function fetchUser(id) {
  try {
    const res = await fetch('/api/users/' + id);
    if (!res.ok) throw new Error('User not found: ' + res.status);
    return await res.json();
  } catch (err) {
    console.error('fetchUser failed:', err.message);
    return null;
  }
}`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Debugging Techniques',
          content: `// 1. console.log — the classic
console.log('value:', myVar);        // print a value
console.log({ a, b, c });           // object shorthand — shows names too
console.table(arrayOfObjects);      // pretty table view
console.error('red error message');
console.warn('yellow warning');

// 2. Check intermediate values
function sumSquares(nums) {
  console.log('input:', nums);
  const squared = nums.map(n => n * n);
  console.log('squared:', squared);
  const total = squared.reduce((a, b) => a + b, 0);
  console.log('total:', total);
  return total;
}

// 3. Defensive assertions
function getUser(id) {
  if (typeof id !== 'number') throw new TypeError('id must be a number, got: ' + typeof id);
  if (id <= 0) throw new RangeError('id must be positive');
  // ... rest of function
}

// 4. Browser DevTools: Sources tab → click line number → set breakpoint
// Execution will pause there and you can inspect all variables`,
        },
        {
          type: 'tip',
          title: 'Read the Stack Trace',
          content: 'When an error appears in the console, do not panic. Read it top to bottom: the first line is the error message (what went wrong), the lines below are the stack trace (where it happened, from innermost to outermost function call). Click the file:line link in the DevTools console to jump directly to the broken line.',
        },
        {
          type: 'warning',
          title: 'Avoid Silent Failures',
          content: 'Never use a catch block that silently swallows errors: catch (err) { } with no body. You will never know something went wrong. At minimum log the error: catch (err) { console.error(err); }. Silent failures are the hardest bugs to find because the program appears to work but produces wrong results.',
        },
        {
          type: 'keypoints',
          title: 'Error Handling Essentials',
          content: '',
          items: [
            'Use try/catch to handle errors you expect — network failures, bad input, missing data',
            'The finally block always runs — use it for cleanup (closing files, hiding loaders)',
            'throw new Error("message") lets you create your own descriptive errors',
            'Read error messages top to bottom: type → message → stack trace → your file',
            'console.log({ a, b }) shows the variable name alongside the value — more useful than console.log(a)',
            'Never silently swallow errors in an empty catch block — always log at minimum',
          ],
        },
      ],
      exercises: [
        {
          id: 'fund-8-ex1',
          type: 'coding',
          title: 'Safe Division',
          description: `Write a function safeDivide(a, b) that divides a by b. If b is 0, return null instead of throwing an error.

Examples:
• safeDivide(10, 2)  → 5
• safeDivide(7, 0)   → null
• safeDivide(9, 3)   → 3`,
          starterCode: `function safeDivide(a, b) {
  // Handle the division by zero case
}`,
          solution: `function safeDivide(a, b) {
  if (b === 0) return null;
  return a / b;
}`,
          testCases: [
            { input: [10, 2], expected: 5 },
            { input: [7, 0], expected: null },
            { input: [9, 3], expected: 3 },
            { input: [0, 5], expected: 0 },
          ],
          hints: [
            'Check if b === 0 before dividing.',
            'Return null for the error case, otherwise return a / b.',
          ],
        },
        {
          id: 'fund-8-ex2',
          type: 'coding',
          title: 'Safe JSON Parse',
          description: `Write a function safeParseJSON(str) that parses a JSON string and returns the result. If the string is invalid JSON, return null instead of crashing.

Examples:
• safeParseJSON('{"name":"Fanny"}') → { name: 'Fanny' }
• safeParseJSON('[1,2,3]')          → [1, 2, 3]
• safeParseJSON('not json')         → null`,
          starterCode: `function safeParseJSON(str) {
  // Use try/catch around JSON.parse
}`,
          solution: `function safeParseJSON(str) {
  try {
    return JSON.parse(str);
  } catch (err) {
    return null;
  }
}`,
          testCases: [
            { input: ['{"name":"Fanny"}'], expected: { name: 'Fanny' } },
            { input: ['[1,2,3]'], expected: [1, 2, 3] },
            { input: ['not json'], expected: null },
            { input: [''], expected: null },
          ],
          hints: [
            'Wrap JSON.parse(str) in a try block.',
            'In the catch block, return null.',
          ],
        },
      ],
      quiz: [
        {
          question: 'What kind of error do you get when you access a property on null?',
          options: ['SyntaxError', 'TypeError', 'RangeError', 'ReferenceError'],
          correct: 1,
          explanation: 'TypeError occurs when an operation is performed on a value of the wrong type. null has no properties, so accessing null.anything throws "TypeError: Cannot read properties of null".',
        },
        {
          question: 'When does the finally block run?',
          options: [
            'Only when there is no error',
            'Only when there is an error',
            'Always — whether an error occurred or not',
            'Only when you explicitly call it',
          ],
          correct: 2,
          explanation: 'finally always executes after the try and catch blocks, regardless of whether an error occurred. It is used for cleanup code that must run no matter what (closing connections, hiding loading spinners, etc.).',
        },
        {
          question: 'What is wrong with: try { doSomething(); } catch (err) { }',
          options: [
            'Syntax is incorrect',
            'catch must rethrow the error',
            'The empty catch silently swallows the error — you will never know it happened',
            'try/catch cannot wrap function calls',
          ],
          correct: 2,
          explanation: 'An empty catch block is an anti-pattern. The error is swallowed silently and the program continues as if nothing went wrong — producing wrong results with no clue why. Always at least log the error: catch (err) { console.error(err); }',
        },
      ],
    },
    {
      id: 'fund-9-mem',
      title: 'Memory & How Computers Work',
      duration: '30 min',
      sections: [
        {
          type: 'text',
          content: 'Every program you write runs on real hardware — a CPU executing instructions, memory holding values, and a call stack tracking where you are. Understanding this mental model makes you a dramatically better programmer. You will immediately understand why certain bugs happen, why performance matters, and what "garbage collection" means when you read about it.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Stack vs Heap — Where Values Live',
          content: `// STACK — small, fast, automatically managed
// Primitive values (numbers, booleans, strings) live here
// Each function call gets a "stack frame" with its local variables

function add(a, b) {   // a and b are on the stack
  const result = a + b; // result is on the stack
  return result;
}
// When add() returns, its stack frame is destroyed — all locals gone

// HEAP — large, dynamic, managed by garbage collector
// Objects and arrays live here — referenced by pointers on the stack

const user = { name: 'Fanny', age: 25 }; // object is on the heap
// 'user' variable on the stack holds a REFERENCE (pointer) to the heap

const arr = [1, 2, 3];  // array on the heap
const copy = arr;        // copy holds the SAME reference (same heap address)
copy.push(4);
console.log(arr); // [1, 2, 3, 4] — same array! both point to it`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'The Call Stack — Function Execution Order',
          content: `// The call stack is a LIFO (last in, first out) structure
// Every function call pushes a frame; every return pops it

function greet(name) {
  const msg = 'Hello, ' + name;  // frame 3 — pushed
  return msg;                     // frame 3 — popped
}

function welcome(user) {
  const greeting = greet(user.name); // frame 2 — pushed, calls greet
  console.log(greeting);             // runs after greet returns
}                                    // frame 2 — popped

welcome({ name: 'Fanny' });          // frame 1 — pushed
// After all returns, call stack is empty again

// Stack overflow — too many nested calls (usually infinite recursion)
function infinite() {
  return infinite(); // keeps pushing frames until stack runs out
}
// RangeError: Maximum call stack size exceeded`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Garbage Collection & Memory Leaks',
          content: `// JavaScript automatically frees memory that is no longer reachable
// This is called garbage collection (GC)

let data = { users: [1, 2, 3, 4, 5] };  // heap memory allocated
data = null;  // data is now unreachable → GC will free it

// Memory leak — keeping references longer than needed
const cache = {};
function processUser(id) {
  cache[id] = loadHeavyData(id); // grows forever if IDs keep increasing!
}
// Fix: use a Map with a max size, or delete old entries

// Event listener leak — common in web apps
function setup() {
  const button = document.getElementById('btn');
  button.addEventListener('click', heavyHandler); // memory held!
  // Fix: remove the listener when component is destroyed:
  // button.removeEventListener('click', heavyHandler);
}

// Closures can hold references longer than expected
function makeCounter() {
  let count = 0;            // this memory stays alive as long as
  return () => ++count;     // the returned function exists (closure!)
}`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Binary & How Data Is Stored',
          content: `// Computers store EVERYTHING as binary (0s and 1s)
// 1 bit = 0 or 1.  8 bits = 1 byte.  1024 bytes = 1 KB

// Binary to decimal
// 1010 in binary = 1×8 + 0×4 + 1×2 + 0×1 = 10 in decimal
// 1111 in binary = 8+4+2+1 = 15

// JavaScript integer to binary string
console.log((10).toString(2));  // "1010"
console.log((255).toString(2)); // "11111111" — one byte, all 1s

// Bitwise operators (rarely used but good to know exist)
console.log(5 & 3);   // AND:  0101 & 0011 = 0001 = 1
console.log(5 | 3);   // OR:   0101 | 0011 = 0111 = 7
console.log(5 ^ 3);   // XOR:  0101 ^ 0011 = 0110 = 6
console.log(~5);       // NOT:  flips all bits = -6

// Characters are stored as numbers (ASCII / Unicode)
console.log('A'.charCodeAt(0)); // 65
console.log(String.fromCharCode(65)); // 'A'`,
        },
        {
          type: 'tip',
          title: 'Mental Model: Variables Are Labels, Not Boxes',
          content: 'A variable does not "contain" a value — it is a label pointing to where the value lives in memory. Primitives are small enough that copying them is cheap (the label points to a copy). Objects are too large to copy constantly, so the label points to the same shared object on the heap. This is why obj1 = obj2 does not give you two independent objects.',
        },
        {
          type: 'keypoints',
          title: 'Memory & Execution Essentials',
          content: '',
          items: [
            'Stack: holds primitive values and function call frames — fast, automatically freed on return',
            'Heap: holds objects and arrays — manual lifetime managed by garbage collector',
            'Variables for objects hold REFERENCES (memory addresses), not copies of the data',
            'Call stack: last in, first out — deep recursion without a base case causes stack overflow',
            'Garbage collector frees memory that has no more references pointing to it',
            'Memory leaks happen when you hold references longer than needed (caches, event listeners, closures)',
          ],
        },
      ],
      exercises: [
        {
          id: 'fund-9-ex1',
          type: 'coding',
          title: 'Decimal to Binary',
          description: `Write a function decimalToBinary(n) that converts a non-negative integer to its binary string representation.

Examples:
• decimalToBinary(0)  → '0'
• decimalToBinary(10) → '1010'
• decimalToBinary(255)→ '11111111'`,
          starterCode: `function decimalToBinary(n) {
  // Hint: n.toString(2) converts to binary string
}`,
          solution: `function decimalToBinary(n) {
  if (n === 0) return '0';
  return n.toString(2);
}`,
          testCases: [
            { input: [0], expected: '0' },
            { input: [10], expected: '1010' },
            { input: [255], expected: '11111111' },
            { input: [1], expected: '1' },
            { input: [8], expected: '1000' },
          ],
          hints: [
            'JavaScript numbers have a .toString(base) method.',
            'n.toString(2) converts to base-2 (binary) as a string.',
            'Handle 0 specially — toString(2) works but confirm expected output.',
          ],
        },
        {
          id: 'fund-9-ex2',
          type: 'coding',
          title: 'Count References',
          description: `Write a function countShared(arr) that takes an array of objects and returns how many pairs of elements share the same reference (i.e., are the same object in memory using ===).

For simplicity: check if arr[0] === arr[1], arr[0] === arr[2], arr[1] === arr[2], etc. Return the count of pairs that are identical references.

Examples:
const obj = { x: 1 };
• countShared([obj, obj, {}])  → 1  (arr[0] and arr[1] are the same object)
• countShared([obj, {}, {}])   → 0  (no two are the same reference)`,
          starterCode: `function countShared(arr) {
  let count = 0;
  // Check every pair with ===
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      // your code here
    }
  }
  return count;
}`,
          solution: `function countShared(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) count++;
    }
  }
  return count;
}`,
          testCases: [
            { input: [[{ x: 1 }, { x: 1 }, { x: 1 }]], expected: 0 },
          ],
          hints: [
            '=== on objects checks if they are the SAME object in memory, not if they look the same.',
            'Two objects with the same properties are NOT === unless they are literally the same object.',
          ],
        },
      ],
      quiz: [
        {
          question: 'Where do objects and arrays live in memory?',
          options: ['Stack', 'Heap', 'CPU registers', 'ROM'],
          correct: 1,
          explanation: 'Objects and arrays live in the heap — a large memory region managed by the garbage collector. The variable on the stack holds only a reference (pointer) to the actual data in the heap.',
        },
        {
          question: 'What causes a "Maximum call stack size exceeded" error?',
          options: [
            'An array that is too large',
            'Infinite recursion — a function calling itself with no base case',
            'Too many variables declared',
            'Using var instead of let',
          ],
          correct: 1,
          explanation: 'Each function call pushes a frame onto the call stack. Infinite recursion (a function that keeps calling itself) pushes frames indefinitely until the stack runs out of space, causing a RangeError.',
        },
        {
          question: 'What is binary for the decimal number 8?',
          options: ['1010', '1001', '1000', '0111'],
          correct: 2,
          explanation: '8 in binary is 1000. In binary: 8 = 1×2³ + 0×2² + 0×2¹ + 0×2⁰ = 8. Powers of 2 in binary always look like 1 followed by zeros.',
        },
      ],
    },
    {
      id: 'fund-10-final',
      title: 'Final Project & Assessment',
      duration: '45 min',
      sections: [
        {
          type: 'text',
          content: 'You have covered all the core building blocks of programming: variables, operators, control flow, loops, arrays, functions, OOP, error handling, and how computers store and execute code. This final lesson brings everything together. You will build a complete mini-application from scratch and take a cumulative assessment spanning all topics.',
        },
        {
          type: 'text',
          content: 'The capstone project below is a Student Grade Tracker — a small but complete program that uses every concept you have learned. It manages a list of students, calculates statistics, handles edge cases, and uses object-oriented design. Build it step by step: get each feature working before moving to the next.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Capstone Project: Student Grade Tracker',
          content: `class GradeTracker {
  constructor() {
    this.students = [];  // [{ name, scores: [] }]
  }

  // Add a student
  addStudent(name) {
    if (typeof name !== 'string' || name.trim() === '') {
      throw new Error('Student name must be a non-empty string');
    }
    if (this.students.find(s => s.name === name)) {
      throw new Error(\`Student "\${name}" already exists\`);
    }
    this.students.push({ name, scores: [] });
  }

  // Add a score for a student
  addScore(name, score) {
    if (typeof score !== 'number' || score < 0 || score > 100) {
      throw new Error('Score must be a number between 0 and 100');
    }
    const student = this.students.find(s => s.name === name);
    if (!student) throw new Error(\`Student "\${name}" not found\`);
    student.scores.push(score);
  }

  // Get average for one student
  getAverage(name) {
    const student = this.students.find(s => s.name === name);
    if (!student) throw new Error(\`Student "\${name}" not found\`);
    if (student.scores.length === 0) return null;
    const sum = student.scores.reduce((acc, s) => acc + s, 0);
    return sum / student.scores.length;
  }

  // Get letter grade from average
  getLetterGrade(name) {
    const avg = this.getAverage(name);
    if (avg === null) return 'N/A';
    if (avg >= 90) return 'A';
    if (avg >= 80) return 'B';
    if (avg >= 70) return 'C';
    if (avg >= 60) return 'D';
    return 'F';
  }

  // Get class report — sorted by average descending
  getReport() {
    return this.students
      .filter(s => s.scores.length > 0)
      .map(s => ({
        name: s.name,
        average: this.getAverage(s.name),
        grade: this.getLetterGrade(s.name),
      }))
      .sort((a, b) => b.average - a.average);
  }
}

// Usage
const tracker = new GradeTracker();
tracker.addStudent('Alice');
tracker.addStudent('Bob');
tracker.addStudent('Charlie');

tracker.addScore('Alice', 95);
tracker.addScore('Alice', 88);
tracker.addScore('Bob', 72);
tracker.addScore('Bob', 65);
tracker.addScore('Charlie', 100);
tracker.addScore('Charlie', 95);

console.log(tracker.getReport());
// [
//   { name: 'Charlie', average: 97.5, grade: 'A' },
//   { name: 'Alice',   average: 91.5, grade: 'A' },
//   { name: 'Bob',     average: 68.5, grade: 'D' },
// ]`,
        },
        {
          type: 'tip',
          title: 'How to Approach a Project Like This',
          content: 'Break it into small pieces. Write addStudent() and test it before touching addScore(). Get addScore() working before writing getAverage(). Each piece should work in isolation before you connect them. This is the core skill of software engineering: decomposing a complex problem into small, testable units.',
        },
        {
          type: 'keypoints',
          title: 'What You Have Learned',
          content: '',
          items: [
            'Variables & types: primitives vs references, const/let, type coercion',
            'Operators: ===, %, ??, ?., short-circuit evaluation',
            'Control flow: if/else, switch, ternary — branching based on conditions',
            'Loops: for, while, forEach — repeating actions over collections',
            'Arrays: map, filter, reduce, find, sort — the functional toolkit',
            'Functions & closures: first-class functions, scope, the closure memory trick',
            'OOP: classes, constructors, methods, inheritance, encapsulation',
            'Error handling: try/catch/finally, custom errors, debugging techniques',
            'Memory: stack vs heap, call stack, garbage collection, binary representation',
          ],
        },
      ],
      exercises: [
        {
          id: 'fund-10-ex1',
          type: 'coding',
          title: 'Build a Shopping Cart',
          entryFn: 'cartDemo',
          description: `Write a ShoppingCart class that manages a list of items. The cartDemo driver at the bottom is already complete — the tests drive your class through it.

Requirements:
- addItem(name, price, qty) — add or update an item
- removeItem(name) — remove an item by name
- getTotal() — return the sum of price × qty for all items
- getItemCount() — return the total quantity of all items

Example usage:
const cart = new ShoppingCart();
cart.addItem('Apple', 0.5, 3);    // 3 apples at $0.50 each
cart.addItem('Bread', 2.99, 1);
cart.getTotal()     → 4.49
cart.getItemCount() → 4
cart.removeItem('Apple');
cart.getTotal()     → 2.99`,
          starterCode: `class ShoppingCart {
  constructor() {
    this.items = [];  // [{ name, price, qty }]
  }

  addItem(name, price, qty) {
    // Add item or update qty if it already exists
  }

  removeItem(name) {
    // Remove the item with this name
  }

  getTotal() {
    // Return sum of price * qty for all items
  }

  getItemCount() {
    // Return total quantity of all items
  }
}

// Test driver (already complete — do not modify):
function cartDemo(adds, removeName) {
  const cart = new ShoppingCart();
  for (const [name, price, qty] of adds) cart.addItem(name, price, qty);
  if (removeName) cart.removeItem(removeName);
  return { total: cart.getTotal(), count: cart.getItemCount() };
}`,
          solution: `class ShoppingCart {
  constructor() {
    this.items = [];
  }

  addItem(name, price, qty) {
    const existing = this.items.find(i => i.name === name);
    if (existing) {
      existing.qty += qty;
    } else {
      this.items.push({ name, price, qty });
    }
  }

  removeItem(name) {
    this.items = this.items.filter(i => i.name !== name);
  }

  getTotal() {
    return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  }

  getItemCount() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  }
}

function cartDemo(adds, removeName) {
  const cart = new ShoppingCart();
  for (const [name, price, qty] of adds) cart.addItem(name, price, qty);
  if (removeName) cart.removeItem(removeName);
  return { total: cart.getTotal(), count: cart.getItemCount() };
}`,
          testCases: [
            { input: [[['Apple', 0.5, 4], ['Bread', 2.99, 1]], null], expected: { total: 4.99, count: 5 }, label: 'Add two items' },
            { input: [[['Apple', 0.5, 2], ['Apple', 0.5, 3]], null], expected: { total: 2.5, count: 5 }, label: 'Adding same item merges qty' },
            { input: [[['Apple', 0.5, 4], ['Bread', 2.99, 1]], 'Apple'], expected: { total: 2.99, count: 1 }, label: 'Remove an item' },
          ],
          hints: [
            'Use find() in addItem to check if the item already exists.',
            'In removeItem, reassign this.items = this.items.filter(...)',
            'getTotal uses reduce: sum + item.price * item.qty',
          ],
        },
        {
          id: 'fund-10-ex2',
          type: 'coding',
          title: 'Word Frequency Counter',
          description: `Write a function wordFrequency(text) that counts how many times each word appears in a string (case-insensitive). Return an object mapping word → count.

Examples:
• wordFrequency("the cat sat on the mat") → { the: 2, cat: 1, sat: 1, on: 1, mat: 1 }
• wordFrequency("Hello hello HELLO")      → { hello: 3 }`,
          starterCode: `function wordFrequency(text) {
  // 1. Split into words, lowercase each
  // 2. Count occurrences using an object
}`,
          solution: `function wordFrequency(text) {
  const words = text.toLowerCase().split(' ');
  const freq = {};
  for (const word of words) {
    if (word) freq[word] = (freq[word] ?? 0) + 1;
  }
  return freq;
}`,
          testCases: [
            { input: ['the cat sat on the mat'], expected: { the: 2, cat: 1, sat: 1, on: 1, mat: 1 } },
            { input: ['Hello hello HELLO'], expected: { hello: 3 } },
          ],
          hints: [
            'text.toLowerCase().split(" ") gives you an array of lowercase words.',
            'Use an object as a map: freq[word] = (freq[word] ?? 0) + 1',
            '?? 0 means "if this key does not exist yet, start at 0"',
          ],
        },
      ],
      quiz: [
        {
          question: 'You have an array of 1000 student scores. You need the average of the top 10. What is the most readable approach?',
          options: [
            'Write a manual loop to find the top 10 and sum them',
            'scores.sort((a, b) => b - a).slice(0, 10).reduce((s, n) => s + n, 0) / 10',
            'Use a database query',
            'Nested for loops',
          ],
          correct: 1,
          explanation: 'Chaining sort (descending) → slice (first 10) → reduce (sum) → divide by 10 is concise, readable, and composable. This is the functional style: each step has one clear responsibility.',
        },
        {
          question: 'What concept explains why two variables pointing to the same object both change when you mutate through one of them?',
          options: [
            'Pass by value',
            'Garbage collection',
            'Pass by reference — both variables hold the same memory address',
            'Closure',
          ],
          correct: 2,
          explanation: 'Objects are passed and assigned by reference. Both variables hold the same memory address (pointer to the heap). Mutating the object through either variable changes the same underlying data, so both see the change.',
        },
        {
          question: 'Which of these is the BEST practice when a function receives unexpected input?',
          options: [
            'Return undefined silently',
            'Crash immediately with no message',
            'Throw a descriptive Error with context about what was wrong',
            'Log a message and continue with undefined',
          ],
          correct: 2,
          explanation: 'Throwing a descriptive error (throw new Error("expected number, got: " + typeof x)) makes bugs immediately visible with a clear message and stack trace. Silent returns or ignoring bad input leads to mysterious failures far from the actual source of the bug.',
        },
      ],
    },
    ...fundamentalsExtraLessons,
  ],
};
