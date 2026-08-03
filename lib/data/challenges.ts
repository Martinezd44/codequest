import type { Challenge } from '../types';

export const challenges: Challenge[] = [
  {
    id: 'c1',
    title: 'Two Sum',
    difficulty: 'Easy',
    categories: ['Arrays', 'Hash Map'],
    description: `Given an array of integers \`nums\` and an integer \`target\`, return the indices of the two numbers that add up to \`target\`.

You may assume each input has exactly one solution, and you may not use the same element twice.

Return the answer in any order.`,
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'nums[0] + nums[1] = 2 + 7 = 9' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]' },
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      'Exactly one valid answer exists.',
    ],
    starterCode: `function twoSum(nums, target) {
  // Your solution here
}`,
    solution: `function twoSum(nums, target) {
  const map = new Map(); // value -> index
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
}`,
    testCases: [
      { input: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { input: [[3, 2, 4], 6], expected: [1, 2] },
      { input: [[3, 3], 6], expected: [0, 1] },
    ],
    hints: [
      'What if you store each number you\'ve seen so far?',
      'For each number, check if (target - number) has been seen before.',
      'A hash map lets you check in O(1) time.',
    ],
    approach: 'Use a hash map to store each number and its index as you iterate. For each number, check if its complement (target - num) already exists in the map. This gives O(n) time vs O(n²) brute force.',
  },
  {
    id: 'c2',
    title: 'Valid Palindrome',
    difficulty: 'Easy',
    categories: ['Strings', 'Two Pointers'],
    description: `A phrase is a palindrome if, after converting all uppercase letters to lowercase and removing all non-alphanumeric characters, it reads the same forward and backward.

Given a string \`s\`, return \`true\` if it is a palindrome, or \`false\` otherwise.`,
    examples: [
      { input: 's = "A man, a plan, a canal: Panama"', output: 'true', explanation: '"amanaplanacanalpanama" is a palindrome.' },
      { input: 's = "race a car"', output: 'false', explanation: '"raceacar" is not a palindrome.' },
    ],
    constraints: [
      '1 <= s.length <= 2 * 10^5',
      's consists only of printable ASCII characters.',
    ],
    starterCode: `function isPalindrome(s) {
  // Your solution here
}`,
    solution: `function isPalindrome(s) {
  const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  let left = 0, right = cleaned.length - 1;
  while (left < right) {
    if (cleaned[left] !== cleaned[right]) return false;
    left++;
    right--;
  }
  return true;
}`,
    testCases: [
      { input: ['A man, a plan, a canal: Panama'], expected: true },
      { input: ['race a car'], expected: false },
      { input: [' '], expected: true },
    ],
    hints: [
      'First, clean the string: lowercase and remove non-alphanumeric.',
      'Then use two pointers from both ends, moving inward.',
    ],
    approach: 'Clean the string (lowercase + remove non-alphanumeric), then use two pointers starting from both ends. Move inward comparing characters — if any differ, it\'s not a palindrome.',
  },
  {
    id: 'c3',
    title: 'FizzBuzz',
    difficulty: 'Easy',
    categories: ['Math', 'Strings'],
    description: `Given an integer \`n\`, return a string array where:
- \`answer[i] == "FizzBuzz"\` if \`i\` is divisible by 3 and 5.
- \`answer[i] == "Fizz"\` if \`i\` is divisible by 3.
- \`answer[i] == "Buzz"\` if \`i\` is divisible by 5.
- \`answer[i] == i\` (as a string) otherwise.

Return results for integers 1 through n.`,
    examples: [
      { input: 'n = 5', output: '["1","2","Fizz","4","Buzz"]' },
      { input: 'n = 15', output: '["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]' },
    ],
    constraints: ['1 <= n <= 10^4'],
    starterCode: `function fizzBuzz(n) {
  // Your solution here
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
      { input: [3], expected: ['1', '2', 'Fizz'] },
    ],
    hints: [
      'Check divisible by 15 FIRST (both 3 and 5), then 3, then 5.',
      'Use the modulo operator % to check divisibility.',
    ],
    approach: 'Iterate 1 to n. Check divisibility by 15 first (otherwise FizzBuzz cases get caught by the 3 or 5 checks first). Use % (modulo) operator.',
  },
  {
    id: 'c4',
    title: 'Reverse String',
    difficulty: 'Easy',
    categories: ['Strings', 'Two Pointers'],
    description: `Write a function that reverses a string. The input is given as an array of characters \`s\`.

You must do this by modifying the input array in-place with O(1) extra memory, then return the array.`,
    examples: [
      { input: 's = ["h","e","l","l","o"]', output: '["o","l","l","e","h"]' },
      { input: 's = ["H","a","n","n","a","h"]', output: '["h","a","n","n","a","H"]' },
    ],
    constraints: ['1 <= s.length <= 10^5', 's[i] is a printable ASCII character.'],
    starterCode: `function reverseString(s) {
  // Modify s in-place, then return it
  return s;
}`,
    solution: `function reverseString(s) {
  let left = 0, right = s.length - 1;
  while (left < right) {
    [s[left], s[right]] = [s[right], s[left]]; // swap
    left++;
    right--;
  }
  return s;
}`,
    testCases: [
      { input: [['h', 'e', 'l', 'l', 'o']], expected: ['o', 'l', 'l', 'e', 'h'] },
      { input: [['H', 'a', 'n', 'n', 'a', 'h']], expected: ['h', 'a', 'n', 'n', 'a', 'H'] },
    ],
    hints: [
      'Use two pointers: one at the start, one at the end.',
      'Swap the characters at both pointers, then move them inward.',
    ],
    approach: 'Two pointers from both ends. Swap characters, move pointers inward. Stop when they meet in the middle. O(n) time, O(1) space.',
  },
  {
    id: 'c5',
    title: 'Maximum Subarray',
    difficulty: 'Medium',
    categories: ['Arrays', 'Dynamic Programming'],
    description: `Given an integer array \`nums\`, find the subarray with the largest sum, and return its sum.`,
    examples: [
      { input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', explanation: 'The subarray [4,-1,2,1] has the largest sum = 6.' },
      { input: 'nums = [1]', output: '1' },
      { input: 'nums = [5,4,-1,7,8]', output: '23' },
    ],
    constraints: ['1 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    starterCode: `function maxSubArray(nums) {
  // Your solution here
}`,
    solution: `function maxSubArray(nums) {
  let maxSum = nums[0];
  let currentSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    // Either extend current subarray or start a new one
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
}`,
    testCases: [
      { input: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6 },
      { input: [[1]], expected: 1 },
      { input: [[5, 4, -1, 7, 8]], expected: 23 },
    ],
    hints: [
      'This is Kadane\'s Algorithm — a classic DP problem.',
      'At each index, decide: should I extend the previous subarray, or start fresh?',
      'Keep track of the current subarray sum and the global maximum.',
    ],
    approach: 'Kadane\'s Algorithm: at each element, the maximum subarray ending here is either just this element (start fresh) or current element + previous subarray sum (extend). Track the global max. O(n) time, O(1) space.',
  },
  {
    id: 'c6',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    categories: ['Stack', 'Strings'],
    description: `Given a string \`s\` containing just the characters \`(\`, \`)\`, \`{\`, \`}\`, \`[\` and \`]\`, determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket.`,
    examples: [
      { input: 's = "()"', output: 'true' },
      { input: 's = "()[]{}"', output: 'true' },
      { input: 's = "(]"', output: 'false' },
    ],
    constraints: ['1 <= s.length <= 10^4', 's consists of parentheses only.'],
    starterCode: `function isValid(s) {
  // Your solution here
}`,
    solution: `function isValid(s) {
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };

  for (const char of s) {
    if (!map[char]) {
      stack.push(char); // opening bracket
    } else {
      if (stack.pop() !== map[char]) return false; // wrong closing bracket
    }
  }

  return stack.length === 0; // all brackets matched
}`,
    testCases: [
      { input: ['()'], expected: true },
      { input: ['()[]{}'], expected: true },
      { input: ['(]'], expected: false },
      { input: ['([)]'], expected: false },
      { input: ['{[]}'], expected: true },
    ],
    hints: [
      'Think about using a stack data structure.',
      'Push opening brackets onto the stack.',
      'When you see a closing bracket, pop from the stack and check if it matches.',
    ],
    approach: 'Use a stack. Push opening brackets. When a closing bracket is encountered, pop the stack and verify it matches. If not, return false. At the end, stack must be empty.',
  },
  {
    id: 'c7',
    title: 'Best Time to Buy and Sell Stock',
    difficulty: 'Easy',
    categories: ['Arrays', 'Sliding Window'],
    description: `You are given an array \`prices\` where \`prices[i]\` is the price of a given stock on the \`i\`th day.

You want to maximize your profit by choosing a single day to buy and a single day in the future to sell.

Return the maximum profit you can achieve. If no profit is possible, return 0.`,
    examples: [
      { input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: 'Buy on day 2 (price=1), sell on day 5 (price=6). Profit = 6-1 = 5.' },
      { input: 'prices = [7,6,4,3,1]', output: '0', explanation: 'No profitable transaction is possible.' },
    ],
    constraints: ['1 <= prices.length <= 10^5', '0 <= prices[i] <= 10^4'],
    starterCode: `function maxProfit(prices) {
  // Your solution here
}`,
    solution: `function maxProfit(prices) {
  let minPrice = Infinity;
  let maxProfit = 0;

  for (const price of prices) {
    if (price < minPrice) {
      minPrice = price; // found a better day to buy
    } else {
      maxProfit = Math.max(maxProfit, price - minPrice);
    }
  }

  return maxProfit;
}`,
    testCases: [
      { input: [[7, 1, 5, 3, 6, 4]], expected: 5 },
      { input: [[7, 6, 4, 3, 1]], expected: 0 },
    ],
    hints: [
      'Track the minimum price seen so far.',
      'At each day, calculate profit if you sold today (price - minPrice).',
      'Track the maximum profit across all days.',
    ],
    approach: 'Single pass: track the minimum price seen so far. For each price, compute potential profit (price - minBuyPrice) and update the global max. O(n) time, O(1) space.',
  },
  {
    id: 'c8',
    title: 'Climbing Stairs',
    difficulty: 'Easy',
    categories: ['Dynamic Programming', 'Math'],
    description: `You are climbing a staircase. It takes \`n\` steps to reach the top.

Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?`,
    examples: [
      { input: 'n = 2', output: '2', explanation: '1+1 or 2. Two ways.' },
      { input: 'n = 3', output: '3', explanation: '1+1+1, 1+2, or 2+1. Three ways.' },
    ],
    constraints: ['1 <= n <= 45'],
    starterCode: `function climbStairs(n) {
  // Your solution here
}`,
    solution: `function climbStairs(n) {
  if (n <= 2) return n;
  let prev = 1, curr = 2;
  for (let i = 3; i <= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }
  return curr;
}`,
    testCases: [
      { input: [2], expected: 2 },
      { input: [3], expected: 3 },
      { input: [5], expected: 8 },
    ],
    hints: [
      'Notice: ways(n) = ways(n-1) + ways(n-2). It\'s Fibonacci!',
      'To reach step n, you came from step n-1 (1 step) or n-2 (2 steps).',
    ],
    approach: 'This is Fibonacci. ways(n) = ways(n-1) + ways(n-2). Use two variables to track the last two values — no need for an array. O(n) time, O(1) space.',
  },
  {
    id: 'c9',
    title: 'Linked List Cycle',
    difficulty: 'Easy',
    categories: ['Linked List', 'Two Pointers'],
    description: `Given \`head\`, the head of a linked list, determine if the linked list has a cycle in it.

Return \`true\` if there is a cycle in the linked list, otherwise return \`false\`.`,
    examples: [
      { input: 'head = [3,2,0,-4], pos = 1', output: 'true', explanation: 'Tail connects to node at index 1.' },
      { input: 'head = [1,2], pos = 0', output: 'true' },
      { input: 'head = [1], pos = -1', output: 'false' },
    ],
    constraints: ['The number of nodes is in the range [0, 10^4]', 'Use O(1) memory.'],
    starterCode: `function hasCycle(head) {
  // head is a ListNode: { val: number, next: ListNode | null }
  // Your solution here
}`,
    solution: `function hasCycle(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true; // they met — cycle!
  }
  return false;
}`,
    testCases: [],
    hints: [
      'Floyd\'s Cycle Detection: use a slow pointer (1 step) and fast pointer (2 steps).',
      'If there\'s a cycle, the fast pointer will eventually lap the slow pointer.',
      'If fast reaches null, there\'s no cycle.',
    ],
    approach: 'Floyd\'s Tortoise and Hare: slow moves 1 step, fast moves 2. If they ever point to the same node, there\'s a cycle. If fast reaches null, no cycle. O(n) time, O(1) space.',
  },
  {
    id: 'c10',
    title: 'Number of Islands',
    difficulty: 'Medium',
    categories: ['Graph', 'BFS', 'DFS'],
    description: `Given an \`m x n\` 2D binary grid where \`'1'\` represents land and \`'0'\` represents water, return the number of islands.

An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.`,
    examples: [
      {
        input: 'grid = [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]',
        output: '1',
      },
      {
        input: 'grid = [["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]',
        output: '3',
      },
    ],
    constraints: ['m == grid.length', 'n == grid[i].length', '1 <= m, n <= 300'],
    starterCode: `function numIslands(grid) {
  // Your solution here
}`,
    solution: `function numIslands(grid) {
  if (!grid.length) return 0;
  let count = 0;

  function dfs(r, c) {
    if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] !== '1') return;
    grid[r][c] = '0'; // mark as visited
    dfs(r + 1, c);
    dfs(r - 1, c);
    dfs(r, c + 1);
    dfs(r, c - 1);
  }

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      if (grid[r][c] === '1') {
        count++;
        dfs(r, c); // sink the island
      }
    }
  }

  return count;
}`,
    testCases: [
      {
        input: [[['1', '1', '1', '1', '0'], ['1', '1', '0', '1', '0'], ['1', '1', '0', '0', '0'], ['0', '0', '0', '0', '0']]],
        expected: 1,
      },
      {
        input: [[['1', '1', '0', '0', '0'], ['1', '1', '0', '0', '0'], ['0', '0', '1', '0', '0'], ['0', '0', '0', '1', '1']]],
        expected: 3,
      },
    ],
    hints: [
      'When you find a "1", increment the count and flood-fill (DFS/BFS) to mark the whole island.',
      'Mark visited cells as "0" to avoid counting them again.',
      'Four directions: up, down, left, right.',
    ],
    approach: 'Iterate over all cells. When you find land (\'1\'), increment island count, then DFS to sink all connected land by marking as \'0\'. O(m*n) time and space.',
  },
  {
    id: 'c11',
    title: 'Merge Two Sorted Lists',
    difficulty: 'Easy',
    categories: ['Linked List', 'Recursion'],
    description: `You are given the heads of two sorted linked lists \`list1\` and \`list2\`.

Merge the two lists into one sorted list and return the head of the merged linked list.`,
    examples: [
      { input: 'list1 = [1,2,4], list2 = [1,3,4]', output: '[1,1,2,3,4,4]' },
      { input: 'list1 = [], list2 = []', output: '[]' },
    ],
    constraints: ['The number of nodes in both lists is in the range [0, 50].'],
    starterCode: `function mergeTwoLists(list1, list2) {
  // ListNode: { val, next }
  // Your solution here
}`,
    solution: `function mergeTwoLists(list1, list2) {
  const dummy = { val: 0, next: null };
  let curr = dummy;

  while (list1 && list2) {
    if (list1.val <= list2.val) {
      curr.next = list1;
      list1 = list1.next;
    } else {
      curr.next = list2;
      list2 = list2.next;
    }
    curr = curr.next;
  }

  curr.next = list1 || list2; // attach remaining nodes
  return dummy.next;
}`,
    testCases: [],
    hints: [
      'Use a dummy head node to simplify edge cases.',
      'Compare the front of each list, attach the smaller one, advance that pointer.',
      'At the end, attach whichever list still has nodes.',
    ],
    approach: 'Use a dummy head to avoid special-casing the head. Compare the two current nodes, attach the smaller one, advance that list\'s pointer. O(n+m) time.',
  },
  {
    id: 'c12',
    title: 'Coin Change',
    difficulty: 'Medium',
    categories: ['Dynamic Programming'],
    description: `You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\`.

Return the fewest number of coins needed to make up that amount. If the amount cannot be made up, return -1.

You may assume you have an infinite number of each coin.`,
    examples: [
      { input: 'coins = [1,5,10,25], amount = 36', output: '3', explanation: '25 + 10 + 1 = 36' },
      { input: 'coins = [2], amount = 3', output: '-1' },
    ],
    constraints: ['1 <= coins.length <= 12', '1 <= coins[i] <= 2^31 - 1', '0 <= amount <= 10^4'],
    starterCode: `function coinChange(coins, amount) {
  // Your solution here
}`,
    solution: `function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0; // 0 coins to make amount 0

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
      { input: [[1], 0], expected: 0 },
    ],
    hints: [
      'Build up solutions for smaller amounts first (bottom-up DP).',
      'dp[i] = minimum coins to make amount i.',
      'For each coin and each amount >= coin: dp[i] = min(dp[i], dp[i - coin] + 1)',
    ],
    approach: 'Bottom-up DP. dp[0] = 0. For each coin, update dp[i] = min(dp[i], dp[i-coin] + 1). Classic unbounded knapsack pattern.',
  },
  {
    id: 'c13',
    title: 'Binary Search',
    difficulty: 'Easy',
    categories: ['Binary Search', 'Arrays'],
    description: `Given an array of integers \`nums\` sorted in ascending order, and an integer \`target\`, write a function to search for \`target\`. Return its index if found, or -1 if not.

You must write an algorithm with O(log n) runtime complexity.`,
    examples: [
      { input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4' },
      { input: 'nums = [-1,0,3,5,9,12], target = 2', output: '-1' },
    ],
    constraints: ['1 <= nums.length <= 10^4', 'All values in nums are unique.', 'nums is sorted in ascending order.'],
    starterCode: `function search(nums, target) {
  // Your solution here
}`,
    solution: `function search(nums, target) {
  let left = 0, right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    else if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }

  return -1;
}`,
    testCases: [
      { input: [[-1, 0, 3, 5, 9, 12], 9], expected: 4 },
      { input: [[-1, 0, 3, 5, 9, 12], 2], expected: -1 },
    ],
    hints: [
      'Keep track of left and right boundaries.',
      'Calculate mid = Math.floor((left + right) / 2).',
      'If target > mid value, search right half. If less, search left half.',
    ],
    approach: 'Classic binary search. Maintain left/right pointers. If mid matches, return. If target is larger, search right half; if smaller, left half. Cuts problem in half each iteration: O(log n).',
  },
  {
    id: 'c14',
    title: 'Longest Common Prefix',
    difficulty: 'Easy',
    categories: ['Strings'],
    description: `Write a function to find the longest common prefix string amongst an array of strings.

If there is no common prefix, return an empty string "".`,
    examples: [
      { input: 'strs = ["flower","flow","flight"]', output: '"fl"' },
      { input: 'strs = ["dog","racecar","car"]', output: '""', explanation: 'No common prefix.' },
    ],
    constraints: ['1 <= strs.length <= 200', '0 <= strs[i].length <= 200'],
    starterCode: `function longestCommonPrefix(strs) {
  // Your solution here
}`,
    solution: `function longestCommonPrefix(strs) {
  let prefix = strs[0];
  for (let i = 1; i < strs.length; i++) {
    while (!strs[i].startsWith(prefix)) {
      prefix = prefix.slice(0, -1); // shrink prefix by one
      if (!prefix) return '';
    }
  }
  return prefix;
}`,
    testCases: [
      { input: [['flower', 'flow', 'flight']], expected: 'fl' },
      { input: [['dog', 'racecar', 'car']], expected: '' },
      { input: [['interview', 'inter', 'internal']], expected: 'inter' },
    ],
    hints: [
      'Start with the first string as the prefix.',
      'For each subsequent string, shrink the prefix until it matches.',
    ],
    approach: 'Take the first string as the prefix. For each other string, shrink the prefix from the right until it\'s a prefix of that string. O(S) where S is the total number of characters.',
  },
  {
    id: 'c15',
    title: 'Product of Array Except Self',
    difficulty: 'Medium',
    categories: ['Arrays', 'Prefix Product'],
    description: `Given an integer array \`nums\`, return an array \`answer\` such that \`answer[i]\` is equal to the product of all elements of \`nums\` except \`nums[i]\`.

The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer.

You must write an algorithm that runs in O(n) time and without using the division operation.`,
    examples: [
      { input: 'nums = [1,2,3,4]', output: '[24,12,8,6]' },
      { input: 'nums = [-1,1,0,-3,3]', output: '[0,0,9,0,0]' },
    ],
    constraints: ['2 <= nums.length <= 10^5'],
    starterCode: `function productExceptSelf(nums) {
  // Your solution here
}`,
    solution: `function productExceptSelf(nums) {
  const n = nums.length;
  const result = new Array(n).fill(1);

  // Left pass: result[i] = product of all elements to the left
  let left = 1;
  for (let i = 0; i < n; i++) {
    result[i] = left;
    left *= nums[i];
  }

  // Right pass: multiply by product of all elements to the right
  let right = 1;
  for (let i = n - 1; i >= 0; i--) {
    result[i] *= right;
    right *= nums[i];
  }

  return result;
}`,
    testCases: [
      { input: [[1, 2, 3, 4]], expected: [24, 12, 8, 6] },
    ],
    hints: [
      'For each index i, the answer is: (product of left side) * (product of right side)',
      'Compute left products in one pass, right products in another.',
      'No division needed!',
    ],
    approach: 'Two passes: left pass stores product of everything to the left of each index. Right pass multiplies by everything to the right. O(n) time, O(1) extra space (output array doesn\'t count).',
  },
  {
    id: 'c16',
    title: 'Contains Duplicate',
    difficulty: 'Easy',
    categories: ['Arrays', 'Hash Set'],
    description: `Given an integer array \`nums\`, return \`true\` if any value appears at least twice in the array, and \`false\` if every element is distinct.`,
    examples: [
      { input: 'nums = [1,2,3,1]', output: 'true', explanation: '1 appears twice.' },
      { input: 'nums = [1,2,3,4]', output: 'false' },
    ],
    constraints: ['1 <= nums.length <= 10^5', '-10^9 <= nums[i] <= 10^9'],
    starterCode: `function containsDuplicate(nums) {
  // Your solution here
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
      { input: [[1, 2, 3, 1]], expected: true },
      { input: [[1, 2, 3, 4]], expected: false },
      { input: [[1, 1, 1, 3, 3, 4, 3, 2, 4, 2]], expected: true },
      { input: [[7]], expected: false },
    ],
    hints: [
      'A Set only stores unique values — what happens when you try to add a duplicate?',
      'Check .has() before you .add() and you can return early.',
    ],
    approach: 'Walk the array once, storing each value in a Set. If a value is already in the Set, you found a duplicate. O(n) time, O(n) space. (Alternative: sort first and compare neighbors — O(n log n) time, O(1) space.)',
  },
  {
    id: 'c17',
    title: 'Valid Anagram',
    difficulty: 'Easy',
    categories: ['Strings', 'Hash Map'],
    description: `Given two strings \`s\` and \`t\`, return \`true\` if \`t\` is an anagram of \`s\`, and \`false\` otherwise.

An anagram is a word formed by rearranging the letters of another word, using all the original letters exactly once.`,
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: 'true' },
      { input: 's = "rat", t = "car"', output: 'false' },
    ],
    constraints: ['1 <= s.length, t.length <= 5 * 10^4', 's and t consist of lowercase English letters'],
    starterCode: `function isAnagram(s, t) {
  // Your solution here
}`,
    solution: `function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const count = {};
  for (const ch of s) count[ch] = (count[ch] ?? 0) + 1;
  for (const ch of t) {
    if (!count[ch]) return false;
    count[ch]--;
  }
  return true;
}`,
    testCases: [
      { input: ['anagram', 'nagaram'], expected: true },
      { input: ['rat', 'car'], expected: false },
      { input: ['a', 'ab'], expected: false },
      { input: ['listen', 'silent'], expected: true },
    ],
    hints: [
      'If the lengths differ, they can\'t be anagrams — check that first.',
      'Count each character in s, then subtract counts while walking t.',
      'If any count goes below zero (or a char is missing), return false.',
    ],
    approach: 'Count character frequencies of s in a map, then decrement for each character of t. If any character is missing or over-used, it\'s not an anagram. O(n) time, O(1) space (at most 26 keys).',
  },
  {
    id: 'c18',
    title: 'Move Zeroes',
    difficulty: 'Easy',
    categories: ['Arrays', 'Two Pointers'],
    description: `Given an integer array \`nums\`, move all \`0\`'s to the end of it while maintaining the relative order of the non-zero elements.

Note: you must do this in-place — modify and return the same array without making a copy.`,
    examples: [
      { input: 'nums = [0,1,0,3,12]', output: '[1,3,12,0,0]' },
      { input: 'nums = [0]', output: '[0]' },
    ],
    constraints: ['1 <= nums.length <= 10^4', '-2^31 <= nums[i] <= 2^31 - 1'],
    starterCode: `function moveZeroes(nums) {
  // Modify nums in-place, then return it
  return nums;
}`,
    solution: `function moveZeroes(nums) {
  let insertPos = 0;
  // First pass: copy every non-zero forward
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      nums[insertPos] = nums[i];
      insertPos++;
    }
  }
  // Second pass: fill the rest with zeroes
  while (insertPos < nums.length) {
    nums[insertPos] = 0;
    insertPos++;
  }
  return nums;
}`,
    testCases: [
      { input: [[0, 1, 0, 3, 12]], expected: [1, 3, 12, 0, 0] },
      { input: [[0]], expected: [0] },
      { input: [[1, 2, 3]], expected: [1, 2, 3] },
      { input: [[0, 0, 1]], expected: [1, 0, 0] },
    ],
    hints: [
      'Keep a pointer to where the next non-zero element should go.',
      'Copy each non-zero element forward to that pointer, then advance it.',
      'After all non-zeroes are placed, everything after the pointer becomes 0.',
    ],
    approach: 'Two-pointer technique: one pointer scans the array, the other marks where the next non-zero value belongs. Copy non-zeroes forward, then fill the tail with zeroes. O(n) time, O(1) space.',
  },
  {
    id: 'c19',
    title: 'Roman to Integer',
    difficulty: 'Easy',
    categories: ['Strings', 'Hash Map'],
    description: `Roman numerals are represented by seven symbols: I=1, V=5, X=10, L=50, C=100, D=500, M=1000.

Normally symbols are written largest to smallest and simply added. But when a smaller symbol appears BEFORE a larger one, it is subtracted (IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900).

Given a roman numeral string \`s\`, convert it to an integer.`,
    examples: [
      { input: 's = "III"', output: '3' },
      { input: 's = "LVIII"', output: '58', explanation: 'L = 50, V = 5, III = 3.' },
      { input: 's = "MCMXCIV"', output: '1994', explanation: 'M = 1000, CM = 900, XC = 90, IV = 4.' },
    ],
    constraints: ['1 <= s.length <= 15', 's contains only the characters I, V, X, L, C, D, M', 's is a valid roman numeral in [1, 3999]'],
    starterCode: `function romanToInt(s) {
  // Your solution here
}`,
    solution: `function romanToInt(s) {
  const values = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const cur = values[s[i]];
    const next = values[s[i + 1]] ?? 0;
    // If a smaller value comes before a larger one, subtract it
    if (cur < next) total -= cur;
    else total += cur;
  }
  return total;
}`,
    testCases: [
      { input: ['III'], expected: 3 },
      { input: ['LVIII'], expected: 58 },
      { input: ['MCMXCIV'], expected: 1994 },
      { input: ['IX'], expected: 9 },
    ],
    hints: [
      'Map each symbol to its value first.',
      'Compare each symbol with the NEXT one: if current < next, subtract it instead of adding.',
      'IV = -1 + 5 = 4. That one rule handles all six subtraction cases.',
    ],
    approach: 'Walk the string once. If the current symbol\'s value is less than the next symbol\'s value, subtract it from the total; otherwise add it. O(n) time, O(1) space.',
  },
  {
    id: 'c20',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    categories: ['Strings', 'Sliding Window'],
    description: `Given a string \`s\`, find the length of the longest substring without repeating characters.

A substring is a contiguous sequence of characters within the string.`,
    examples: [
      { input: 's = "abcabcbb"', output: '3', explanation: 'The answer is "abc", with length 3.' },
      { input: 's = "bbbbb"', output: '1', explanation: 'The answer is "b".' },
      { input: 's = "pwwkew"', output: '3', explanation: 'The answer is "wke". "pwke" is a subsequence, not a substring.' },
    ],
    constraints: ['0 <= s.length <= 5 * 10^4', 's consists of English letters, digits, symbols and spaces'],
    starterCode: `function lengthOfLongestSubstring(s) {
  // Your solution here
}`,
    solution: `function lengthOfLongestSubstring(s) {
  const seen = new Set();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    // Shrink the window until the new char is unique
    while (seen.has(s[right])) {
      seen.delete(s[left]);
      left++;
    }
    seen.add(s[right]);
    best = Math.max(best, right - left + 1);
  }
  return best;
}`,
    testCases: [
      { input: ['abcabcbb'], expected: 3 },
      { input: ['bbbbb'], expected: 1 },
      { input: ['pwwkew'], expected: 3 },
      { input: [''], expected: 0 },
      { input: ['dvdf'], expected: 3 },
    ],
    hints: [
      'Use a sliding window: two pointers marking the current substring.',
      'Track characters in the window with a Set.',
      'When you hit a repeat, shrink the window from the left until the repeat is gone.',
    ],
    approach: 'Classic sliding window. Expand the right edge one character at a time; when a duplicate enters the window, move the left edge forward until the window is unique again. Each character is added and removed at most once → O(n) time, O(min(n, alphabet)) space.',
  },
];

export function getChallengeById(id: string): Challenge | undefined {
  return challenges.find(c => c.id === id);
}
