import type { Topic } from '../../types';

export const dsaTopic: Topic = {
  id: 'dsa',
  title: 'Data Structures & Algorithms',
  description: 'Master the building blocks of efficient code — the #1 topic for technical interviews.',
  icon: '🧠',
  color: 'bg-purple-500/10',
  textColor: 'text-purple-400',
  borderColor: 'border-purple-500/30',
  difficulty: 'Intermediate',
  tags: ['JavaScript', 'Python', 'Interviews'],
  lessons: [
    {
      id: 'dsa-1',
      title: 'Big O & Complexity Analysis',
      duration: '30 min',
      sections: [
        {
          type: 'text',
          content: 'Big O notation is the language engineers use to describe algorithm efficiency. It tells you how the runtime or memory usage grows as the input size n grows — not in seconds, but as a mathematical relationship. This is how you compare algorithms objectively and talk about performance in interviews.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Every complexity class with examples',
          content: `// O(1) — Constant: same speed regardless of input size
function getFirst(arr) { return arr[0]; }
const map = new Map(); map.get('key'); // O(1) hash lookup

// O(log n) — Logarithmic: halves the problem each step
function binarySearch(arr, target) {
  let [left, right] = [0, arr.length - 1];
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    arr[mid] < target ? (left = mid + 1) : (right = mid - 1);
  }
  return -1;
} // 1 billion elements → only ~30 steps

// O(n) — Linear: one pass through data
function findMax(arr) { return Math.max(...arr); }

// O(n log n) — Linearithmic: efficient sorting
arr.sort((a, b) => a - b); // JavaScript's built-in sort

// O(n²) — Quadratic: nested loops
function hasDuplicatesSlow(arr) {
  for (let i = 0; i < arr.length; i++)
    for (let j = i + 1; j < arr.length; j++)
      if (arr[i] === arr[j]) return true;
  return false;
}
// Fix: O(n) with a Set
function hasDuplicatesFast(arr) { return arr.length !== new Set(arr).size; }

// O(2^n) — Exponential: recursive brute force
function fibSlow(n) { return n <= 1 ? n : fibSlow(n-1) + fibSlow(n-2); }`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Space complexity and trade-offs',
          content: `// Space complexity = extra memory your algorithm uses (beyond input)

// O(1) space — constant extra memory
function sumArray(arr) {
  let total = 0;          // one variable = O(1)
  for (const n of arr) total += n;
  return total;
}

// O(n) space — creates a structure proportional to input
function unique(arr) {
  return [...new Set(arr)]; // Set holds up to n items
}

// Classic time vs space trade-off
// hasDuplicatesSlow: O(n²) time, O(1) space
// hasDuplicatesFast: O(n) time,  O(n) space  ← usually worth it

// Dropping constants and non-dominant terms
// O(2n)       → O(n)    (constants don't matter at scale)
// O(n² + n)   → O(n²)   (n becomes irrelevant next to n²)
// O(500)      → O(1)    (any fixed number is constant)`,
        },
        {
          type: 'tip',
          title: 'Interview Rule of Thumb',
          content: 'When asked about complexity: count your loops (one loop = O(n), nested = O(n²)), check if you halve the search space each step (O(log n)), and note any extra data structures you create (O(n) space). Always state both time AND space complexity.',
        },
        {
          type: 'keypoints',
          title: 'Big O Essentials',
          content: '',
          items: [
            'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2^n) — memorize this order',
            'Drop constants: O(3n) = O(n). Drop lower terms: O(n² + n) = O(n²)',
            'One loop = O(n). Nested loops = O(n²). Halving = O(log n)',
            'Space complexity counts extra memory — the input itself does not count',
            'Hash maps and Sets give O(1) average lookup — use them to optimize O(n²) to O(n)',
          ],
        },
      ],
      exercises: [
        {
          id: 'dsa-1-ex1',
          type: 'coding',
          title: 'Find Duplicate — O(n)',
          description: `Write a function containsDuplicate(nums) that returns true if any value appears at least twice, false if all elements are distinct.

O(n) time and O(n) space using a Set.

Examples:
• containsDuplicate([1,2,3,1]) → true
• containsDuplicate([1,2,3,4]) → false`,
          starterCode: `function containsDuplicate(nums) {
  // Use a Set for O(1) lookups
}`,
          solution: `function containsDuplicate(nums) {
  const seen = new Set();
  for (const n of nums) {
    if (seen.has(n)) return true;
    seen.add(n);
  }
  return false;
}`,
          testCases: [
            { input: [[1,2,3,1]], expected: true },
            { input: [[1,2,3,4]], expected: false },
            { input: [[1,1,1,3,3,4,3,2,4,2]], expected: true },
          ],
          hints: [
            'Use a Set to track numbers you have seen.',
            'Before adding a number, check if it is already in the Set.',
          ],
        },
        {
          id: 'dsa-1-ex2',
          type: 'coding',
          title: 'Count Steps',
          description: `Write a function countSteps(n) that returns the number of basic operations in a function that has one outer loop from 0 to n and one inner loop from 0 to n. Return n * n (the total iterations).

This is just to solidify O(n²) intuition.

Examples:
• countSteps(3) → 9
• countSteps(5) → 25`,
          starterCode: `function countSteps(n) {
  // Return n squared
}`,
          solution: `function countSteps(n) {
  return n * n;
}`,
          testCases: [
            { input: [3], expected: 9 },
            { input: [5], expected: 25 },
            { input: [10], expected: 100 },
          ],
          hints: ['Two nested loops each running n times = n * n total steps.'],
        },
      ],
      quiz: [
        {
          question: 'What is the Big O of binary search?',
          options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
          correct: 1,
          explanation: 'Binary search halves the search space each step. Starting with n elements, after k steps you have n/2^k elements. When n/2^k = 1, k = log2(n). So it runs in O(log n).',
        },
        {
          question: 'You have O(n²) code with nested loops. You add a Set to avoid the inner loop. What is the new complexity?',
          options: ['O(n²)', 'O(n log n)', 'O(n)', 'O(1)'],
          correct: 2,
          explanation: 'Replacing the inner loop with a Set lookup (O(1)) means you now have one outer loop doing O(1) work each iteration = O(n) total.',
        },
        {
          question: 'Which is fastest for large n?',
          options: ['O(n²)', 'O(2^n)', 'O(n log n)', 'O(n³)'],
          correct: 2,
          explanation: 'O(n log n) grows slowest of the four. The order from fastest to slowest: O(n log n) < O(n²) < O(n³) < O(2^n).',
        },
      ],
    },
    {
      id: 'dsa-2',
      title: 'Arrays & Strings',
      duration: '35 min',
      sections: [
        {
          type: 'text',
          content: 'Arrays and strings are the most common interview data structures. Nearly every problem either uses them directly or reduces to an array/string sub-problem. The key techniques are the two-pointer pattern and the sliding window — learn these and you can solve dozens of interview problems.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Two-Pointer Pattern',
          content: `// Two pointers: one at each end, move toward each other
// Classic use: check if array is a palindrome, find pairs summing to target

function isPalindrome(s) {
  let left = 0, right = s.length - 1;
  while (left < right) {
    if (s[left] !== s[right]) return false;
    left++;
    right--;
  }
  return true;
}
console.log(isPalindrome('racecar')); // true
console.log(isPalindrome('hello'));   // false

// Two Sum II — sorted array, find pair summing to target
function twoSumSorted(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left < right) {
    const sum = nums[left] + nums[right];
    if (sum === target) return [left, right];
    sum < target ? left++ : right--;
  }
  return [];
}
// O(n) time, O(1) space — better than O(n²) brute force`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Sliding Window Pattern',
          content: `// Sliding window: maintain a "window" of elements as you scan
// Use when asked about contiguous subarrays/substrings

// Max sum subarray of size k
function maxSumSubarray(nums, k) {
  let windowSum = 0;
  for (let i = 0; i < k; i++) windowSum += nums[i]; // build first window
  let maxSum = windowSum;
  for (let i = k; i < nums.length; i++) {
    windowSum += nums[i] - nums[i - k]; // slide: add new, remove old
    maxSum = Math.max(maxSum, windowSum);
  }
  return maxSum;
}
console.log(maxSumSubarray([2, 1, 5, 1, 3, 2], 3)); // 9 (5+1+3)

// Longest substring without repeating characters (variable window)
function lengthOfLongestSubstring(s) {
  const seen = new Map();
  let maxLen = 0, left = 0;
  for (let right = 0; right < s.length; right++) {
    if (seen.has(s[right]) && seen.get(s[right]) >= left) {
      left = seen.get(s[right]) + 1; // shrink window
    }
    seen.set(s[right], right);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}
console.log(lengthOfLongestSubstring('abcabcbb')); // 3 ("abc")`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'String Manipulation Techniques',
          content: `// Strings in JS are immutable — build with array then join
function reverseWords(s) {
  return s.split(' ').reverse().join(' ');
}

// Character frequency with an object
function charFrequency(s) {
  const freq = {};
  for (const c of s) freq[c] = (freq[c] ?? 0) + 1;
  return freq;
}

// Check anagram: same chars, same counts
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const freq = {};
  for (const c of s) freq[c] = (freq[c] ?? 0) + 1;
  for (const c of t) {
    if (!freq[c]) return false;
    freq[c]--;
  }
  return true;
}
console.log(isAnagram('anagram', 'nagaram')); // true`,
        },
        {
          type: 'tip',
          title: 'When to Use Each Pattern',
          content: 'Two pointers: sorted array, palindrome check, finding pairs. Sliding window: "longest/shortest subarray/substring with condition X". Prefix sum: "sum of elements between indices i and j". Recognize the pattern first — the code follows naturally.',
        },
        {
          type: 'keypoints',
          title: 'Arrays & Strings Essentials',
          content: '',
          items: [
            'Two pointers: left and right, converge inward — O(n) instead of O(n²) for pair problems',
            'Sliding window: add right element, remove left element — maintain window invariant',
            'Strings are immutable in JS — collect chars in array, then .join("") at the end',
            'Character frequency maps solve most anagram/permutation problems',
            'Prefix sums precompute cumulative totals for O(1) range sum queries',
          ],
        },
      ],
      exercises: [
        {
          id: 'dsa-2-ex1',
          type: 'coding',
          title: 'Reverse a String',
          description: `Write a function reverseString(s) that reverses a string without using .reverse().

Use two pointers — convert to array, swap from both ends, rejoin.

Examples:
• reverseString("hello") → "olleh"
• reverseString("abcde") → "edcba"`,
          starterCode: `function reverseString(s) {
  const arr = s.split('');
  // Use two pointers to swap in-place
  return arr.join('');
}`,
          solution: `function reverseString(s) {
  const arr = s.split('');
  let left = 0, right = arr.length - 1;
  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]];
    left++;
    right--;
  }
  return arr.join('');
}`,
          testCases: [
            { input: ['hello'], expected: 'olleh' },
            { input: ['abcde'], expected: 'edcba' },
            { input: ['a'], expected: 'a' },
            { input: ['ab'], expected: 'ba' },
          ],
          hints: [
            'Split into array, swap arr[left] and arr[right], move pointers inward.',
            'Destructuring swap: [a, b] = [b, a]',
          ],
        },
        {
          id: 'dsa-2-ex2',
          type: 'coding',
          title: 'Max Sum Subarray of Size K',
          description: `Write a function maxSumSubarray(nums, k) that returns the maximum sum of any contiguous subarray of size k.

Use the sliding window pattern — O(n) time.

Examples:
• maxSumSubarray([2,1,5,1,3,2], 3) → 9  (5+1+3)
• maxSumSubarray([1,9,2,1], 2)     → 11 (9+2)`,
          starterCode: `function maxSumSubarray(nums, k) {
  // 1. Build first window of size k
  // 2. Slide: add nums[i], remove nums[i-k]
}`,
          solution: `function maxSumSubarray(nums, k) {
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  let max = sum;
  for (let i = k; i < nums.length; i++) {
    sum += nums[i] - nums[i - k];
    max = Math.max(max, sum);
  }
  return max;
}`,
          testCases: [
            { input: [[2,1,5,1,3,2], 3], expected: 9 },
            { input: [[1,9,2,1], 2], expected: 11 },
            { input: [[1,2,3,4,5], 2], expected: 9 },
          ],
          hints: [
            'Build the first window by summing nums[0] through nums[k-1].',
            'For each new position i, add nums[i] and subtract nums[i-k].',
          ],
        },
      ],
      quiz: [
        {
          question: 'When is the two-pointer technique most useful?',
          options: [
            'When you need to find a single element',
            'When the array is sorted and you need to find pairs or check symmetry',
            'When you need to sort the array',
            'When the array has duplicates',
          ],
          correct: 1,
          explanation: 'Two pointers work best on sorted arrays for finding pairs (two sum), or on any array for palindrome checks. The sorted property lets you decide which pointer to move based on whether the current sum/value is too high or too low.',
        },
        {
          question: 'What is the time complexity of the sliding window approach for max sum subarray of size k?',
          options: ['O(k)', 'O(n²)', 'O(n)', 'O(n log n)'],
          correct: 2,
          explanation: 'The sliding window builds the first window in O(k) then slides through the remaining n-k elements in O(n-k). Total is O(n). The brute force of checking every window is O(n*k).',
        },
        {
          question: 'Why are strings immutable in JavaScript?',
          options: [
            'JavaScript has a bug',
            'Strings are primitives — you cannot change individual characters in place',
            'Strings use linked lists internally',
            'You need to use a special API to modify them',
          ],
          correct: 1,
          explanation: 'Strings are primitive values in JavaScript, like numbers. s[0] = "x" silently does nothing. To "modify" a string, you build a new one — typically split into an array, mutate the array, then join back.',
        },
      ],
    },
    {
      id: 'dsa-3',
      title: 'Hash Maps & Sets',
      duration: '30 min',
      sections: [
        {
          type: 'text',
          content: 'Hash maps (called Map or plain objects in JavaScript) are the single most powerful tool for reducing time complexity. Whenever you find yourself writing a nested loop to search or compare, ask: "Could a hash map eliminate the inner loop?" The answer is almost always yes. O(1) average lookup makes them the go-to structure for optimization.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Map and Set — the right tools',
          content: `// Use Map when you need key→value with any key type
const freq = new Map();
const words = ['apple', 'banana', 'apple', 'cherry', 'banana', 'apple'];
for (const w of words) {
  freq.set(w, (freq.get(w) ?? 0) + 1);
}
console.log(freq); // Map { 'apple' => 3, 'banana' => 2, 'cherry' => 1 }

// Use Set when you only need uniqueness / membership tests
const seen = new Set([1, 2, 3, 2, 1]);
console.log(seen);          // Set { 1, 2, 3 }
console.log(seen.has(2));   // true  — O(1)
console.log(seen.size);     // 3

// Object vs Map:
// Object: string/symbol keys only, slightly faster for small data
// Map: any key type, maintains insertion order, has .size
const obj = {};
obj['key'] = 'value';  // fine for simple string keys

// When keys are objects/numbers, use Map
const nodeMap = new Map();
nodeMap.set({ id: 1 }, 'node data');`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Classic Hash Map Patterns',
          content: `// Pattern 1: Two Sum — O(n) with a map
function twoSum(nums, target) {
  const map = new Map(); // value → index
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) return [map.get(complement), i];
    map.set(nums[i], i);
  }
  return [];
}
console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]

// Pattern 2: Group by property
function groupAnagrams(strs) {
  const map = new Map();
  for (const s of strs) {
    const key = s.split('').sort().join(''); // sorted version as key
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(s);
  }
  return [...map.values()];
}
console.log(groupAnagrams(['eat','tea','tan','ate','nat','bat']));
// [['eat','tea','ate'], ['tan','nat'], ['bat']]

// Pattern 3: Frequency difference
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const count = {};
  for (const c of s) count[c] = (count[c] ?? 0) + 1;
  for (const c of t) {
    if (!count[c]) return false;
    count[c]--;
  }
  return true;
}`,
        },
        {
          type: 'warning',
          title: 'Hash Collisions & Worst Case',
          content: 'Hash map lookup is O(1) on AVERAGE, but O(n) in the worst case when many keys hash to the same bucket (a collision attack). In practice this almost never happens with JavaScript\'s built-in Map. For interviews, always say "O(1) average" when using a hash map.',
        },
        {
          type: 'keypoints',
          title: 'Hash Map & Set Essentials',
          content: '',
          items: [
            'Map/Set give O(1) average insert, lookup, and delete — use them to reduce O(n²) to O(n)',
            'Two Sum pattern: store "what we need" in the map as we iterate',
            'Group-by pattern: use a sorted/transformed key to cluster related items',
            'Set is perfect for deduplication and O(1) membership tests',
            'Use Map over plain object when keys are not strings, or you need .size or insertion order',
          ],
        },
      ],
      exercises: [
        {
          id: 'dsa-3-ex1',
          type: 'coding',
          title: 'Two Sum',
          description: `Write a function twoSum(nums, target) that returns the indices of the two numbers that add up to target. Assume exactly one solution exists.

O(n) time using a Map.

Examples:
• twoSum([2,7,11,15], 9) → [0, 1]
• twoSum([3,2,4], 6)     → [1, 2]`,
          starterCode: `function twoSum(nums, target) {
  const map = new Map(); // stores value → index
  for (let i = 0; i < nums.length; i++) {
    // Check if complement is in map
    // Otherwise store current value
  }
  return [];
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
            { input: [[2,7,11,15], 9], expected: [0, 1] },
            { input: [[3,2,4], 6], expected: [1, 2] },
            { input: [[3,3], 6], expected: [0, 1] },
          ],
          hints: [
            'For each number, the complement is target - nums[i].',
            'If the complement is already in the map, you found the pair.',
          ],
        },
        {
          id: 'dsa-3-ex2',
          type: 'coding',
          title: 'Most Frequent Element',
          description: `Write a function mostFrequent(nums) that returns the element that appears most often. If there is a tie, return any one of them.

Examples:
• mostFrequent([1,2,2,3,3,3]) → 3
• mostFrequent([5,5,4,4,5])   → 5`,
          starterCode: `function mostFrequent(nums) {
  // Build frequency map, then find the key with max value
}`,
          solution: `function mostFrequent(nums) {
  const freq = new Map();
  for (const n of nums) freq.set(n, (freq.get(n) ?? 0) + 1);
  let maxCount = 0, result = nums[0];
  for (const [val, count] of freq) {
    if (count > maxCount) { maxCount = count; result = val; }
  }
  return result;
}`,
          testCases: [
            { input: [[1,2,2,3,3,3]], expected: 3 },
            { input: [[5,5,4,4,5]], expected: 5 },
            { input: [[1]], expected: 1 },
          ],
          hints: [
            'First build a frequency map with Map.',
            'Then iterate the map entries to find the key with the highest count.',
          ],
        },
      ],
      quiz: [
        {
          question: 'What is the average time complexity of a Map.get() lookup?',
          options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'],
          correct: 2,
          explanation: 'Hash maps use a hash function to compute the index directly, giving O(1) average lookup. This is why replacing a nested loop with a map lookup reduces O(n²) to O(n).',
        },
        {
          question: 'In the Two Sum problem, why do we store nums[i] AFTER checking for the complement?',
          options: [
            'Order does not matter',
            'To avoid using the same element twice as both parts of the pair',
            'To save memory',
            'Because Map.set is slow',
          ],
          correct: 1,
          explanation: 'If we stored nums[i] first, an element could pair with itself. For example, with target=6 and nums=[3,2,4], when i=0 (value 3), if we store 3 first then immediately check for complement 3, we would incorrectly use index 0 twice.',
        },
        {
          question: 'Which is the best data structure to check in O(1) if a word has been seen before?',
          options: ['Array', 'Set', 'Sorted array', 'Stack'],
          correct: 1,
          explanation: 'Set provides O(1) average has() checks. Array.includes() is O(n). A sorted array with binary search gives O(log n). Set is the right tool for membership testing.',
        },
      ],
    },
    {
      id: 'dsa-4',
      title: 'Linked Lists',
      duration: '35 min',
      sections: [
        {
          type: 'text',
          content: 'A linked list is a sequence of nodes where each node holds a value and a pointer to the next node. Unlike arrays, elements are not stored contiguously — insertion and deletion at any point is O(1) if you have a reference to that node, but random access is O(n). Linked lists appear constantly in interviews even though you rarely use them in day-to-day JavaScript.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Building a Linked List',
          content: `class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

// Build: 1 → 2 → 3 → null
const head = new ListNode(1, new ListNode(2, new ListNode(3)));

// Traverse a linked list
function printList(head) {
  const values = [];
  let curr = head;
  while (curr) {
    values.push(curr.val);
    curr = curr.next;
  }
  console.log(values.join(' → '));
}
printList(head); // 1 → 2 → 3

// Convert array to linked list (helper)
function arrayToList(arr) {
  let dummy = new ListNode(0);
  let curr = dummy;
  for (const val of arr) {
    curr.next = new ListNode(val);
    curr = curr.next;
  }
  return dummy.next;
}

// Convert linked list to array (for testing)
function listToArray(head) {
  const result = [];
  while (head) { result.push(head.val); head = head.next; }
  return result;
}`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Core Linked List Patterns',
          content: `// Pattern 1: Reverse a linked list (iterative)
function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    const next = curr.next; // save next
    curr.next = prev;       // reverse pointer
    prev = curr;            // advance prev
    curr = next;            // advance curr
  }
  return prev; // new head
}

// Pattern 2: Fast & slow pointers — detect cycle
function hasCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true; // met → cycle exists
  }
  return false;
}

// Pattern 3: Find middle node
function findMiddle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow; // slow is at middle when fast reaches end
}

// Pattern 4: Merge two sorted lists
function mergeSorted(l1, l2) {
  const dummy = new ListNode(0);
  let curr = dummy;
  while (l1 && l2) {
    if (l1.val <= l2.val) { curr.next = l1; l1 = l1.next; }
    else { curr.next = l2; l2 = l2.next; }
    curr = curr.next;
  }
  curr.next = l1 ?? l2;
  return dummy.next;
}`,
        },
        {
          type: 'tip',
          title: 'The Dummy Node Trick',
          content: 'Create a dummy node before the head when you might need to modify the head itself (like deleting the first node or merging lists). Let curr = dummy, build the list, then return dummy.next. This eliminates all the edge-case checks for empty lists and single nodes.',
        },
        {
          type: 'keypoints',
          title: 'Linked List Essentials',
          content: '',
          items: [
            'Always save curr.next before changing curr.next — or you lose the rest of the list',
            'Fast & slow pointers: slow moves 1 step, fast moves 2 — when fast reaches end, slow is at middle',
            'Use a dummy node to simplify edge cases when the head might change',
            'Linked list deletion: prev.next = curr.next — you skip over the node to delete',
            'Doubly linked lists add a prev pointer — O(1) deletion when you have the node reference',
          ],
        },
      ],
      exercises: [
        {
          id: 'dsa-4-ex1',
          type: 'coding',
          title: 'Reverse a Linked List',
          description: `Given a linked list represented as an array (for simplicity), write a function reverseLinkedList(arr) that returns the reversed array. Simulate the linked list reversal algorithm using pointers.

Examples:
• reverseLinkedList([1,2,3,4,5]) → [5,4,3,2,1]
• reverseLinkedList([1,2])       → [2,1]`,
          starterCode: `function reverseLinkedList(arr) {
  // Simulate with prev/curr/next pointers on the array
  // Or just implement the reversal logic and return reversed array
}`,
          solution: `function reverseLinkedList(arr) {
  let left = 0, right = arr.length - 1;
  const result = [...arr];
  while (left < right) {
    [result[left], result[right]] = [result[right], result[left]];
    left++;
    right--;
  }
  return result;
}`,
          testCases: [
            { input: [[1,2,3,4,5]], expected: [5,4,3,2,1] },
            { input: [[1,2]], expected: [2,1] },
            { input: [[1]], expected: [1] },
          ],
          hints: ['Use two pointers swapping from both ends toward the center.'],
        },
        {
          id: 'dsa-4-ex2',
          type: 'coding',
          title: 'Find Middle of List',
          description: `Write a function findMiddle(arr) that returns the value at the middle index of an array. If the array has even length, return the second middle element.

Simulate the fast & slow pointer technique (slow moves 1, fast moves 2).

Examples:
• findMiddle([1,2,3,4,5]) → 3
• findMiddle([1,2,3,4])   → 3  (second middle)`,
          starterCode: `function findMiddle(arr) {
  let slow = 0, fast = 0;
  while (fast < arr.length && fast + 1 < arr.length) {
    slow++;
    fast += 2;
  }
  return arr[slow];
}`,
          solution: `function findMiddle(arr) {
  let slow = 0, fast = 0;
  while (fast < arr.length && fast + 1 < arr.length) {
    slow++;
    fast += 2;
  }
  return arr[slow];
}`,
          testCases: [
            { input: [[1,2,3,4,5]], expected: 3 },
            { input: [[1,2,3,4]], expected: 3 },
            { input: [[1]], expected: 1 },
          ],
          hints: ['When fast reaches the end, slow is at the middle. Starter code is complete — study it!'],
        },
      ],
      quiz: [
        {
          question: 'What is the time complexity of accessing the 5th element in a linked list?',
          options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
          correct: 2,
          explanation: 'Unlike arrays, linked lists have no index. To access the 5th element, you must traverse from the head: node1 → node2 → node3 → node4 → node5. That is O(n) in the worst case.',
        },
        {
          question: 'In the fast & slow pointer technique, when fast reaches the end, where is slow?',
          options: ['At the start', 'At the end', 'At the middle', 'One step behind fast'],
          correct: 2,
          explanation: 'Fast moves at 2x the speed of slow. When fast has traveled the full length n, slow has traveled n/2 — the middle. This is used to find the middle node and detect cycles.',
        },
        {
          question: 'Why is a dummy head node useful in linked list problems?',
          options: [
            'It stores extra data',
            'It eliminates special cases when the head itself might be deleted or changed',
            'It makes traversal faster',
            'It is required by the ListNode class',
          ],
          correct: 1,
          explanation: 'Without a dummy node, you need special code to handle when the first element is the answer or gets deleted. With dummy.next as your real head, operations are uniform — no special cases needed.',
        },
      ],
    },
    {
      id: 'dsa-5',
      title: 'Stacks & Queues',
      duration: '25 min',
      sections: [
        {
          type: 'text',
          content: 'A stack is LIFO (last in, first out) — like a stack of plates: you add and remove from the top. A queue is FIFO (first in, first out) — like a line at a store: you add to the back and remove from the front. Both are simple but appear in many algorithms: stacks power expression parsing and DFS; queues power BFS and scheduling.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Stack and Queue in JavaScript',
          content: `// Stack — use array with push/pop (O(1) at end)
const stack = [];
stack.push(1);   // [1]
stack.push(2);   // [1, 2]
stack.push(3);   // [1, 2, 3]
stack.pop();     // 3 — removed from top
console.log(stack); // [1, 2]
console.log(stack[stack.length - 1]); // peek top = 2

// Queue — use array with push/shift OR a proper deque
const queue = [];
queue.push('a');   // enqueue
queue.push('b');
queue.push('c');
queue.shift();     // 'a' — dequeue from front (O(n) — ok for interviews)
console.log(queue); // ['b', 'c']

// For performance-critical queues, use a pointer instead of shift()
class Queue {
  constructor() { this.data = []; this.head = 0; }
  enqueue(val) { this.data.push(val); }
  dequeue() { return this.data[this.head++]; }
  peek() { return this.data[this.head]; }
  size() { return this.data.length - this.head; }
}`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Classic Stack Problems',
          content: `// Valid parentheses — stack is perfect for matching pairs
function isValid(s) {
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };
  for (const c of s) {
    if ('([{'.includes(c)) {
      stack.push(c);
    } else {
      if (stack.pop() !== pairs[c]) return false;
    }
  }
  return stack.length === 0;
}
console.log(isValid('()[]{}')); // true
console.log(isValid('([)]'));   // false

// Monotonic stack — next greater element
function nextGreaterElement(nums) {
  const result = new Array(nums.length).fill(-1);
  const stack = []; // stores indices
  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[i] > nums[stack[stack.length - 1]]) {
      result[stack.pop()] = nums[i];
    }
    stack.push(i);
  }
  return result;
}
console.log(nextGreaterElement([2, 1, 2, 4, 3]));
// [4, 2, 4, -1, -1]`,
        },
        {
          type: 'keypoints',
          title: 'Stack & Queue Essentials',
          content: '',
          items: [
            'Stack: LIFO — push to top, pop from top. Use array.push() and array.pop()',
            'Queue: FIFO — enqueue to back, dequeue from front. Use push() and shift()',
            'Stack pattern: matching brackets, undo history, DFS traversal, expression parsing',
            'Queue pattern: BFS level-order traversal, scheduling, print queue',
            'Monotonic stack: maintain increasing or decreasing order to find next greater/smaller element in O(n)',
          ],
        },
      ],
      exercises: [
        {
          id: 'dsa-5-ex1',
          type: 'coding',
          title: 'Valid Parentheses',
          description: `Write a function isValid(s) that checks if a string of brackets is valid. Every opening bracket must be closed by the same type in the correct order.

Examples:
• isValid("()[]{}") → true
• isValid("([)]")   → false
• isValid("{[]}")   → true`,
          starterCode: `function isValid(s) {
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };
  for (const c of s) {
    // If opening bracket, push it
    // If closing bracket, check if it matches top of stack
  }
  return stack.length === 0;
}`,
          solution: `function isValid(s) {
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };
  for (const c of s) {
    if ('([{'.includes(c)) {
      stack.push(c);
    } else {
      if (stack.pop() !== pairs[c]) return false;
    }
  }
  return stack.length === 0;
}`,
          testCases: [
            { input: ['()[]{}'], expected: true },
            { input: ['([)]'], expected: false },
            { input: ['{[]}'], expected: true },
            { input: ['('], expected: false },
          ],
          hints: [
            'Push opening brackets onto the stack.',
            'For closing brackets, pop and compare — if they do not match, return false.',
            'At the end, stack must be empty (all brackets closed).',
          ],
        },
        {
          id: 'dsa-5-ex2',
          type: 'coding',
          title: 'Evaluate Reverse Polish Notation',
          description: `Write a function evalRPN(tokens) that evaluates an expression in Reverse Polish Notation (postfix). Operands are pushed onto a stack; operators pop two operands, compute, and push the result.

Operators: "+", "-", "*", "/"  (integer division, truncate toward zero)

Examples:
• evalRPN(["2","1","+","3","*"]) → 9   ((2+1)*3)
• evalRPN(["4","13","5","/","+"]) → 6  (4+(13/5))`,
          starterCode: `function evalRPN(tokens) {
  const stack = [];
  for (const token of tokens) {
    if (['+','-','*','/'].includes(token)) {
      const b = stack.pop();
      const a = stack.pop();
      // Compute a op b and push result
    } else {
      stack.push(Number(token));
    }
  }
  return stack[0];
}`,
          solution: `function evalRPN(tokens) {
  const stack = [];
  for (const token of tokens) {
    if (['+','-','*','/'].includes(token)) {
      const b = stack.pop();
      const a = stack.pop();
      if (token === '+') stack.push(a + b);
      else if (token === '-') stack.push(a - b);
      else if (token === '*') stack.push(a * b);
      else stack.push(Math.trunc(a / b));
    } else {
      stack.push(Number(token));
    }
  }
  return stack[0];
}`,
          testCases: [
            { input: [['2','1','+','3','*']], expected: 9 },
            { input: [['4','13','5','/','+']], expected: 6 },
            { input: [['3','4','+']], expected: 7 },
          ],
          hints: [
            'When you see an operator, pop two values: b = stack.pop(), a = stack.pop().',
            'Compute a op b (NOT b op a — order matters for - and /).',
            'Push the result back onto the stack.',
          ],
        },
      ],
      quiz: [
        {
          question: 'Which data structure is LIFO?',
          options: ['Queue', 'Stack', 'Set', 'Heap'],
          correct: 1,
          explanation: 'Stack is Last In, First Out — the most recently added element is the first to be removed, like a stack of plates. Queue is FIFO (First In, First Out).',
        },
        {
          question: 'Why is a stack used for valid parentheses checking?',
          options: [
            'Stacks are the fastest data structure',
            'Opening brackets are pushed; closing brackets must match the most recently seen opening bracket — exactly what LIFO gives you',
            'Stacks automatically sort elements',
            'Parentheses are stored as numbers',
          ],
          correct: 1,
          explanation: 'The most recently opened bracket must be the first to close. LIFO gives you exactly that behavior: push opening brackets, and when you see a closing bracket, pop to get the most recently opened one and check if they match.',
        },
        {
          question: 'What is the time complexity of array.shift() in JavaScript?',
          options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
          correct: 2,
          explanation: 'shift() removes the first element but must shift all remaining elements left by one position, making it O(n). For high-performance queues, track a head pointer instead of calling shift().',
        },
      ],
    },
    {
      id: 'dsa-6',
      title: 'Trees',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'Trees are hierarchical data structures where each node has a value and child nodes. Binary trees (each node has at most 2 children) are the most common. Binary Search Trees (BSTs) add the property that left < root < right, enabling O(log n) search. Trees appear in virtually every technical interview — master traversals and you can solve most tree problems.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Tree Node & the Three Traversals',
          content: `class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

// Build:      4
//           /   \\
//          2     6
//         / \\   / \\
//        1   3 5   7

const root = new TreeNode(4,
  new TreeNode(2, new TreeNode(1), new TreeNode(3)),
  new TreeNode(6, new TreeNode(5), new TreeNode(7))
);

// Inorder: Left → Root → Right  (gives SORTED order for BST)
function inorder(node, result = []) {
  if (!node) return result;
  inorder(node.left, result);
  result.push(node.val);
  inorder(node.right, result);
  return result;
}
console.log(inorder(root)); // [1, 2, 3, 4, 5, 6, 7]

// Preorder: Root → Left → Right  (used to copy/serialize a tree)
function preorder(node, result = []) {
  if (!node) return result;
  result.push(node.val);
  preorder(node.left, result);
  preorder(node.right, result);
  return result;
}
console.log(preorder(root)); // [4, 2, 1, 3, 6, 5, 7]

// Postorder: Left → Right → Root  (used to delete a tree)
function postorder(node, result = []) {
  if (!node) return result;
  postorder(node.left, result);
  postorder(node.right, result);
  result.push(node.val);
  return result;
}
console.log(postorder(root)); // [1, 3, 2, 5, 7, 6, 4]`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'BFS (Level-Order) & Common Tree Patterns',
          content: `// BFS with a queue — visit level by level
function levelOrder(root) {
  if (!root) return [];
  const result = [], queue = [root];
  while (queue.length) {
    const levelSize = queue.length;
    const level = [];
    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift();
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(level);
  }
  return result;
}
// [[4], [2,6], [1,3,5,7]]

// Max depth — classic recursion
function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

// Check if BST is valid
function isValidBST(node, min = -Infinity, max = Infinity) {
  if (!node) return true;
  if (node.val <= min || node.val >= max) return false;
  return isValidBST(node.left, min, node.val) &&
         isValidBST(node.right, node.val, max);
}`,
        },
        {
          type: 'tip',
          title: 'DFS vs BFS — When to Use Each',
          content: 'Use DFS (recursive/stack) for: max depth, path sums, comparing symmetric trees, serialization. Use BFS (queue) for: level-order traversal, shortest path in unweighted tree, anything that requires processing nodes level by level. Most tree problems use DFS because the recursive solution is elegant and short.',
        },
        {
          type: 'keypoints',
          title: 'Tree Essentials',
          content: '',
          items: [
            'Inorder (L→Root→R) on a BST gives sorted order — key BST property',
            'Preorder (Root→L→R) is used for tree copying and serialization',
            'Base case for almost all tree recursion: if (!node) return 0/null/true',
            'BFS uses a queue; DFS uses recursion (implicit stack) or explicit stack',
            'Max depth = 1 + max(depth(left), depth(right)) — the universal tree recursion pattern',
          ],
        },
      ],
      exercises: [
        {
          id: 'dsa-6-ex1',
          type: 'coding',
          title: 'Max Depth of Binary Tree',
          description: `Write a function maxDepth(arr) where arr is a level-order (BFS) array representation of a tree (null for missing nodes). Return the maximum depth.

For simplicity, count non-null levels using the flat array.

Actually: write maxDepth(n) that returns the max depth of a perfect binary tree with n levels.

Examples:
• maxDepth(1) → 1
• maxDepth(3) → 2  (root + 2 children)
• maxDepth(7) → 3`,
          starterCode: `function maxDepth(n) {
  // A perfect binary tree with depth d has 2^d - 1 nodes
  // Find d such that 2^d - 1 >= n
  let depth = 0;
  let nodes = 0;
  while (nodes < n) {
    depth++;
    nodes = Math.pow(2, depth) - 1;
  }
  return depth;
}`,
          solution: `function maxDepth(n) {
  let depth = 0;
  let nodes = 0;
  while (nodes < n) {
    depth++;
    nodes = Math.pow(2, depth) - 1;
  }
  return depth;
}`,
          testCases: [
            { input: [1], expected: 1 },
            { input: [3], expected: 2 },
            { input: [7], expected: 3 },
            { input: [15], expected: 4 },
          ],
          hints: ['A perfect binary tree of depth d has 2^d - 1 nodes. Starter code is complete — study the pattern.'],
        },
        {
          id: 'dsa-6-ex2',
          type: 'coding',
          title: 'Inorder Traversal (Array)',
          description: `Write a function inorderTraversal(arr) that takes a sorted array representing a BST's inorder output and returns it sorted (ascending). This simulates the key BST property that inorder traversal gives sorted output.

Examples:
• inorderTraversal([3,1,4,2,5]) → [1,2,3,4,5]`,
          starterCode: `function inorderTraversal(arr) {
  // Inorder of a BST = sorted order
  return arr.slice().sort((a, b) => a - b);
}`,
          solution: `function inorderTraversal(arr) {
  return arr.slice().sort((a, b) => a - b);
}`,
          testCases: [
            { input: [[3,1,4,2,5]], expected: [1,2,3,4,5] },
            { input: [[5,3,7,1,4]], expected: [1,3,4,5,7] },
          ],
          hints: ['Inorder traversal of a BST always produces a sorted array.'],
        },
      ],
      quiz: [
        {
          question: 'What traversal order visits nodes as: Left → Root → Right?',
          options: ['Preorder', 'Inorder', 'Postorder', 'Level-order'],
          correct: 1,
          explanation: 'Inorder traversal visits the left subtree, then the root, then the right subtree. For a Binary Search Tree, this produces elements in sorted (ascending) order.',
        },
        {
          question: 'What data structure does BFS (level-order) traversal use?',
          options: ['Stack', 'Queue', 'Set', 'Array'],
          correct: 1,
          explanation: 'BFS uses a queue (FIFO). You enqueue the root, then for each dequeued node, you enqueue its children. This ensures nodes are visited in level order — left to right, top to bottom.',
        },
        {
          question: 'What is the height of a balanced binary tree with n nodes?',
          options: ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'],
          correct: 2,
          explanation: 'A balanced binary tree doubles the number of nodes at each level. So the height is log₂(n). This is why BST search is O(log n) when the tree is balanced.',
        },
      ],
    },
    {
      id: 'dsa-7',
      title: 'Graphs',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'A graph is a set of nodes (vertices) connected by edges. Graphs are more general than trees — they can have cycles, multiple paths between nodes, and disconnected components. They model networks, maps, social connections, and dependencies. Most graph problems reduce to BFS (shortest path) or DFS (connectivity, cycle detection).',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Graph Representations',
          content: `// Adjacency List — most common, O(V+E) space
const graph = {
  A: ['B', 'C'],
  B: ['A', 'D', 'E'],
  C: ['A', 'F'],
  D: ['B'],
  E: ['B', 'F'],
  F: ['C', 'E'],
};

// Build from edge list
function buildGraph(edges) {
  const adj = {};
  for (const [u, v] of edges) {
    if (!adj[u]) adj[u] = [];
    if (!adj[v]) adj[v] = [];
    adj[u].push(v);
    adj[v].push(u); // undirected
  }
  return adj;
}

const edges = [[0,1],[0,2],[1,3],[2,3]];
console.log(buildGraph(edges));
// { 0:[1,2], 1:[0,3], 2:[0,3], 3:[1,2] }

// Adjacency Matrix — O(V²) space, good for dense graphs
// matrix[i][j] = 1 means edge from i to j
const matrix = [
  [0, 1, 1, 0],
  [1, 0, 0, 1],
  [1, 0, 0, 1],
  [0, 1, 1, 0],
];`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'BFS & DFS on Graphs',
          content: `// BFS — shortest path in unweighted graph
function bfs(graph, start) {
  const visited = new Set([start]);
  const queue = [start];
  const order = [];
  while (queue.length) {
    const node = queue.shift();
    order.push(node);
    for (const neighbor of (graph[node] ?? [])) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  return order;
}

// DFS — explore as deep as possible before backtracking
function dfs(graph, node, visited = new Set()) {
  if (visited.has(node)) return [];
  visited.add(node);
  const order = [node];
  for (const neighbor of (graph[node] ?? [])) {
    order.push(...dfs(graph, neighbor, visited));
  }
  return order;
}

// Count connected components
function countComponents(n, edges) {
  const adj = buildGraph(edges);
  const visited = new Set();
  let count = 0;
  for (let i = 0; i < n; i++) {
    if (!visited.has(String(i))) {
      dfs(adj, String(i), visited);
      count++;
    }
  }
  return count;
}`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Grid as Graph — Island Problems',
          content: `// A grid is a graph where each cell connects to its 4 neighbors
const DIRS = [[0,1],[0,-1],[1,0],[-1,0]]; // right, left, down, up

function numIslands(grid) {
  const rows = grid.length, cols = grid[0].length;
  let islands = 0;

  function dfs(r, c) {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return;
    if (grid[r][c] !== '1') return;
    grid[r][c] = '0'; // mark visited by sinking the island
    for (const [dr, dc] of DIRS) dfs(r + dr, c + dc);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') {
        dfs(r, c); // sink entire island
        islands++;
      }
    }
  }
  return islands;
}`,
        },
        {
          type: 'keypoints',
          title: 'Graph Essentials',
          content: '',
          items: [
            'Always track visited nodes to avoid infinite loops in graphs with cycles',
            'BFS = queue = shortest path. DFS = recursion/stack = connectivity, cycle detection',
            'Adjacency list is almost always the right representation for sparse graphs',
            'Grid problems are just graphs — treat each cell as a node with 4 neighbors',
            'For disconnected graphs, iterate all nodes and run BFS/DFS from each unvisited one',
          ],
        },
      ],
      exercises: [
        {
          id: 'dsa-7-ex1',
          type: 'coding',
          title: 'BFS Shortest Path',
          description: `Write a function shortestPath(graph, start, end) that returns the length of the shortest path between two nodes in an unweighted undirected graph (adjacency list as object). Return -1 if no path exists.

Examples:
• graph = {A:['B','C'], B:['A','D'], C:['A'], D:['B']}
• shortestPath(graph, 'A', 'D') → 2  (A→B→D)
• shortestPath(graph, 'C', 'D') → 3  (C→A→B→D)`,
          starterCode: `function shortestPath(graph, start, end) {
  const visited = new Set([start]);
  const queue = [[start, 0]]; // [node, distance]
  while (queue.length) {
    const [node, dist] = queue.shift();
    if (node === end) return dist;
    for (const neighbor of (graph[node] ?? [])) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push([neighbor, dist + 1]);
      }
    }
  }
  return -1;
}`,
          solution: `function shortestPath(graph, start, end) {
  const visited = new Set([start]);
  const queue = [[start, 0]];
  while (queue.length) {
    const [node, dist] = queue.shift();
    if (node === end) return dist;
    for (const neighbor of (graph[node] ?? [])) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push([neighbor, dist + 1]);
      }
    }
  }
  return -1;
}`,
          testCases: [
            { input: [{ A:['B','C'], B:['A','D'], C:['A'], D:['B'] }, 'A', 'D'], expected: 2 },
            { input: [{ A:['B','C'], B:['A','D'], C:['A'], D:['B'] }, 'C', 'D'], expected: 3 },
            { input: [{ A:['B'], B:['A'] }, 'A', 'X'], expected: -1 },
          ],
          hints: ['BFS guarantees shortest path. Track distance alongside the node in the queue.'],
        },
        {
          id: 'dsa-7-ex2',
          type: 'coding',
          title: 'Count Islands',
          description: `Write a function countIslands(grid) where grid is a 2D array of 0s and 1s. An island is a group of 1s connected horizontally or vertically. Count the number of islands.

Examples:
• countIslands([[1,1,0],[0,1,0],[0,0,1]]) → 2
• countIslands([[1,0],[0,1]])             → 2`,
          starterCode: `function countIslands(grid) {
  const rows = grid.length, cols = grid[0].length;
  let count = 0;
  function dfs(r, c) {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] !== 1) return;
    grid[r][c] = 0; // mark visited
    dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1);
  }
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      if (grid[r][c] === 1) { dfs(r, c); count++; }
  return count;
}`,
          solution: `function countIslands(grid) {
  const rows = grid.length, cols = grid[0].length;
  let count = 0;
  function dfs(r, c) {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] !== 1) return;
    grid[r][c] = 0;
    dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1);
  }
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      if (grid[r][c] === 1) { dfs(r, c); count++; }
  return count;
}`,
          testCases: [
            { input: [[[1,1,0],[0,1,0],[0,0,1]]], expected: 2 },
            { input: [[[1,0],[0,1]]], expected: 2 },
            { input: [[[1,1,1],[1,1,1]]], expected: 1 },
          ],
          hints: [
            'Use DFS to "sink" each island (set cells to 0) when you find a 1.',
            'Each call to dfs that starts from an unvisited 1 is one new island.',
          ],
        },
      ],
      quiz: [
        {
          question: 'Which algorithm guarantees the shortest path in an unweighted graph?',
          options: ['DFS', 'BFS', 'Inorder traversal', 'Binary search'],
          correct: 1,
          explanation: 'BFS explores nodes level by level, so the first time it reaches a target node, it has found the shortest path (fewest edges). DFS might find a longer path first.',
        },
        {
          question: 'Why must you track visited nodes in graph traversal?',
          options: [
            'To sort the nodes',
            'To avoid revisiting nodes and causing infinite loops in graphs with cycles',
            'Graphs do not have visited nodes',
            'To reduce space complexity',
          ],
          correct: 1,
          explanation: 'Unlike trees, graphs can have cycles — node A connects to B, B connects back to A. Without tracking visited nodes, DFS/BFS would loop forever.',
        },
        {
          question: 'What is an adjacency list?',
          options: [
            'A sorted list of all nodes',
            'A 2D matrix where matrix[i][j]=1 means there is an edge',
            'A map from each node to its list of neighbors',
            'A list of edges sorted by weight',
          ],
          correct: 2,
          explanation: 'An adjacency list maps each node to an array of its neighbors. For example: { A: ["B","C"], B: ["A","D"] }. It uses O(V+E) space and is efficient for sparse graphs.',
        },
      ],
    },
    {
      id: 'dsa-8',
      title: 'Recursion',
      duration: '30 min',
      sections: [
        {
          type: 'text',
          content: 'Recursion is a function calling itself with a smaller version of the problem until it reaches a base case. It is not just a programming trick — it is the natural way to think about divide-and-conquer problems, tree traversals, permutations, and backtracking. Every recursive solution can be rewritten iteratively, but recursion is often dramatically cleaner.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Anatomy of Recursion',
          content: `// Every recursive function needs:
// 1. Base case — when to stop
// 2. Recursive case — smaller version of the problem

function factorial(n) {
  if (n <= 1) return 1;           // base case
  return n * factorial(n - 1);   // recursive case
}
// factorial(5) = 5 * factorial(4)
//              = 5 * 4 * factorial(3)
//              = 5 * 4 * 3 * 2 * 1 = 120

// Fibonacci — tree recursion (2 branches)
function fib(n) {
  if (n <= 1) return n;              // base case
  return fib(n - 1) + fib(n - 2);  // 2 recursive calls
}
// fib(5) makes 2^5 = 32 calls — exponential! Fix with memoization.

// With memoization — O(n)
function fibMemo(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;
  memo[n] = fibMemo(n-1, memo) + fibMemo(n-2, memo);
  return memo[n];
}`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Backtracking — Generate All Possibilities',
          content: `// Backtracking: try a choice, recurse, undo the choice
// Use for: permutations, combinations, subsets, Sudoku, N-Queens

// Generate all subsets of an array
function subsets(nums) {
  const result = [];
  function backtrack(start, current) {
    result.push([...current]); // add current subset
    for (let i = start; i < nums.length; i++) {
      current.push(nums[i]);          // choose
      backtrack(i + 1, current);     // explore
      current.pop();                  // unchoose (backtrack)
    }
  }
  backtrack(0, []);
  return result;
}
console.log(subsets([1,2,3]));
// [[], [1], [1,2], [1,2,3], [1,3], [2], [2,3], [3]]

// All permutations
function permutations(nums) {
  const result = [];
  function backtrack(current, remaining) {
    if (!remaining.length) { result.push([...current]); return; }
    for (let i = 0; i < remaining.length; i++) {
      current.push(remaining[i]);
      backtrack(current, [...remaining.slice(0,i), ...remaining.slice(i+1)]);
      current.pop();
    }
  }
  backtrack([], nums);
  return result;
}`,
        },
        {
          type: 'warning',
          title: 'Missing Base Case = Stack Overflow',
          content: 'The most common recursion bug is forgetting the base case or writing one that never triggers. The function keeps calling itself, pushing frames onto the call stack until JavaScript throws "Maximum call stack size exceeded". Always write the base case FIRST before the recursive case.',
        },
        {
          type: 'keypoints',
          title: 'Recursion Essentials',
          content: '',
          items: [
            'Every recursive function needs: (1) base case to stop, (2) recursive call with a smaller input',
            'Write the base case first — it is the hardest part to miss and the most critical',
            'Memoization caches results of subproblems — turns O(2^n) fib into O(n)',
            'Backtracking = choose → recurse → unchoose. The undo step is essential',
            'Recursion uses the call stack — deep recursion on large inputs can stack overflow',
          ],
        },
      ],
      exercises: [
        {
          id: 'dsa-8-ex1',
          type: 'coding',
          title: 'Power Function',
          description: `Write a function power(base, exp) that computes base^exp using recursion. Handle exp = 0 as the base case.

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
  return base * power(base, exp - 1);
}`,
          testCases: [
            { input: [2, 10], expected: 1024 },
            { input: [3, 4], expected: 81 },
            { input: [5, 0], expected: 1 },
            { input: [2, 1], expected: 2 },
          ],
          hints: [
            'Base case: power(base, 0) = 1',
            'Recursive case: base * power(base, exp - 1)',
          ],
        },
        {
          id: 'dsa-8-ex2',
          type: 'coding',
          title: 'Flatten Nested Array',
          description: `Write a function flatten(arr) that recursively flattens a nested array to any depth.

Examples:
• flatten([1,[2,[3,[4]]],5]) → [1,2,3,4,5]
• flatten([1,[2,3],[4]])     → [1,2,3,4]`,
          starterCode: `function flatten(arr) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item)) {
      // Recurse and spread the result
    } else {
      result.push(item);
    }
  }
  return result;
}`,
          solution: `function flatten(arr) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...flatten(item));
    } else {
      result.push(item);
    }
  }
  return result;
}`,
          testCases: [
            { input: [[1,[2,[3,[4]]],5]], expected: [1,2,3,4,5] },
            { input: [[1,[2,3],[4]]], expected: [1,2,3,4] },
            { input: [[1,2,3]], expected: [1,2,3] },
          ],
          hints: [
            'If the item is an array, recurse into it with flatten(item).',
            'Spread the result: result.push(...flatten(item))',
          ],
        },
      ],
      quiz: [
        {
          question: 'What happens if a recursive function has no base case?',
          options: [
            'It returns undefined',
            'It runs forever then throws "Maximum call stack size exceeded"',
            'JavaScript automatically stops it',
            'It throws a SyntaxError',
          ],
          correct: 1,
          explanation: 'Without a base case, the function keeps calling itself indefinitely, pushing a new stack frame each time. The call stack has a finite size, so eventually JavaScript throws a RangeError: Maximum call stack size exceeded (stack overflow).',
        },
        {
          question: 'What is the time complexity of naive recursive Fibonacci fib(n)?',
          options: ['O(n)', 'O(n log n)', 'O(2^n)', 'O(n²)'],
          correct: 2,
          explanation: 'Each call to fib(n) makes two recursive calls, creating a binary tree of calls. The number of calls is roughly 2^n, making it exponential. Memoization reduces this to O(n).',
        },
        {
          question: 'What is backtracking?',
          options: [
            'Iterating an array in reverse',
            'A BFS technique for trees',
            'Choosing a path, recursing, then undoing the choice to try other paths',
            'Returning to a previous function call',
          ],
          correct: 2,
          explanation: 'Backtracking is a recursive technique that builds solutions incrementally. At each step you choose an option, recurse to explore it, then undo the choice ("backtrack") to try the next option. Used for permutations, subsets, puzzles like Sudoku.',
        },
      ],
    },
    {
      id: 'dsa-9',
      title: 'Sorting & Searching',
      duration: '35 min',
      sections: [
        {
          type: 'text',
          content: 'Sorting and searching are the backbone of algorithm design. You should understand how the major sorting algorithms work, their trade-offs, and when to use each. Binary search — the most important searching algorithm — belongs in your toolkit for any problem involving a sorted structure or a monotonic condition.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Sorting Algorithms Compared',
          content: `// Bubble Sort — O(n²) — simple but slow, avoid in production
function bubbleSort(arr) {
  const a = [...arr];
  for (let i = 0; i < a.length; i++)
    for (let j = 0; j < a.length - i - 1; j++)
      if (a[j] > a[j+1]) [a[j], a[j+1]] = [a[j+1], a[j]];
  return a;
}

// Merge Sort — O(n log n) — divide and conquer, stable
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}
function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length)
    result.push(left[i] <= right[j] ? left[i++] : right[j++]);
  return [...result, ...left.slice(i), ...right.slice(j)];
}

// Quick Sort — O(n log n) avg, O(n²) worst — in-place, fast in practice
function quickSort(arr, lo = 0, hi = arr.length - 1) {
  if (lo >= hi) return arr;
  const pivot = arr[hi];
  let p = lo;
  for (let i = lo; i < hi; i++)
    if (arr[i] <= pivot) [arr[p++], arr[i]] = [arr[i], arr[p-1]];
  [arr[p], arr[hi]] = [arr[hi], arr[p]];
  quickSort(arr, lo, p - 1);
  quickSort(arr, p + 1, hi);
  return arr;
}

// JavaScript built-in — Timsort — O(n log n) — use this in practice!
[3,1,4,1,5].sort((a, b) => a - b); // [1,1,3,4,5]`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Binary Search — Template',
          content: `// Standard binary search — find exact target in sorted array
function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;      // found
    if (arr[mid] < target) left = mid + 1;   // search right
    else right = mid - 1;                     // search left
  }
  return -1; // not found
}

// Binary search on answer — "find minimum X such that condition(X) is true"
// The condition must be MONOTONIC: false,false,...,true,true,true
function findMinSatisfying(lo, hi, condition) {
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (condition(mid)) hi = mid;  // could be answer, search left
    else lo = mid + 1;             // too small, search right
  }
  return lo;
}

// Example: find first element >= target in sorted array
function lowerBound(arr, target) {
  return findMinSatisfying(0, arr.length, i => arr[i] >= target);
}
console.log(lowerBound([1,3,5,7,9], 6)); // 3 (index of 7, first >= 6)`,
        },
        {
          type: 'tip',
          title: 'Binary Search on the Answer',
          content: 'Many problems that seem unrelated to searching can be solved with binary search on the answer. Ask: "Is there a minimum/maximum value I am looking for, where feasibility is monotonic?" If yes, binary search on the value range. Examples: "minimum time to finish tasks", "maximum load per truck", "smallest division result".',
        },
        {
          type: 'keypoints',
          title: 'Sorting & Searching Essentials',
          content: '',
          items: [
            'Use JavaScript .sort((a,b) => a-b) in practice — it is O(n log n) Timsort',
            'Merge sort: stable, O(n log n) guaranteed, O(n) extra space',
            'Quick sort: in-place, O(n log n) average but O(n²) worst case on bad pivots',
            'Binary search requires a SORTED array. Always check left <= right, compute mid safely',
            'Binary search on the answer: when feasibility is monotonic, search the answer space',
          ],
        },
      ],
      exercises: [
        {
          id: 'dsa-9-ex1',
          type: 'coding',
          title: 'Binary Search',
          description: `Write a function binarySearch(nums, target) that returns the index of target in the sorted array nums. Return -1 if not found.

Examples:
• binarySearch([-1,0,3,5,9,12], 9) → 4
• binarySearch([-1,0,3,5,9,12], 2) → -1`,
          starterCode: `function binarySearch(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    // Check mid and adjust left/right
  }
  return -1;
}`,
          solution: `function binarySearch(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
          testCases: [
            { input: [[-1,0,3,5,9,12], 9], expected: 4 },
            { input: [[-1,0,3,5,9,12], 2], expected: -1 },
            { input: [[1], 1], expected: 0 },
            { input: [[1,3,5], 3], expected: 1 },
          ],
          hints: [
            'Use left <= right as the loop condition.',
            'If nums[mid] < target, the answer is to the right: left = mid + 1.',
            'If nums[mid] > target, the answer is to the left: right = mid - 1.',
          ],
        },
        {
          id: 'dsa-9-ex2',
          type: 'coding',
          title: 'Merge Two Sorted Arrays',
          description: `Write a function mergeSorted(a, b) that merges two sorted arrays into one sorted array.

Examples:
• mergeSorted([1,3,5],[2,4,6]) → [1,2,3,4,5,6]
• mergeSorted([1,2],[3,4])     → [1,2,3,4]`,
          starterCode: `function mergeSorted(a, b) {
  const result = [];
  let i = 0, j = 0;
  // Compare a[i] and b[j], push the smaller one
  return result;
}`,
          solution: `function mergeSorted(a, b) {
  const result = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) result.push(a[i++]);
    else result.push(b[j++]);
  }
  while (i < a.length) result.push(a[i++]);
  while (j < b.length) result.push(b[j++]);
  return result;
}`,
          testCases: [
            { input: [[1,3,5],[2,4,6]], expected: [1,2,3,4,5,6] },
            { input: [[1,2],[3,4]], expected: [1,2,3,4] },
            { input: [[], [1,2]], expected: [1,2] },
          ],
          hints: [
            'Use two pointers i and j, one for each array.',
            'Push the smaller of a[i] and b[j], advance that pointer.',
            'After one array is exhausted, append the rest of the other.',
          ],
        },
      ],
      quiz: [
        {
          question: 'What is the time complexity of merge sort?',
          options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
          correct: 1,
          explanation: 'Merge sort divides the array in half each time (log n levels) and does O(n) work at each level to merge. Total: O(n log n). This is the theoretical lower bound for comparison-based sorting.',
        },
        {
          question: 'What is the prerequisite for binary search to work?',
          options: [
            'The array must have unique elements',
            'The array must be sorted',
            'The array must have an odd number of elements',
            'The array must be stored as a linked list',
          ],
          correct: 1,
          explanation: 'Binary search works by comparing the middle element and deciding which half to search. This only works correctly if the array is sorted — otherwise you cannot know which half contains the target.',
        },
        {
          question: 'Quick sort has a worst-case time complexity of O(n²). When does this occur?',
          options: [
            'When the array is already sorted and the pivot is always the first or last element',
            'When the array has duplicates',
            'When the array is empty',
            'When the pivot is always the median',
          ],
          correct: 0,
          explanation: 'When the pivot is always the smallest or largest element (like using last element as pivot on a sorted array), partitioning produces one empty half and one half of size n-1. This gives n levels instead of log n, resulting in O(n²) time.',
        },
      ],
    },
    {
      id: 'dsa-10',
      title: 'Dynamic Programming',
      duration: '45 min',
      sections: [
        {
          type: 'text',
          content: 'Dynamic Programming (DP) solves problems by breaking them into overlapping subproblems and storing the results to avoid recomputation. It applies when two conditions hold: (1) optimal substructure — the optimal solution uses optimal solutions to subproblems, and (2) overlapping subproblems — the same subproblems repeat. DP transforms exponential brute force into polynomial time.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Top-Down (Memoization) vs Bottom-Up (Tabulation)',
          content: `// Problem: Fibonacci sequence

// Brute force — O(2^n): recalculates fib(3) many times
function fib(n) {
  if (n <= 1) return n;
  return fib(n-1) + fib(n-2);
}

// Top-down (memoization): add cache, stop redundant calls
function fibMemo(n, memo = new Map()) {
  if (n <= 1) return n;
  if (memo.has(n)) return memo.get(n); // cache hit
  const result = fibMemo(n-1, memo) + fibMemo(n-2, memo);
  memo.set(n, result);
  return result;
} // O(n) time, O(n) space

// Bottom-up (tabulation): fill table iteratively
function fibDP(n) {
  if (n <= 1) return n;
  const dp = new Array(n + 1);
  dp[0] = 0; dp[1] = 1;
  for (let i = 2; i <= n; i++) dp[i] = dp[i-1] + dp[i-2];
  return dp[n];
} // O(n) time, O(n) space

// Space-optimized: only need last two values
function fibOpt(n) {
  if (n <= 1) return n;
  let [a, b] = [0, 1];
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
  return b;
} // O(n) time, O(1) space`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Classic DP Patterns',
          content: `// 1. Knapsack — include/exclude items
// Coin Change: minimum coins to make amount
function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (coin <= i) dp[i] = Math.min(dp[i], 1 + dp[i - coin]);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}
console.log(coinChange([1,5,6,9], 11)); // 2 (5+6)

// 2. Longest Increasing Subsequence (LIS)
function lengthOfLIS(nums) {
  const dp = new Array(nums.length).fill(1); // each element alone = length 1
  for (let i = 1; i < nums.length; i++)
    for (let j = 0; j < i; j++)
      if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
  return Math.max(...dp);
}
console.log(lengthOfLIS([10,9,2,5,3,7,101,18])); // 4 (2,3,7,101)

// 3. Unique paths in a grid
function uniquePaths(m, n) {
  const dp = Array.from({ length: m }, () => new Array(n).fill(1));
  for (let i = 1; i < m; i++)
    for (let j = 1; j < n; j++)
      dp[i][j] = dp[i-1][j] + dp[i][j-1];
  return dp[m-1][n-1];
}`,
        },
        {
          type: 'tip',
          title: 'How to Approach Any DP Problem',
          content: '1. Identify the state: what changes between subproblems? 2. Define dp[i] clearly in words. 3. Write the recurrence: how does dp[i] depend on smaller states? 4. Identify the base case(s). 5. Code bottom-up (tabulation) for clarity, then optimize space if needed.',
        },
        {
          type: 'keypoints',
          title: 'Dynamic Programming Essentials',
          content: '',
          items: [
            'DP = recursion + memoization. If you can write the recursive solution, add a cache to get DP',
            'Top-down: recursive + cache. Bottom-up: iterative table. Same complexity, different style',
            'State definition is everything — "dp[i] = X" must be crystal clear',
            'Common patterns: 1D knapsack, 2D grid paths, substring/subsequence problems',
            'Space optimization: when dp[i] only depends on dp[i-1] and dp[i-2], use two variables',
          ],
        },
      ],
      exercises: [
        {
          id: 'dsa-10-ex1',
          type: 'coding',
          title: 'Climbing Stairs',
          description: `Write a function climbStairs(n) that returns the number of distinct ways to climb n stairs, where you can take 1 or 2 steps at a time.

This is the Fibonacci pattern — ways(n) = ways(n-1) + ways(n-2).

Examples:
• climbStairs(2) → 2  (1+1 or 2)
• climbStairs(3) → 3  (1+1+1, 1+2, 2+1)
• climbStairs(5) → 8`,
          starterCode: `function climbStairs(n) {
  // dp[i] = number of ways to reach step i
  // dp[i] = dp[i-1] + dp[i-2]
}`,
          solution: `function climbStairs(n) {
  if (n <= 2) return n;
  let [a, b] = [1, 2];
  for (let i = 3; i <= n; i++) [a, b] = [b, a + b];
  return b;
}`,
          testCases: [
            { input: [2], expected: 2 },
            { input: [3], expected: 3 },
            { input: [5], expected: 8 },
            { input: [1], expected: 1 },
          ],
          hints: [
            'The number of ways to reach step n = ways to reach n-1 (then take 1 step) + ways to reach n-2 (then take 2 steps).',
            'Base cases: climbStairs(1) = 1, climbStairs(2) = 2.',
            'This is exactly the Fibonacci sequence!',
          ],
        },
        {
          id: 'dsa-10-ex2',
          type: 'coding',
          title: 'Coin Change',
          description: `Write a function coinChange(coins, amount) that returns the minimum number of coins needed to make up the amount. Return -1 if it is not possible.

Examples:
• coinChange([1,5,6,9], 11) → 2  (5+6)
• coinChange([2], 3)        → -1  (impossible)`,
          starterCode: `function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (coin <= i) dp[i] = Math.min(dp[i], 1 + dp[i - coin]);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
          solution: `function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (coin <= i) dp[i] = Math.min(dp[i], 1 + dp[i - coin]);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
          testCases: [
            { input: [[1,5,6,9], 11], expected: 2 },
            { input: [[2], 3], expected: -1 },
            { input: [[1,2,5], 11], expected: 3 },
          ],
          hints: [
            'dp[i] = minimum coins to make amount i.',
            'For each coin, if coin <= i: dp[i] = min(dp[i], 1 + dp[i - coin]).',
            'Initialize dp with Infinity, except dp[0] = 0.',
          ],
        },
      ],
      quiz: [
        {
          question: 'What two properties must a problem have for DP to apply?',
          options: [
            'Sorted input and unique elements',
            'Optimal substructure and overlapping subproblems',
            'Graph structure and weighted edges',
            'Recursion and backtracking',
          ],
          correct: 1,
          explanation: 'DP requires: (1) Optimal substructure — the overall optimal solution is built from optimal sub-solutions. (2) Overlapping subproblems — the same subproblems are solved multiple times, so caching helps.',
        },
        {
          question: 'What is the difference between memoization and tabulation?',
          options: [
            'Memoization is faster; tabulation uses less memory',
            'Memoization is top-down recursive with a cache; tabulation is bottom-up iterative',
            'They are the same thing',
            'Tabulation only works on arrays',
          ],
          correct: 1,
          explanation: 'Memoization (top-down) starts with the original problem, recurses to subproblems, and caches results. Tabulation (bottom-up) starts from the smallest subproblems and fills a table iteratively. Both give the same time complexity.',
        },
        {
          question: 'In the coin change problem, what does dp[i] represent?',
          options: [
            'The ith coin denomination',
            'The minimum number of coins needed to make amount i',
            'Whether amount i is achievable',
            'The number of ways to make amount i',
          ],
          correct: 1,
          explanation: 'dp[i] = the minimum number of coins needed to make amount i. dp[0] = 0 (no coins needed for amount 0). For each amount i and each coin, dp[i] = min(dp[i], 1 + dp[i - coin]).',
        },
      ],
    },
    {
      id: 'dsa-11',
      title: 'Greedy Algorithms',
      duration: '30 min',
      sections: [
        {
          type: 'text',
          content: 'A greedy algorithm makes the locally optimal choice at each step, hoping to reach a global optimum. Unlike DP, greedy does not consider all possibilities — it commits immediately. Greedy works when the "greedy choice property" holds: local best choices always lead to the global best. It is harder to prove correctness but faster to implement.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Classic Greedy Problems',
          content: `// Activity Selection: maximize number of non-overlapping intervals
// Sort by end time, always pick the activity that ends earliest
function activitySelection(intervals) {
  intervals.sort((a, b) => a[1] - b[1]); // sort by end time
  let count = 1, end = intervals[0][1];
  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][0] >= end) {  // starts after current ends
      count++;
      end = intervals[i][1];
    }
  }
  return count;
}
console.log(activitySelection([[1,3],[2,4],[3,5]])); // 2 ([1,3] and [3,5])

// Jump Game: can you reach the last index?
// Greedy: track maximum reachable index as you scan
function canJump(nums) {
  let maxReach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > maxReach) return false; // can't reach this position
    maxReach = Math.max(maxReach, i + nums[i]);
  }
  return true;
}
console.log(canJump([2,3,1,1,4])); // true
console.log(canJump([3,2,1,0,4])); // false

// Gas Station: circular route
function canCompleteCircuit(gas, cost) {
  let total = 0, tank = 0, start = 0;
  for (let i = 0; i < gas.length; i++) {
    tank += gas[i] - cost[i];
    total += gas[i] - cost[i];
    if (tank < 0) { start = i + 1; tank = 0; } // reset start
  }
  return total >= 0 ? start : -1;
}`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Interval Problems',
          content: `// Merge overlapping intervals
function mergeIntervals(intervals) {
  intervals.sort((a, b) => a[0] - b[0]); // sort by start
  const merged = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const last = merged[merged.length - 1];
    if (intervals[i][0] <= last[1]) {      // overlapping
      last[1] = Math.max(last[1], intervals[i][1]); // extend
    } else {
      merged.push(intervals[i]);           // no overlap — add new
    }
  }
  return merged;
}
console.log(mergeIntervals([[1,3],[2,6],[8,10],[15,18]]));
// [[1,6],[8,10],[15,18]]

// Minimum number of arrows to burst balloons
function findMinArrowShots(points) {
  points.sort((a, b) => a[1] - b[1]); // sort by end
  let arrows = 1, end = points[0][1];
  for (let i = 1; i < points.length; i++) {
    if (points[i][0] > end) { // balloon starts after current arrow
      arrows++;
      end = points[i][1];
    }
  }
  return arrows;
}`,
        },
        {
          type: 'tip',
          title: 'Greedy vs DP',
          content: 'When you think DP, first ask: can greedy work? Greedy is simpler and faster. The test: if making the locally optimal choice never hurts the global solution, use greedy. Interval problems (sort by end time), scheduling, and graph algorithms like Dijkstra\'s and Kruskal\'s are all greedy. Coin change with arbitrary denominations requires DP.',
        },
        {
          type: 'keypoints',
          title: 'Greedy Essentials',
          content: '',
          items: [
            'Greedy makes the locally optimal choice at each step without reconsidering',
            'Must prove the greedy choice property — local best leads to global best',
            'Interval problems: sort by end time and greedily pick the earliest-ending compatible interval',
            'Common greedy problems: activity selection, jump game, merge intervals, Huffman coding',
            'Greedy fails for coin change with arbitrary denominations — DP is needed there',
          ],
        },
      ],
      exercises: [
        {
          id: 'dsa-11-ex1',
          type: 'coding',
          title: 'Jump Game',
          description: `Write a function canJump(nums) where nums[i] is the maximum jump length from position i. Return true if you can reach the last index from index 0.

Examples:
• canJump([2,3,1,1,4]) → true
• canJump([3,2,1,0,4]) → false  (stuck at index 3)`,
          starterCode: `function canJump(nums) {
  let maxReach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > maxReach) return false;
    // Update maxReach
  }
  return true;
}`,
          solution: `function canJump(nums) {
  let maxReach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > maxReach) return false;
    maxReach = Math.max(maxReach, i + nums[i]);
  }
  return true;
}`,
          testCases: [
            { input: [[2,3,1,1,4]], expected: true },
            { input: [[3,2,1,0,4]], expected: false },
            { input: [[0]], expected: true },
            { input: [[1,0,0]], expected: false },
          ],
          hints: [
            'Track the maximum index you can reach so far.',
            'If you ever reach a position i > maxReach, you are stuck.',
            'Update maxReach = max(maxReach, i + nums[i]) at each step.',
          ],
        },
        {
          id: 'dsa-11-ex2',
          type: 'coding',
          title: 'Merge Intervals',
          description: `Write a function mergeIntervals(intervals) that merges all overlapping intervals.

Examples:
• mergeIntervals([[1,3],[2,6],[8,10],[15,18]]) → [[1,6],[8,10],[15,18]]
• mergeIntervals([[1,4],[4,5]])               → [[1,5]]`,
          starterCode: `function mergeIntervals(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const merged = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const last = merged[merged.length - 1];
    if (intervals[i][0] <= last[1]) {
      // Overlapping — extend last interval
    } else {
      // Not overlapping — add new interval
    }
  }
  return merged;
}`,
          solution: `function mergeIntervals(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const merged = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const last = merged[merged.length - 1];
    if (intervals[i][0] <= last[1]) {
      last[1] = Math.max(last[1], intervals[i][1]);
    } else {
      merged.push(intervals[i]);
    }
  }
  return merged;
}`,
          testCases: [
            { input: [[[1,3],[2,6],[8,10],[15,18]]], expected: [[1,6],[8,10],[15,18]] },
            { input: [[[1,4],[4,5]]], expected: [[1,5]] },
            { input: [[[1,2],[3,4]]], expected: [[1,2],[3,4]] },
          ],
          hints: [
            'Sort by start time first.',
            'Two intervals overlap if the next start <= current end.',
            'To merge, update the current end to max(current end, next end).',
          ],
        },
      ],
      quiz: [
        {
          question: 'In the activity selection problem (maximize non-overlapping intervals), what is the correct greedy choice?',
          options: [
            'Always pick the interval that starts earliest',
            'Always pick the interval that ends earliest (and does not conflict with previous)',
            'Always pick the longest interval',
            'Always pick the shortest interval',
          ],
          correct: 1,
          explanation: 'Picking the earliest-ending compatible interval leaves the most room for future intervals. Picking the earliest-starting might leave a long interval that blocks many others. This is the classic proof of the greedy choice property for interval scheduling.',
        },
        {
          question: 'When does a greedy algorithm FAIL to give the optimal solution?',
          options: [
            'When the input is large',
            'When the local optimal choice does not lead to the global optimal (no greedy choice property)',
            'When the problem involves sorting',
            'When the input has negative numbers',
          ],
          correct: 1,
          explanation: 'Greedy fails when making the locally best choice commits you to a worse global outcome. Classic example: with coins [1, 3, 4] and target 6, greedy picks 4+1+1=3 coins but optimal is 3+3=2 coins. DP handles this correctly.',
        },
        {
          question: 'What is the key insight in the Jump Game greedy solution?',
          options: [
            'Always jump the maximum distance',
            'Track the farthest index reachable — if current index exceeds it, you are stuck',
            'Use BFS to explore all jump paths',
            'Sort the array first',
          ],
          correct: 1,
          explanation: 'As you iterate, maintain maxReach = the farthest index reachable so far. If you ever encounter index i > maxReach, no combination of jumps can get you there. This greedy scan is O(n) versus O(2^n) backtracking.',
        },
      ],
    },
    {
      id: 'dsa-12',
      title: 'Advanced Data Structures',
      duration: '45 min',
      sections: [
        {
          type: 'text',
          content: 'Beyond arrays and hash maps, a handful of specialized data structures unlock new categories of problems. Heaps solve "top K" problems efficiently. Tries speed up prefix searches. Union-Find tracks connected components in near O(1). Segment trees enable range queries in O(log n). Knowing when to reach for each of these is a mark of a strong algorithmic thinker.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Heap (Priority Queue)',
          content: `// A min-heap gives O(log n) insert and O(1) access to minimum
// JavaScript has no built-in heap — implement or simulate

// Simulating with sorted array (easy but not O(log n)):
class MinHeap {
  constructor() { this.data = []; }
  push(val) {
    this.data.push(val);
    this.data.sort((a, b) => a - b); // O(n log n) — good enough for small n
  }
  pop() { return this.data.shift(); }
  peek() { return this.data[0]; }
  size() { return this.data.length; }
}

// Top K Frequent Elements — classic heap problem
function topKFrequent(nums, k) {
  const freq = new Map();
  for (const n of nums) freq.set(n, (freq.get(n) ?? 0) + 1);
  // Sort by frequency descending and take top k
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([val]) => val);
}
console.log(topKFrequent([1,1,1,2,2,3], 2)); // [1, 2]

// K Closest Points to Origin
function kClosest(points, k) {
  return points
    .sort((a, b) => (a[0]**2 + a[1]**2) - (b[0]**2 + b[1]**2))
    .slice(0, k);
}`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Trie (Prefix Tree)',
          content: `// Trie: tree where each path from root to node represents a prefix
// Use for: autocomplete, spell check, word search

class TrieNode {
  constructor() {
    this.children = {};
    this.isEnd = false;
  }
}

class Trie {
  constructor() { this.root = new TrieNode(); }

  insert(word) {
    let node = this.root;
    for (const c of word) {
      if (!node.children[c]) node.children[c] = new TrieNode();
      node = node.children[c];
    }
    node.isEnd = true;
  }

  search(word) {
    let node = this.root;
    for (const c of word) {
      if (!node.children[c]) return false;
      node = node.children[c];
    }
    return node.isEnd;
  }

  startsWith(prefix) {
    let node = this.root;
    for (const c of prefix) {
      if (!node.children[c]) return false;
      node = node.children[c];
    }
    return true; // prefix exists
  }
}

const trie = new Trie();
trie.insert('apple');
console.log(trie.search('apple'));    // true
console.log(trie.search('app'));      // false (not inserted as word)
console.log(trie.startsWith('app'));  // true`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Union-Find (Disjoint Set Union)',
          content: `// Union-Find: tracks which elements are in the same connected component
// Operations: find(x) → root of x's component, union(x,y) → merge components

class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = new Array(n).fill(0);
  }

  find(x) {
    if (this.parent[x] !== x)
      this.parent[x] = this.find(this.parent[x]); // path compression
    return this.parent[x];
  }

  union(x, y) {
    const [px, py] = [this.find(x), this.find(y)];
    if (px === py) return false; // already connected
    // Union by rank
    if (this.rank[px] < this.rank[py]) this.parent[px] = py;
    else if (this.rank[px] > this.rank[py]) this.parent[py] = px;
    else { this.parent[py] = px; this.rank[px]++; }
    return true;
  }

  connected(x, y) { return this.find(x) === this.find(y); }
}

// Count connected components in a graph
function countComponents(n, edges) {
  const uf = new UnionFind(n);
  let components = n;
  for (const [u, v] of edges)
    if (uf.union(u, v)) components--;
  return components;
}
console.log(countComponents(5, [[0,1],[1,2],[3,4]])); // 2`,
        },
        {
          type: 'keypoints',
          title: 'Advanced Data Structures Essentials',
          content: '',
          items: [
            'Heap (priority queue): O(log n) insert, O(1) peek min/max. Use for Top K, scheduling, Dijkstra',
            'Trie: O(m) insert/search where m = word length. Use for prefix matching, autocomplete',
            'Union-Find: near O(1) amortized for union and find with path compression + rank. Use for connectivity',
            'Segment Tree: O(log n) range queries and updates. Use for range sum/min/max with updates',
            'Monotonic Deque: O(n) sliding window maximum/minimum problems',
          ],
        },
      ],
      exercises: [
        {
          id: 'dsa-12-ex1',
          type: 'coding',
          title: 'Top K Frequent Elements',
          description: `Write a function topKFrequent(nums, k) that returns the k most frequent elements in any order.

Examples:
• topKFrequent([1,1,1,2,2,3], 2) → [1,2]
• topKFrequent([1], 1)           → [1]`,
          starterCode: `function topKFrequent(nums, k) {
  // 1. Build frequency map
  // 2. Sort entries by frequency descending
  // 3. Take top k values
}`,
          solution: `function topKFrequent(nums, k) {
  const freq = new Map();
  for (const n of nums) freq.set(n, (freq.get(n) ?? 0) + 1);
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([val]) => val);
}`,
          testCases: [
            { input: [[1,1,1,2,2,3], 2], expected: [1,2] },
            { input: [[1], 1], expected: [1] },
          ],
          hints: [
            'Build a frequency Map first.',
            'Convert to entries array, sort by count descending, slice first k, map to values.',
          ],
        },
        {
          id: 'dsa-12-ex2',
          type: 'coding',
          title: 'Implement Trie Search',
          description: `Write a function trieSearch(words, query) that takes an array of words to insert into a Trie, then checks if the query string exists as a complete word.

Examples:
• trieSearch(['apple','app','application'], 'app')   → true
• trieSearch(['apple','app','application'], 'apply') → false`,
          starterCode: `function trieSearch(words, query) {
  // Build a simple trie using nested objects
  const root = {};
  for (const word of words) {
    let node = root;
    for (const c of word) {
      if (!node[c]) node[c] = {};
      node = node[c];
    }
    node['#'] = true; // end marker
  }
  // Search for query
  let node = root;
  for (const c of query) {
    if (!node[c]) return false;
    node = node[c];
  }
  return node['#'] === true;
}`,
          solution: `function trieSearch(words, query) {
  const root = {};
  for (const word of words) {
    let node = root;
    for (const c of word) {
      if (!node[c]) node[c] = {};
      node = node[c];
    }
    node['#'] = true;
  }
  let node = root;
  for (const c of query) {
    if (!node[c]) return false;
    node = node[c];
  }
  return node['#'] === true;
}`,
          testCases: [
            { input: [['apple','app','application'], 'app'], expected: true },
            { input: [['apple','app','application'], 'apply'], expected: false },
            { input: [['hello'], 'hell'], expected: false },
          ],
          hints: [
            'Use nested objects as trie nodes. root = {}.',
            'Mark end of word with a special key like "#".',
            'Search returns true only if you reach the end of query AND the end marker exists.',
          ],
        },
      ],
      quiz: [
        {
          question: 'Which data structure is best for finding the K smallest elements from a stream of numbers?',
          options: ['Array with linear scan', 'Max-heap of size K', 'Set', 'Stack'],
          correct: 1,
          explanation: 'Maintain a max-heap of size K. For each new number, add it to the heap. If the heap exceeds size K, remove the maximum. The K smallest numbers are always in the heap. This gives O(n log k) time.',
        },
        {
          question: 'What is the time complexity of Trie insert and search for a word of length m?',
          options: ['O(n) where n is number of words', 'O(m)', 'O(m log m)', 'O(1)'],
          correct: 1,
          explanation: 'Trie insert and search both traverse one node per character of the word. For a word of length m, both operations are O(m) — independent of how many other words are stored in the trie.',
        },
        {
          question: 'What does Union-Find\'s "path compression" optimization do?',
          options: [
            'Compresses the data stored in each node',
            'Makes all nodes on the path point directly to the root during find()',
            'Merges two components into one node',
            'Reduces the number of elements',
          ],
          correct: 1,
          explanation: 'During find(x), path compression makes every node on the path from x to the root point directly to the root. Future find() calls on those nodes become O(1). Combined with union by rank, this gives near O(1) amortized operations.',
        },
      ],
    },
  ],
};
