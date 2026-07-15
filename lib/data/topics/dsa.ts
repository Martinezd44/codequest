import type { Topic } from '../../types';
import { dsaExtraLessons } from './extra-lessons';

export const dsaTopic: Topic = {
  id: 'dsa',
  title: 'Data Structures & Algorithms',
  description: 'Master the building blocks of efficient code — the #1 topic for technical interviews.',
  icon: '🧠',
  color: 'bg-purple-500/10',
  textColor: 'text-purple-400',
  borderColor: 'border-purple-500/30',
  difficulty: 'Intermediate',
  tags: ['Python', 'JavaScript', 'Interviews'],
  lessons: [
    {
      id: 'dsa-1',
      title: 'Big O Notation & Complexity Analysis',
      duration: '30 min',
      sections: [
        {
          type: 'text',
          content: 'Big O notation is the language engineers use to discuss algorithm efficiency. It describes how the runtime (time complexity) or memory usage (space complexity) of an algorithm grows as the input size n grows. It\'s not about measuring seconds on your specific machine — it\'s about the mathematical relationship between input size and resource usage.',
        },
        {
          type: 'text',
          content: 'When analyzing Big O, we drop constants and non-dominant terms. O(2n) becomes O(n). O(n² + n) becomes O(n²). We only care about what happens as n approaches infinity, and at that scale, only the fastest-growing term matters. This is why O(n²) always loses to O(n log n) for large inputs, even if the n² algorithm has a tiny constant.',
        },
        {
          type: 'code',
          language: 'python',
          title: 'Every complexity class — with examples',
          content: `# O(1) — Constant: doesn't matter how big the input is
def get_first(arr):         return arr[0]
def get_last(arr):          return arr[-1]
def dict_lookup(d, key):    return d.get(key)

# O(log n) — Logarithmic: cuts problem in half each step
def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target: return mid
        elif arr[mid] < target: left = mid + 1
        else: right = mid - 1
    return -1
# 1 billion elements → only 30 steps! (log2(10^9) ≈ 30)

# O(n) — Linear: one pass through the data
def find_max(arr):
    maximum = arr[0]
    for x in arr:       # visits each element once
        if x > maximum:
            maximum = x
    return maximum

# O(n log n) — Linearithmic: efficient sorting
# Python's sort(), JavaScript's sort() — both Timsort
arr.sort()  # O(n log n) — the theoretical best for comparison sort

# O(n²) — Quadratic: nested loops
def has_duplicates_slow(arr):
    for i in range(len(arr)):      # n iterations
        for j in range(i+1, len(arr)):  # n iterations each
            if arr[i] == arr[j]:   # n * n = n² total
                return True
    return False

def has_duplicates_fast(arr):     # O(n) with a set
    return len(arr) != len(set(arr))

# O(2^n) — Exponential: recursive brute force
def fib_slow(n):          # 2^n calls!
    if n <= 1: return n
    return fib_slow(n-1) + fib_slow(n-2)

def fib_fast(n, memo={}): # O(n) with memoization
    if n in memo: return memo[n]
    if n <= 1: return n
    memo[n] = fib_fast(n-1, memo) + fib_fast(n-2, memo)
    return memo[n]

# O(n!) — Factorial: permutations of n items
# n=20 → 2,432,902,008,176,640,000 operations. Never acceptable.`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Space complexity and trade-offs',
          content: `# Space complexity = additional memory used by the algorithm
# O(1) space — only use a fixed number of extra variables
def reverse_in_place(arr):
    left, right = 0, len(arr) - 1
    while left < right:
        arr[left], arr[right] = arr[right], arr[left]
        left += 1; right -= 1
    # used only 2 extra variables regardless of arr size

# O(n) space — create a new data structure of size n
def reverse_copy(arr):
    return arr[::-1]  # creates a new array of same size

# The classic time-space trade-off:
# You can often buy FASTER TIME by using MORE SPACE

# Example: find two numbers that sum to target
def two_sum_slow(arr, target):  # O(n²) time, O(1) space
    for i in range(len(arr)):
        for j in range(i+1, len(arr)):
            if arr[i] + arr[j] == target:
                return [i, j]

def two_sum_fast(arr, target):  # O(n) time, O(n) space
    seen = {}  # extra O(n) space buys us O(n) instead of O(n²) time
    for i, num in enumerate(arr):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i

# Rules for counting Big O:
# 1. Drop constants: O(3n) → O(n)
# 2. Drop non-dominant terms: O(n² + n) → O(n²)
# 3. Different inputs get different variables: O(n*m) not O(n²)
# 4. Nested loops usually multiply: O(n) inside O(n) = O(n²)
# 5. Sequential blocks add: O(n) then O(m) = O(n + m)`,
        },
        {
          type: 'tip',
          title: 'How to Analyze in an Interview',
          content: 'When asked "what\'s the time complexity?": (1) Identify what n represents. (2) Count how many times the most nested operation runs as a function of n. (3) Identify any loops — sequential loops add, nested loops multiply. (4) Drop constants and non-dominant terms. State both time AND space complexity — interviewers expect both.',
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) — memorize this order.',
            'Drop constants and non-dominant terms — only the dominant term matters at scale.',
            'Nested loops multiply complexities; sequential sections add them.',
            'Space complexity counts extra memory used — the call stack counts too (recursion).',
            'Hash maps trade O(n) space for O(1) lookup time — the most common optimization trick.',
            'Binary search is O(log n) — a billion-item array takes only ~30 comparisons.',
          ],
        },
      ],
      exercises: [
        {
          id: 'dsa-1-ex1',
          type: 'coding',
          title: 'Find Duplicate — O(n) using a Set',
          description: `Write a function findDuplicate(arr) that returns the FIRST number that appears more than once in the array. Return null if there are no duplicates.

Your solution MUST run in O(n) time — no nested loops allowed.
Hint: A Set lets you check membership in O(1).

Examples:
• findDuplicate([1, 3, 4, 2, 2])    → 2
• findDuplicate([3, 1, 3, 4, 2])    → 3
• findDuplicate([1, 2, 3])           → null`,
          starterCode: `function findDuplicate(arr) {
  // Use a Set to track numbers seen so far
  // O(n) time, O(n) space
}`,
          solution: `function findDuplicate(arr) {
  const seen = new Set();
  for (const num of arr) {
    if (seen.has(num)) return num;
    seen.add(num);
  }
  return null;
}`,
          testCases: [
            { input: [[1, 3, 4, 2, 2]], expected: 2 },
            { input: [[3, 1, 3, 4, 2]], expected: 3 },
            { input: [[1, 2, 3]], expected: null },
            { input: [[1, 1]], expected: 1 },
          ],
          hints: [
            'Use a Set (new Set()) which has O(1) add and O(1) has.',
            'Loop through the array. If you\'ve seen the number before, return it. Otherwise add it to the set.',
          ],
        },
        {
          id: 'dsa-1-ex2',
          type: 'coding',
          title: 'Count Frequency',
          description: `Write a function countFrequency(arr) that returns an object where each key is a unique value from arr, and each value is how many times it appears.

This is one of the most common patterns in DSA problems.

Examples:
• countFrequency([1,2,2,3,3,3])    → {1:1, 2:2, 3:3}
• countFrequency(["a","b","a"])    → {"a":2, "b":1}`,
          starterCode: `function countFrequency(arr) {
  const freq = {};
  // for each item, increment its count
  return freq;
}`,
          solution: `function countFrequency(arr) {
  const freq = {};
  for (const item of arr) {
    freq[item] = (freq[item] || 0) + 1;
  }
  return freq;
}`,
          testCases: [
            { input: [[1, 2, 2, 3, 3, 3]], expected: { 1: 1, 2: 2, 3: 3 } },
            { input: [['a', 'b', 'a']], expected: { a: 2, b: 1 } },
            { input: [[5]], expected: { 5: 1 } },
          ],
          hints: [
            'freq[item] = (freq[item] || 0) + 1 — either increment existing count or start at 1.',
            'This runs in O(n) time and O(k) space where k = number of unique values.',
          ],
        },
        {
          id: 'dsa-1-ex3',
          type: 'coding',
          title: 'Two Sum — O(n)',
          description: `Write a function twoSum(nums, target) that returns the indices [i, j] of the two numbers that add up to target. There is exactly one solution.

Brute force is O(n²) — two nested loops. You must solve it in O(n) using a hash map.

Examples:
• twoSum([2, 7, 11, 15], 9)  → [0, 1]  (2 + 7 = 9)
• twoSum([3, 2, 4], 6)       → [1, 2]  (2 + 4 = 6)`,
          starterCode: `function twoSum(nums, target) {
  const map = new Map(); // value → index
  // For each number, check if (target - number) is in the map
  // If yes: found the pair!
  // If no: store this number in the map
}`,
          solution: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) return [map.get(complement), i];
    map.set(nums[i], i);
  }
  return [];
}`,
          testCases: [
            { input: [[2, 7, 11, 15], 9], expected: [0, 1] },
            { input: [[3, 2, 4], 6], expected: [1, 2] },
            { input: [[3, 3], 6], expected: [0, 1] },
          ],
          hints: [
            'For each number at index i, the complement is target - nums[i].',
            'If the complement is already in the map, you\'ve found your pair.',
            'Otherwise, store nums[i] → i in the map for future lookups.',
          ],
        },
      ],
      quiz: [
        {
          question: 'You have a loop inside a loop, each running n times. What is the time complexity?',
          options: ['O(n)', 'O(2n)', 'O(n²)', 'O(log n)'],
          correct: 2,
          explanation: 'Nested loops multiply: n iterations × n iterations = n² operations = O(n²). This is why nested loops are often a red flag for performance.',
        },
        {
          question: 'What is the time complexity of looking up a key in a hash map?',
          options: ['O(n)', 'O(log n)', 'O(1) average', 'O(n²)'],
          correct: 2,
          explanation: 'Hash maps use a hash function to compute the storage location directly — O(1) average. Worst case is O(n) due to hash collisions, but well-designed hash maps make this extremely rare.',
        },
        {
          question: 'O(n log n) is the time complexity of what common operation?',
          options: ['Linear search', 'Binary search', 'Comparison-based sorting (merge sort, timsort)', 'Hash map lookup'],
          correct: 2,
          explanation: 'O(n log n) is the theoretical lower bound for comparison-based sorting. Merge sort, quicksort (average), heapsort, and Python/JavaScript\'s built-in sort all achieve this.',
        },
      ],
    },
    {
      id: 'dsa-2',
      title: 'Arrays & Hash Maps In Depth',
      duration: '35 min',
      sections: [
        {
          type: 'text',
          content: 'Arrays and hash maps are the two most important data structures to master. Between them, they can solve the majority of coding interview problems efficiently. Understanding how they work internally — not just how to use them — is what separates candidates who get offers from those who don\'t.',
        },
        {
          type: 'text',
          content: 'Under the hood, a dynamic array (Python list, JavaScript array) is a contiguous block of memory with extra space pre-allocated. When the array fills up, it doubles in size and copies all elements — this is why append is O(1) amortized. A hash map uses a hash function to compute an array index from a key, enabling O(1) average access.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Array methods mastery — the ones that matter',
          content: `const nums = [3, 1, 4, 1, 5, 9, 2, 6];

// Searching
nums.includes(5);              // true  — O(n)
nums.indexOf(1);               // 1     — first occurrence, O(n)
nums.findIndex(n => n > 5);    // 5     — index of 9, O(n)

// Transforming — all return new arrays
nums.map(n => n * 2);                    // [6, 2, 8, 2, 10, 18, 4, 12]
nums.filter(n => n % 2 === 0);          // [4, 2, 6]
nums.slice(2, 5);                        // [4, 1, 5]  — non-destructive

// Sorting — MUTATES the array
[...nums].sort((a, b) => a - b);        // ascending (ALWAYS pass comparator)
[...nums].sort((a, b) => b - a);        // descending

// COMMON MISTAKE: sort() without comparator uses STRING comparison!
[100, 20, 3].sort();           // [100, 20, 3] — WRONG (compares "100" vs "20")
[100, 20, 3].sort((a,b)=>a-b); // [3, 20, 100] — correct

// Reducing
nums.reduce((sum, n) => sum + n, 0);    // sum: 31
nums.reduce((max, n) => n > max ? n : max, -Infinity); // max: 9

// Removing and inserting — splice MUTATES
const arr = [1, 2, 3, 4, 5];
arr.splice(2, 1);          // remove 1 element at index 2: [1, 2, 4, 5]
arr.splice(1, 0, 99);      // insert 99 at index 1: [1, 99, 2, 4, 5]

// Flattening
[[1,2],[3,4],[5]].flat();   // [1, 2, 3, 4, 5]
[[1,[2,3]],4].flat(Infinity); // [1, 2, 3, 4] — deeply flatten

// Set — deduplicate an array O(n)
const unique = [...new Set([1,2,2,3,3,3])]; // [1, 2, 3]`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Hash Map patterns that appear in 80% of problems',
          content: `// PATTERN 1: Frequency counter
function anagram(s, t) {
  if (s.length !== t.length) return false;
  const freq = {};
  for (const c of s) freq[c] = (freq[c] || 0) + 1;
  for (const c of t) {
    if (!freq[c]) return false;
    freq[c]--;
  }
  return true;
}

// PATTERN 2: Seen-before lookup (O(n) instead of O(n²))
function hasPairWithSum(arr, target) {
  const seen = new Set();
  for (const n of arr) {
    if (seen.has(target - n)) return true;
    seen.add(n);
  }
  return false;
}

// PATTERN 3: Group by key
function groupByLength(words) {
  const groups = {};
  for (const word of words) {
    const key = word.length;
    groups[key] = groups[key] || [];
    groups[key].push(word);
  }
  return groups;
}
groupByLength(["cat", "dog", "elephant", "ant", "bee"]);
// { 3: ["cat","dog","ant","bee"], 8: ["elephant"] }

// PATTERN 4: Cache / memoization
const cache = new Map();
function expensiveOp(n) {
  if (cache.has(n)) return cache.get(n);
  const result = /* ... complex computation */ n * n;
  cache.set(n, result);
  return result;
}

// PATTERN 5: First missing / complement
function twoSum(nums, target) {
  const map = new Map(); // value → index
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) return [map.get(complement), i];
    map.set(nums[i], i);
  }
}

// Map vs Object — when to use which:
// Map: keys can be ANY type, has .size, preserves insertion order
// Object: fine for string keys, slightly more convenient syntax
const map = new Map();
map.set({id: 1}, "user"); // object as key — works with Map, not Object`,
        },
        {
          type: 'warning',
          title: 'JavaScript Array.sort() Sorts Strings by Default',
          content: '[10, 9, 2, 100, 21].sort() gives [10, 100, 2, 21, 9] — alphabetical order! Always pass a comparator: .sort((a, b) => a - b) for ascending numbers. This is one of the most common JavaScript bugs in interviews.',
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'Dynamic arrays grow by doubling capacity — append is O(1) amortized but insert-at-front is O(n).',
            'Hash maps give O(1) average for get, set, delete, has — use them to optimize O(n²) to O(n).',
            'Always pass a comparator to Array.sort() for numbers.',
            'The frequency counter pattern solves most "does X have all of Y\'s elements" problems.',
            'Use a Set when you only need to track membership (not values) — O(1) lookup.',
            'Map vs Object: Map when keys are non-strings or you need insertion-order preservation.',
          ],
        },
      ],
      exercises: [
        {
          id: 'dsa-2-ex1',
          type: 'coding',
          title: 'Valid Anagram',
          description: `Write a function isAnagram(s, t) that returns true if t is an anagram of s (contains the same characters in any order).

Examples:
• isAnagram("anagram", "nagaram") → true
• isAnagram("rat", "car")        → false
• isAnagram("listen", "silent")  → true`,
          starterCode: `function isAnagram(s, t) {
  // Two strings are anagrams if they have the same character frequencies
  // O(n) approach: count chars in s, subtract for t
}`,
          solution: `function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const freq = {};
  for (const c of s) freq[c] = (freq[c] || 0) + 1;
  for (const c of t) {
    if (!freq[c]) return false;
    freq[c]--;
  }
  return true;
}`,
          testCases: [
            { input: ['anagram', 'nagaram'], expected: true },
            { input: ['rat', 'car'], expected: false },
            { input: ['listen', 'silent'], expected: true },
            { input: ['ab', 'a'], expected: false },
          ],
          hints: [
            'If lengths differ, immediately return false.',
            'Count character frequencies of s using a hash map.',
            'For each character in t, decrement its count. If the count hits 0 or the key doesn\'t exist, return false.',
          ],
        },
        {
          id: 'dsa-2-ex2',
          type: 'coding',
          title: 'Group Words by Anagram',
          description: `Write a function groupAnagrams(words) that groups anagrams together.

The key insight: sorted characters are the same for all anagrams.
"eat", "tea", "ate" all sort to "aet".

groupAnagrams(["eat","tea","tan","ate","nat","bat"])
→ [["eat","tea","ate"], ["tan","nat"], ["bat"]]
(order of groups and words within groups doesn't matter)`,
          starterCode: `function groupAnagrams(words) {
  const map = new Map();
  // For each word, sort its characters to get a key
  // Group words with the same key together
  return [...map.values()];
}`,
          solution: `function groupAnagrams(words) {
  const map = new Map();
  for (const word of words) {
    const key = word.split('').sort().join('');
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(word);
  }
  return [...map.values()];
}`,
          testCases: [
            {
              input: [['eat', 'tea', 'tan', 'ate', 'nat', 'bat']],
              expected: [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']],
            },
          ],
          hints: [
            'Sort each word\'s characters: "eat".split("").sort().join("") → "aet"',
            'Use a Map with the sorted word as the key.',
            'Each key maps to an array of all words that share that sorted form.',
          ],
        },
        {
          id: 'dsa-2-ex3',
          type: 'coding',
          title: 'Longest Consecutive Sequence',
          description: `Given an unsorted array, find the length of the longest consecutive sequence of integers.

Must run in O(n) — do NOT sort the array.

Examples:
• [100, 4, 200, 1, 3, 2]   → 4  (sequence: 1,2,3,4)
• [0, 3, 7, 2, 5, 8, 4, 6] → 9  (sequence: 0-8)`,
          starterCode: `function longestConsecutive(nums) {
  const numSet = new Set(nums);
  // For each number that is a SEQUENCE START (num-1 not in set),
  // count how long the sequence extends
}`,
          solution: `function longestConsecutive(nums) {
  const numSet = new Set(nums);
  let longest = 0;
  for (const num of numSet) {
    if (!numSet.has(num - 1)) {
      let current = num, length = 1;
      while (numSet.has(current + 1)) { current++; length++; }
      longest = Math.max(longest, length);
    }
  }
  return longest;
}`,
          testCases: [
            { input: [[100, 4, 200, 1, 3, 2]], expected: 4 },
            { input: [[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]], expected: 9 },
            { input: [[1]], expected: 1 },
          ],
          hints: [
            'Put all numbers in a Set for O(1) lookup.',
            'Only start counting from sequence starts — numbers where (num - 1) is NOT in the set.',
            'From each start, count upward while the next number is in the set.',
          ],
        },
      ],
      quiz: [
        {
          question: 'What is the time complexity of inserting at the BEGINNING of an array?',
          options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
          correct: 2,
          explanation: 'Inserting at the start requires shifting every other element one position right — O(n). Appending to the end is O(1) amortized.',
        },
        {
          question: 'Which of these is NOT a common hash map pattern?',
          options: ['Frequency counter', 'Seen-before lookup', 'Binary splitting', 'Grouping by key'],
          correct: 2,
          explanation: 'Binary splitting is not a hash map pattern — it\'s related to binary search. The common hash map patterns are: frequency counter, seen-before lookup (complement check), grouping, and caching/memoization.',
        },
      ],
    },
    {
      id: 'dsa-3',
      title: 'Recursion & Dynamic Programming',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'Recursion is a function calling itself with a simpler version of the problem, until it reaches a base case it can solve directly. It\'s the natural way to think about problems with self-similar structure: trees, graphs, divide-and-conquer, and combinatorics. Every recursive solution can be rewritten iteratively (using an explicit stack), but recursion is often more elegant.',
        },
        {
          type: 'text',
          content: 'Dynamic Programming (DP) is an optimization of recursion. Many recursive problems recalculate the same subproblems over and over — DP stores those results (memoization or tabulation) to avoid redundant computation. DP is the hardest topic in coding interviews, but it\'s based on a simple insight: if you\'ve already solved a subproblem, don\'t solve it again.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Recursion — call stack, tree recursion, memoization',
          content: `// Every recursive function needs:
// 1. Base case — when to stop
// 2. Recursive case — make the problem smaller

// Factorial: n! = n * (n-1)!
function factorial(n) {
  if (n <= 1) return 1;           // base case
  return n * factorial(n - 1);   // recursive case
}
// Call stack for factorial(4):
// factorial(4) → 4 * factorial(3)
//   factorial(3) → 3 * factorial(2)
//     factorial(2) → 2 * factorial(1)
//       factorial(1) → 1   [base case]
//     factorial(2) = 2 * 1 = 2
//   factorial(3) = 3 * 2 = 6
// factorial(4) = 4 * 6 = 24

// Tree recursion — branches into 2+ recursive calls (expensive!)
function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);  // O(2^n) — terrible!
}
// fib(40) makes ~2 billion calls

// Memoization — cache results, turning O(2^n) into O(n)
function fibMemo(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;
  memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  return memo[n];
}
// fibMemo(40) — just 40 unique calculations

// Bottom-up DP (tabulation) — iterative, no call stack
function fibDP(n) {
  if (n <= 1) return n;
  let prev = 0, curr = 1;
  for (let i = 2; i <= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }
  return curr;
}
// O(n) time, O(1) space — the best solution`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Classic DP patterns',
          content: `// PATTERN: Climbing stairs (1 or 2 steps at a time)
// Ways to reach step n = ways(n-1) + ways(n-2)
function climbStairs(n) {
  if (n <= 2) return n;
  let a = 1, b = 2;
  for (let i = 3; i <= n; i++) [a, b] = [b, a + b];
  return b;
}

// PATTERN: 0/1 Knapsack — take or skip each item
// Maximum value you can carry with limited weight capacity
function knapsack(weights, values, capacity) {
  const n = weights.length;
  const dp = Array.from({length: n + 1}, () => new Array(capacity + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= capacity; w++) {
      // Skip item i
      dp[i][w] = dp[i-1][w];
      // Take item i (if it fits)
      if (weights[i-1] <= w) {
        dp[i][w] = Math.max(dp[i][w], dp[i-1][w - weights[i-1]] + values[i-1]);
      }
    }
  }
  return dp[n][capacity];
}

// PATTERN: Longest Common Subsequence
function lcs(s1, s2) {
  const m = s1.length, n = s2.length;
  const dp = Array.from({length: m + 1}, () => new Array(n + 1).fill(0));

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i-1] === s2[j-1]) dp[i][j] = dp[i-1][j-1] + 1;
      else dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
    }
  }
  return dp[m][n];
}
// lcs("ABCBDAB", "BDCAB") → 4 (BCAB)

// PATTERN: Coin change (min coins to make amount)
function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (const coin of coins) {
    for (let i = coin; i <= amount; i++) {
      dp[i] = Math.min(dp[i], dp[i - coin] + 1);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
        },
        {
          type: 'tip',
          title: 'How to Approach Any DP Problem',
          content: '1. Define what dp[i] MEANS in words ("the minimum cost to reach step i"). 2. Write the recurrence relation — how dp[i] relates to smaller subproblems. 3. Identify base cases. 4. Decide: top-down (memoization) or bottom-up (tabulation). 5. Optimize space if the recurrence only looks back a fixed number of steps. Most DP problems are variations of: linear DP, grid DP, knapsack, or subsequence DP.',
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'Recursion = base case + recursive case (simpler version of the problem).',
            'Every recursive call uses stack space — deep recursion can cause stack overflow.',
            'DP = recursion + caching: don\'t solve the same subproblem twice.',
            'Top-down DP = memoization (add a cache to your recursive solution).',
            'Bottom-up DP = tabulation (build solution iteratively from smallest to largest).',
            'Coin Change, Climbing Stairs, Fibonacci, LCS are the four canonical DP problems.',
          ],
        },
      ],
      exercises: [
        {
          id: 'dsa-3-ex1',
          type: 'coding',
          title: 'Power Function (Recursive)',
          description: `Write a function power(base, exp) that computes base^exp recursively.

Requirements:
- exp is a non-negative integer
- Use recursion (not Math.pow or **)
- Bonus: make it O(log n) using the rule that base^n = (base^(n/2))^2

Examples:
• power(2, 10) → 1024
• power(3, 4)  → 81
• power(5, 0)  → 1`,
          starterCode: `function power(base, exp) {
  // Base case: anything to the power of 0 is 1
  // Recursive case: base * power(base, exp - 1)
}`,
          solution: `function power(base, exp) {
  if (exp === 0) return 1;
  if (exp % 2 === 0) {
    const half = power(base, exp / 2);
    return half * half;  // O(log n) optimization
  }
  return base * power(base, exp - 1);
}`,
          testCases: [
            { input: [2, 10], expected: 1024 },
            { input: [3, 4], expected: 81 },
            { input: [5, 0], expected: 1 },
            { input: [2, 0], expected: 1 },
            { input: [7, 1], expected: 7 },
          ],
          hints: [
            'Base case: exp === 0 returns 1.',
            'Recursive case: return base * power(base, exp - 1).',
            'Optimization: if exp is even, power(base, exp) = power(base, exp/2)^2.',
          ],
        },
        {
          id: 'dsa-3-ex2',
          type: 'coding',
          title: 'Fibonacci with Memoization',
          description: `Write a function fib(n) that returns the nth Fibonacci number.
F(0)=0, F(1)=1, F(2)=1, F(3)=2, F(4)=3, F(5)=5...

The naive recursive solution is O(2^n) — too slow for large n.
Use memoization to make it O(n).

Examples:
• fib(0) → 0
• fib(7) → 13
• fib(10) → 55`,
          starterCode: `function fib(n) {
  const memo = {};

  function helper(n) {
    // Check memo, handle base cases, recurse and store
  }

  return helper(n);
}`,
          solution: `function fib(n) {
  const memo = {};
  function helper(n) {
    if (n in memo) return memo[n];
    if (n <= 1) return n;
    memo[n] = helper(n - 1) + helper(n - 2);
    return memo[n];
  }
  return helper(n);
}`,
          testCases: [
            { input: [0], expected: 0 },
            { input: [1], expected: 1 },
            { input: [7], expected: 13 },
            { input: [10], expected: 55 },
            { input: [20], expected: 6765 },
          ],
          hints: [
            'Check memo[n] first — if it exists, return it immediately.',
            'Base cases: n <= 1 returns n.',
            'Compute memo[n] = helper(n-1) + helper(n-2), store it, then return it.',
          ],
        },
        {
          id: 'dsa-3-ex3',
          type: 'coding',
          title: 'Coin Change (DP)',
          description: `Write a function coinChange(coins, amount) that returns the minimum number of coins needed to make the amount. Return -1 if it's impossible.

You have unlimited supply of each coin denomination.

Examples:
• coinChange([1, 5, 10, 25], 36) → 3  (25 + 10 + 1)
• coinChange([2], 3)              → -1 (impossible)
• coinChange([1, 2, 5], 11)      → 3  (5 + 5 + 1)`,
          starterCode: `function coinChange(coins, amount) {
  // dp[i] = min coins to make amount i
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;  // 0 coins to make amount 0

  // For each coin, update dp[i] for all reachable amounts
}`,
          solution: `function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (const coin of coins) {
    for (let i = coin; i <= amount; i++) {
      dp[i] = Math.min(dp[i], dp[i - coin] + 1);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
          testCases: [
            { input: [[1, 5, 10, 25], 36], expected: 3 },
            { input: [[2], 3], expected: -1 },
            { input: [[1, 2, 5], 11], expected: 3 },
            { input: [[1], 0], expected: 0 },
          ],
          hints: [
            'dp[0] = 0 (zero coins to make zero amount).',
            'For each coin and each amount >= coin: dp[i] = min(dp[i], dp[i - coin] + 1).',
            'If dp[amount] is still Infinity, return -1.',
          ],
        },
      ],
      quiz: [
        {
          question: 'What are the two requirements for a valid recursive function?',
          options: [
            'A loop and a return statement',
            'A base case (when to stop) and a recursive case (simpler call to itself)',
            'Memoization and tabulation',
            'A stack and a queue',
          ],
          correct: 1,
          explanation: 'Every recursive function must have: 1) A base case that stops the recursion, 2) A recursive case that calls itself with a simpler/smaller version of the problem.',
        },
        {
          question: 'What is memoization?',
          options: [
            'Memorizing code by heart',
            'Converting recursion to iteration',
            'Caching the results of function calls so you don\'t recompute them',
            'A type of sorting algorithm',
          ],
          correct: 2,
          explanation: 'Memoization stores the results of expensive function calls in a cache. When the same inputs occur again, the cached result is returned immediately instead of recomputing.',
        },
      ],
    },
    ...dsaExtraLessons,
  ],
};
