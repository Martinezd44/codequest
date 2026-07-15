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
            { input: [2], expected: null, label: 'Skip - tested via returned fn' },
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
            { input: [], expected: null, label: 'Manually tested' },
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
            { input: [], expected: null, label: 'Manual test' },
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
          id: 'fund-5-ex1',
          type: 'coding',
          title: 'Stack Data Structure',
          description: `Implement a Stack class in JavaScript with these methods:
- push(item)    — add item to the top
- pop()         — remove and return top item (return null if empty)
- peek()        — return top item without removing (return null if empty)
- isEmpty()     — return true if no items
- size()        — return number of items

A stack is Last In, First Out (LIFO) — like a stack of plates.`,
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
}`,
          testCases: [
            {
              input: [],
              expected: true,
              label: 'Manual: push/pop/peek/isEmpty/size',
            },
          ],
          hints: [
            'Use an internal array this.items to store elements.',
            'push() adds to end; pop() removes from end — arrays support both natively.',
            'peek() returns the last item: this.items[this.items.length - 1]',
          ],
        },
        {
          id: 'fund-5-ex2',
          type: 'coding',
          title: 'Bank Account Class',
          description: `Implement a BankAccount class with:
- constructor(owner, initialBalance = 0)
- deposit(amount) — add to balance, return new balance. Reject amounts <= 0.
- withdraw(amount) — subtract from balance, return new balance. Reject if amount > balance.
- getBalance() — return current balance
- getOwner() — return owner name

The _balance should NOT be directly accessible (keep it internal).`,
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
}`,
          testCases: [
            { input: [], expected: null, label: 'Manual class test' },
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
    ...fundamentalsExtraLessons,
  ],
};
