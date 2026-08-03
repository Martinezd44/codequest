import type { Topic } from '../../types';
import { competitiveProgrammingExtraLessons } from './competitive-programming-expanded';

export const competitiveProgrammingTopic: Topic = {
  id: 'competitive-programming',
  title: 'Competitive Programming',
  description: 'Master the advanced algorithmic techniques used in coding contests — greedy, backtracking, bit tricks, and range queries.',
  icon: '🏆',
  color: 'bg-amber-500/10',
  textColor: 'text-amber-400',
  borderColor: 'border-amber-500/30',
  difficulty: 'Advanced',
  tags: ['Algorithms', 'Contests', 'Problem Solving', 'Graphs', 'Union-Find', 'Number Theory', 'Binary Search', 'Strategy'],
  lessons: [
    // ── LESSON 1: GREEDY ALGORITHMS ──────────────────────────────────────────
    {
      id: 'cp-1',
      title: 'Greedy Algorithms',
      duration: '35 min',
      sections: [
        {
          type: 'text',
          content: 'A greedy algorithm makes the locally optimal choice at each step, hoping that a sequence of local optima leads to a global optimum. Greedy algorithms are fast — usually O(n log n) or O(n) — but they only work when the problem has the "greedy choice property": making the best local choice never prevents reaching the global optimum.',
        },
        {
          type: 'tip',
          content: 'Proving a greedy works: use an "exchange argument". Assume an optimal solution differs from the greedy. Show that swapping one choice to match the greedy cannot make things worse. This proves greedy ≥ optimal, so greedy IS optimal.',
        },
        {
          type: 'code',
          language: 'python',
          title: 'Classic #1 — Activity Selection (Interval Scheduling)',
          content: `# Given N activities with start and end times,
# find the maximum number of non-overlapping activities you can attend.

# Greedy insight: always pick the activity that ends EARLIEST.
# It leaves the most room for future activities.

def activity_selection(activities):
    # Sort by end time
    activities.sort(key=lambda x: x[1])

    count = 1
    last_end = activities[0][1]

    for start, end in activities[1:]:
        if start >= last_end:   # no overlap
            count += 1
            last_end = end

    return count

activities = [(1, 4), (3, 5), (0, 6), (5, 7), (3, 9), (5, 9), (6, 10), (8, 11)]
print(activity_selection(activities))  # 4
# Chosen: (1,4), (5,7), (8,11) ... actually (1,4),(3,5),(5,7),(8,11)
# Sorting by end: (1,4),(3,5),(0,6),(5,7)... picks (1,4),(3,5),(5,7),(8,11)`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Classic #2 — Fractional Knapsack',
          content: `# Given items with weights and values and a knapsack capacity W,
# maximize total value. You CAN take fractions of items.
# (This makes greedy work — whole knapsack problem requires DP)

def fractional_knapsack(items, W):
    # Sort by value/weight ratio descending
    items.sort(key=lambda x: x[1] / x[0], reverse=True)

    total_value = 0
    for weight, value in items:
        if W <= 0:
            break
        take = min(weight, W)
        total_value += take * (value / weight)
        W -= take

    return total_value

# (weight, value)
items = [(10, 60), (20, 100), (30, 120)]
print(fractional_knapsack(items, 50))  # 240.0
# Takes all of item 1 (60), all of item 2 (100), 20/30 of item 3 (80) = 240`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Classic #3 — Jump Game (Can you reach the end?)',
          content: `# Given an array where each element is the max jump length from that index,
# determine if you can reach the last index.

def can_jump(nums):
    max_reach = 0
    for i, jump in enumerate(nums):
        if i > max_reach:       # we can't reach index i
            return False
        max_reach = max(max_reach, i + jump)
    return True

print(can_jump([2, 3, 1, 1, 4]))  # True
print(can_jump([3, 2, 1, 0, 4]))  # False

# Variant: minimum number of jumps to reach the end
def min_jumps(nums):
    jumps = 0
    current_end = 0
    farthest = 0
    for i in range(len(nums) - 1):
        farthest = max(farthest, i + nums[i])
        if i == current_end:    # must jump now
            jumps += 1
            current_end = farthest
    return jumps

print(min_jumps([2, 3, 1, 1, 4]))  # 2`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Classic #4 — Meeting Rooms II (Min rooms needed)',
          content: `import heapq

# Given meeting intervals, find the minimum number of conference rooms needed.
# Greedy: use a min-heap tracking end times of ongoing meetings.

def min_meeting_rooms(intervals):
    intervals.sort()          # sort by start time
    heap = []                 # min-heap of end times

    for start, end in intervals:
        if heap and heap[0] <= start:
            heapq.heapreplace(heap, end)  # reuse this room
        else:
            heapq.heappush(heap, end)     # need a new room

    return len(heap)

meetings = [(0, 30), (5, 10), (15, 20)]
print(min_meeting_rooms(meetings))  # 2`,
        },
        {
          type: 'keypoints',
          content: '',
          title: 'When to use Greedy',
          items: [
            'Sorting + one pass is usually the pattern: sort by some criteria, then greedily pick',
            'Interval problems: sort by end time (scheduling) or start time (merging)',
            'Greedy works when a locally best choice never blocks a globally better choice — prove this with exchange argument',
            'If greedy fails on small examples, switch to Dynamic Programming',
            'Common greedy problems: coin change (canonical coins), Huffman encoding, Dijkstra, Prim\'s MST',
          ],
        },
      ],
      exercises: [
        {
          id: 'cp-1-ex1',
          title: 'Assign Cookies',
          description: 'You have children with greed factors g[] and cookies with sizes s[]. A cookie satisfies child i if s[j] >= g[i]. Find the maximum number of content children.',
          type: 'coding',
          starterCode: `function findContentChildren(g, s) {
  // Sort both arrays, greedily assign smallest sufficient cookie
}`,
          solution: `function findContentChildren(g, s) {
  g.sort((a, b) => a - b);
  s.sort((a, b) => a - b);
  let child = 0, cookie = 0;
  while (child < g.length && cookie < s.length) {
    if (s[cookie] >= g[child]) child++;
    cookie++;
  }
  return child;
}`,
          testCases: [
            { input: [[1, 2, 3], [1, 1]], expected: 1 },
            { input: [[1, 2], [1, 2, 3]], expected: 2 },
            { input: [[10, 9, 8, 7], [5, 6, 7, 8]], expected: 2 },
          ],
          hints: ['Sort both arrays ascending', 'Use two pointers — only advance the child pointer when satisfied'],
        },
        {
          id: 'cp-1-ex2',
          title: 'Gas Station',
          description: 'Given gas[] and cost[] arrays for N stations in a circle, find the starting index from which you can complete the circuit. Return -1 if impossible.',
          type: 'coding',
          starterCode: `function canCompleteCircuit(gas, cost) {
  // Greedy: if total gas >= total cost, a solution exists
  // The start is the point after the lowest prefix sum
}`,
          solution: `function canCompleteCircuit(gas, cost) {
  let total = 0, tank = 0, start = 0;
  for (let i = 0; i < gas.length; i++) {
    const diff = gas[i] - cost[i];
    total += diff;
    tank += diff;
    if (tank < 0) { start = i + 1; tank = 0; }
  }
  return total >= 0 ? start : -1;
}`,
          testCases: [
            { input: [[1, 2, 3, 4, 5], [3, 4, 5, 1, 2]], expected: 3 },
            { input: [[2, 3, 4], [3, 4, 3]], expected: -1 },
          ],
          hints: ['If sum of (gas - cost) >= 0, a solution always exists', 'Reset start to i+1 whenever tank goes negative'],
        },
      ],
      quiz: [
        {
          type: 'multiple_choice',
          question: 'Why does greedy work for Activity Selection (picking by earliest end time) but NOT for 0/1 Knapsack?',
          options: [
            'Greedy is always slower than DP',
            'Activity Selection has the greedy choice property — picking earliest-end never blocks a better future choice. 0/1 Knapsack does not — skipping a high-ratio item might leave you unable to fill capacity optimally.',
            'Activity Selection uses sorting but Knapsack does not',
            'Greedy cannot handle weights',
          ],
          correct: 1,
          explanation: 'The greedy choice property is the key: for activity selection, always picking earliest-end is provably safe by exchange argument. In 0/1 Knapsack, items cannot be split, so choosing a locally optimal item might block a globally better combination — DP is needed to explore all subsets.',
        },
        {
          type: 'code_predict',
          question: 'What does this greedy function return for nums = [2, 3, 1, 1, 4]?',
          code: `def can_jump(nums):
    max_reach = 0
    for i, jump in enumerate(nums):
        if i > max_reach:
            return False
        max_reach = max(max_reach, i + jump)
    return True
print(can_jump([2, 3, 1, 1, 4]))`,
          expected: 'True',
          explanation: 'From index 0 we can reach index 2. From index 1 we can reach index 4 (the end). max_reach never falls behind i, so we return True.',
        },
      ],
    },

    // ── LESSON 2: BACKTRACKING ────────────────────────────────────────────────
    {
      id: 'cp-2',
      title: 'Backtracking',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'Backtracking is a refined form of brute force: build a solution incrementally, and as soon as you detect the current path cannot lead to a valid solution, "backtrack" and try a different path. It is used for constraint satisfaction problems where you need to explore all (or some) possibilities: permutations, combinations, puzzles, and path-finding.',
        },
        {
          type: 'text',
          content: 'The backtracking template is always the same: choose → explore → unchoose. The "choose" step adds an element to the current solution. "Explore" recurses deeper. "Unchoose" removes the element — this is the backtrack step that restores state for the next branch.',
        },
        {
          type: 'code',
          language: 'python',
          title: 'Template — Subsets (all 2^n subsets)',
          content: `def subsets(nums):
    result = []

    def backtrack(start, current):
        result.append(current[:])   # add a copy at every node (not just leaves)

        for i in range(start, len(nums)):
            current.append(nums[i])     # CHOOSE
            backtrack(i + 1, current)   # EXPLORE
            current.pop()               # UNCHOOSE (backtrack)

    backtrack(0, [])
    return result

print(subsets([1, 2, 3]))
# [[], [1], [1,2], [1,2,3], [1,3], [2], [2,3], [3]]`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Permutations',
          content: `def permute(nums):
    result = []

    def backtrack(current, remaining):
        if not remaining:
            result.append(current[:])
            return
        for i in range(len(remaining)):
            current.append(remaining[i])            # CHOOSE
            backtrack(current, remaining[:i] + remaining[i+1:])  # EXPLORE
            current.pop()                           # UNCHOOSE

    backtrack([], nums)
    return result

print(permute([1, 2, 3]))
# [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]

# Optimized version using a visited array (avoids list slicing):
def permute_v2(nums):
    result = []
    used = [False] * len(nums)

    def backtrack(current):
        if len(current) == len(nums):
            result.append(current[:])
            return
        for i in range(len(nums)):
            if not used[i]:
                used[i] = True
                current.append(nums[i])
                backtrack(current)
                current.pop()
                used[i] = False

    backtrack([])
    return result`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'N-Queens — the classic backtracking problem',
          content: `def solve_n_queens(n):
    solutions = []
    board = [-1] * n   # board[row] = column of queen in that row

    def is_safe(row, col):
        for r in range(row):
            c = board[r]
            if c == col or abs(c - col) == abs(r - row):
                return False   # same column or diagonal
        return True

    def backtrack(row):
        if row == n:
            # Convert to board representation
            solution = []
            for r in range(n):
                solution.append("." * board[r] + "Q" + "." * (n - board[r] - 1))
            solutions.append(solution)
            return

        for col in range(n):
            if is_safe(row, col):
                board[row] = col        # CHOOSE
                backtrack(row + 1)      # EXPLORE
                board[row] = -1         # UNCHOOSE

    backtrack(0)
    return solutions

print(len(solve_n_queens(8)))  # 92 solutions`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Sudoku Solver',
          content: `def solve_sudoku(board):
    empty = find_empty(board)
    if not empty:
        return True   # no empty cells — solved!
    row, col = empty

    for num in range(1, 10):
        if is_valid(board, row, col, num):
            board[row][col] = num       # CHOOSE

            if solve_sudoku(board):     # EXPLORE
                return True

            board[row][col] = 0         # UNCHOOSE (backtrack)

    return False   # no valid number found — trigger backtrack in caller

def find_empty(board):
    for r in range(9):
        for c in range(9):
            if board[r][c] == 0:
                return (r, c)
    return None

def is_valid(board, row, col, num):
    if num in board[row]:
        return False
    if num in [board[r][col] for r in range(9)]:
        return False
    box_r, box_c = 3 * (row // 3), 3 * (col // 3)
    for r in range(box_r, box_r + 3):
        for c in range(box_c, box_c + 3):
            if board[r][c] == num:
                return False
    return True`,
        },
        {
          type: 'tip',
          content: 'Pruning is what makes backtracking fast. The earlier you detect an invalid partial solution, the more of the search tree you skip. In N-Queens, checking diagonals immediately eliminates huge branches. Always write the constraint check first — before the recursive call.',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Backtracking Cheat Sheet',
          items: [
            'Template: choose → explore → unchoose. Always restore state after recursing.',
            'Subsets: add to result at every node. Permutations: add at leaves only.',
            'Key pruning: check constraints BEFORE recursing, not after',
            'Time: O(n!) worst case for permutations, O(2^n) for subsets — pruning cuts this dramatically in practice',
            'Common problems: N-Queens, Sudoku, word search on a grid, combination sum, palindrome partitioning',
          ],
        },
      ],
      exercises: [
        {
          id: 'cp-2-ex1',
          title: 'Combination Sum',
          description: 'Given an array of distinct integers candidates and a target, return all unique combinations that sum to target. The same number can be used unlimited times.',
          type: 'coding',
          starterCode: `function combinationSum(candidates, target) {
  const result = [];
  // backtrack(start, current, remaining)
}`,
          solution: `function combinationSum(candidates, target) {
  const result = [];
  candidates.sort((a, b) => a - b);
  function backtrack(start, current, remaining) {
    if (remaining === 0) { result.push([...current]); return; }
    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > remaining) break;
      current.push(candidates[i]);
      backtrack(i, current, remaining - candidates[i]);
      current.pop();
    }
  }
  backtrack(0, [], target);
  return result;
}`,
          testCases: [
            { input: [[2, 3, 6, 7], 7], expected: [[2, 2, 3], [7]] },
            { input: [[2, 3, 5], 8], expected: [[2, 2, 2, 2], [2, 3, 3], [3, 5]] },
          ],
          hints: ['Pass index i (not i+1) to allow reuse of same element', 'Sort first and break early when candidate exceeds remaining'],
        },
        {
          id: 'cp-2-ex2',
          title: 'Word Search',
          description: 'Given an m×n grid of characters and a word, return true if the word exists in the grid (horizontally or vertically adjacent, no reuse of same cell).',
          type: 'coding',
          starterCode: `function exist(board, word) {
  // DFS + backtracking on the grid
  // Mark visited cells temporarily
}`,
          solution: `function exist(board, word) {
  const R = board.length, C = board[0].length;
  function dfs(r, c, i) {
    if (i === word.length) return true;
    if (r < 0 || r >= R || c < 0 || c >= C || board[r][c] !== word[i]) return false;
    const tmp = board[r][c];
    board[r][c] = '#';
    const found = dfs(r+1,c,i+1)||dfs(r-1,c,i+1)||dfs(r,c+1,i+1)||dfs(r,c-1,i+1);
    board[r][c] = tmp;
    return found;
  }
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++)
      if (dfs(r, c, 0)) return true;
  return false;
}`,
          testCases: [
            { input: [[['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], 'ABCCED'], expected: true },
            { input: [[['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], 'SEE'], expected: true },
            { input: [[['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], 'ABCB'], expected: false },
          ],
          hints: ['Mark cells with a placeholder (e.g., "#") to prevent reuse, restore after recursion', 'Start a new DFS from each cell that matches word[0]'],
        },
      ],
      quiz: [
        {
          type: 'multiple_choice',
          question: 'In the backtracking template (choose → explore → unchoose), what does the "unchoose" step accomplish?',
          options: [
            'It speeds up the algorithm by skipping branches',
            'It restores the state so the next iteration of the loop can try a different choice without interference from the previous branch',
            'It adds the current solution to the result list',
            'It checks whether the current partial solution is valid',
          ],
          correct: 1,
          explanation: 'The "unchoose" (backtrack) step undoes the choice made in the "choose" step, restoring the state to what it was before. This is essential because all branches of the loop share the same "current" array — without undoing, later branches would see leftover state from earlier branches.',
        },
        {
          type: 'debug',
          question: 'This subsets function is missing solutions. What is wrong?',
          code: `def subsets(nums):
    result = []
    def backtrack(start, current):
        if start == len(nums):
            result.append(current[:])
            return
        for i in range(start, len(nums)):
            current.append(nums[i])
            backtrack(i + 1, current)
            current.pop()
    backtrack(0, [])
    return result`,
          options: [
            'current.pop() should be removed',
            'The base case only adds at leaves (when start == len(nums)), so empty set and mid-point subsets are never added. result.append(current[:]) should be at the TOP of backtrack, not inside the base case.',
            'range(start, len(nums)) should be range(0, len(nums))',
            'The function should return result inside backtrack',
          ],
          correct: 1,
          explanation: 'For subsets, we want to add the current partial solution at EVERY node of the recursion tree, not just the leaves. The fix: move result.append(current[:]) to the very top of backtrack(), before the loop. The base case (start == len(nums)) is then just a natural stopping condition that falls through without the append.',
        },
      ],
    },

    // ── LESSON 3: BIT MANIPULATION ────────────────────────────────────────────
    {
      id: 'cp-3',
      title: 'Bit Manipulation',
      duration: '35 min',
      sections: [
        {
          type: 'text',
          content: 'Bit manipulation operates directly on the binary representation of integers. It is used in competitive programming to write blazing-fast solutions — bitwise operations run in O(1) and operate on 32 or 64 bits simultaneously. Knowing bit tricks lets you solve certain problems in one line that would otherwise take loops.',
        },
        {
          type: 'code',
          language: 'python',
          title: 'The 8 essential bit operations',
          content: `n = 0b1010  # 10 in binary

# AND (&): 1 only when BOTH bits are 1
print(n & 0b1100)   # 0b1000 = 8   — used to CHECK or CLEAR bits

# OR (|): 1 when EITHER bit is 1
print(n | 0b0101)   # 0b1111 = 15  — used to SET bits

# XOR (^): 1 when bits DIFFER
print(n ^ 0b1100)   # 0b0110 = 6   — used to TOGGLE bits, find differences

# NOT (~): flips all bits (in Python: ~n = -(n+1))
print(~n)           # -11

# Left shift (<<): multiply by 2^k
print(n << 2)       # 0b101000 = 40   (10 * 4)

# Right shift (>>): divide by 2^k (floor)
print(n >> 1)       # 0b0101 = 5      (10 / 2)

# ── Common one-liners ─────────────────────────────────────────
x = 13   # 0b1101

# Check if bit k is set
def is_set(x, k): return (x >> k) & 1 == 1
print(is_set(x, 2))   # True  (bit 2 of 1101 is 1)

# Set bit k
def set_bit(x, k): return x | (1 << k)

# Clear bit k
def clear_bit(x, k): return x & ~(1 << k)

# Toggle bit k
def toggle_bit(x, k): return x ^ (1 << k)

# Check if power of 2
def is_power_of_2(x): return x > 0 and (x & (x - 1)) == 0
print(is_power_of_2(16))  # True
print(is_power_of_2(12))  # False

# Isolate lowest set bit (rightmost 1)
def lowest_bit(x): return x & (-x)
print(lowest_bit(12))  # 4  (12=1100, lowest bit is 100=4)`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'XOR Tricks — the most powerful bit pattern',
          content: `# XOR Properties:
# x ^ x = 0    (anything XOR itself = 0)
# x ^ 0 = x    (anything XOR 0 = itself)
# XOR is commutative and associative

# TRICK 1: Find the one number that appears only once
# (all others appear exactly twice)
def single_number(nums):
    result = 0
    for n in nums:
        result ^= n   # pairs cancel out, singleton survives
    return result

print(single_number([4, 1, 2, 1, 2]))  # 4

# TRICK 2: Find two numbers that appear only once
# (all others appear exactly twice)
def single_number_ii(nums):
    xor = 0
    for n in nums: xor ^= n      # xor = a ^ b (the two singles)

    # Find any bit where a and b differ
    diff_bit = xor & (-xor)      # isolate lowest set bit

    a = 0
    for n in nums:
        if n & diff_bit:          # separate into two groups
            a ^= n
    return [a, xor ^ a]

# TRICK 3: Swap without a temp variable
a, b = 5, 3
a ^= b; b ^= a; a ^= b
print(a, b)  # 3 5

# TRICK 4: Check if two integers have opposite signs
def opposite_signs(x, y):
    return (x ^ y) < 0   # sign bit will be 1 if signs differ`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Bitmask — Enumerate all subsets of a set',
          content: `# Represent a set of N elements as an integer bitmask.
# Bit k = 1 means element k is in the subset.
# This lets you enumerate ALL 2^N subsets with a simple for loop.

def all_subsets_bitmask(arr):
    n = len(arr)
    for mask in range(1 << n):      # 0 to 2^n - 1
        subset = []
        for k in range(n):
            if mask & (1 << k):     # is bit k set?
                subset.append(arr[k])
        print(subset)

all_subsets_bitmask([1, 2, 3])
# [], [1], [2], [1,2], [3], [1,3], [2,3], [1,2,3]

# COUNT set bits (Hamming weight / popcount)
def count_bits(n):
    count = 0
    while n:
        n &= n - 1    # clears the lowest set bit each iteration
        count += 1
    return count
# Python built-in: bin(n).count('1') or n.bit_count() (Python 3.10+)

# CLASSIC: Count bits for 0..n in O(n) using DP
def count_bits_dp(n):
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        dp[i] = dp[i >> 1] + (i & 1)
    return dp`,
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Bit Manipulation Quick Reference',
          items: [
            'x & (x-1) removes the lowest set bit. Used to check power of 2 (result = 0) and count set bits',
            'x & (-x) isolates the lowest set bit. Core of Fenwick (BIT) trees',
            'x ^ x = 0 and x ^ 0 = x — XOR cancels duplicates. Single Number problem solves in O(n) time, O(1) space',
            'Bitmask DP: for problems on subsets of ≤20 items, enumerate masks 0..(1<<n)-1',
            '1 << k is 2^k. Use for checking (& (1<<k)), setting (| (1<<k)), clearing (& ~(1<<k))',
          ],
        },
      ],
      exercises: [
        {
          id: 'cp-3-ex1',
          title: 'Single Number',
          description: 'Every element appears twice except for one. Find that single element in O(n) time and O(1) space.',
          type: 'coding',
          starterCode: `function singleNumber(nums) {
  // XOR all numbers together
}`,
          solution: `function singleNumber(nums) {
  return nums.reduce((acc, n) => acc ^ n, 0);
}`,
          testCases: [
            { input: [[2, 2, 1]], expected: 1 },
            { input: [[4, 1, 2, 1, 2]], expected: 4 },
            { input: [[1]], expected: 1 },
          ],
          hints: ['XOR all numbers — pairs cancel to 0, the single survives', 'Use reduce with initial value 0'],
        },
        {
          id: 'cp-3-ex2',
          title: 'Counting Bits',
          description: 'Return an array ans where ans[i] is the number of 1s in the binary representation of i, for i from 0 to n.',
          type: 'coding',
          starterCode: `function countBits(n) {
  // O(n) DP solution using dp[i] = dp[i >> 1] + (i & 1)
}`,
          solution: `function countBits(n) {
  const dp = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    dp[i] = dp[i >> 1] + (i & 1);
  }
  return dp;
}`,
          testCases: [
            { input: [2], expected: [0, 1, 1] },
            { input: [5], expected: [0, 1, 1, 2, 1, 2] },
          ],
          hints: ['i >> 1 is i with the last bit removed (i/2 floored)', '(i & 1) is 1 if i is odd, 0 if even'],
        },
      ],
      quiz: [
        {
          type: 'multiple_choice',
          question: 'What does (x & (x - 1)) compute, and what is it used for?',
          options: [
            'It returns the value of the lowest set bit; used to isolate the rightmost 1',
            'It clears the lowest set bit of x; used to check if x is a power of 2 (result is 0) and to count set bits efficiently',
            'It sets all bits below the lowest set bit; used in Fenwick trees',
            'It returns x with all bits flipped',
          ],
          correct: 1,
          explanation: 'Subtracting 1 from x flips the lowest set bit and all bits below it. ANDing with x clears exactly those bits, removing the lowest set bit. If the result is 0, x had only one set bit — meaning x is a power of 2. Repeating this in a loop counts all set bits in O(number of set bits) time.',
        },
        {
          type: 'fill_blank',
          question: 'Fill in the blanks: To enumerate all subsets of an N-element array using bitmasks, loop mask from 0 to [BLANK]. To check if element k is in the subset represented by mask, evaluate [BLANK].',
          blanks: ['(1 << N) - 1', 'mask & (1 << k)'],
          explanation: '(1 << N) gives 2^N, so (1<<N)-1 is the largest N-bit number (all bits set). mask & (1<<k) tests whether bit k is set in mask — nonzero means element k is in the subset.',
        },
      ],
    },

    // ── LESSON 4: PREFIX SUMS ─────────────────────────────────────────────────
    {
      id: 'cp-4',
      title: 'Prefix Sums & Difference Arrays',
      duration: '30 min',
      sections: [
        {
          type: 'text',
          content: 'A prefix sum array lets you answer "what is the sum of elements from index L to R?" in O(1) after O(n) preprocessing. Without prefix sums, each range query takes O(n). With them, millions of queries on the same array each take O(1). This is one of the highest-ROI techniques in competitive programming.',
        },
        {
          type: 'code',
          language: 'python',
          title: 'Prefix Sum — Build and Query',
          content: `# Given array arr, build prefix sums so range queries are O(1)

arr = [3, 1, 4, 1, 5, 9, 2, 6]

# prefix[i] = sum of arr[0..i-1]  (1-indexed, prefix[0] = 0)
prefix = [0] * (len(arr) + 1)
for i, x in enumerate(arr):
    prefix[i + 1] = prefix[i] + x

# Range sum query [L, R] inclusive (0-indexed)
def range_sum(L, R):
    return prefix[R + 1] - prefix[L]

print(range_sum(2, 5))  # arr[2]+arr[3]+arr[4]+arr[5] = 4+1+5+9 = 19
print(range_sum(0, 3))  # 3+1+4+1 = 9

# ── 2D Prefix Sums ───────────────────────────────────────────
# prefix2d[i][j] = sum of all cells in rectangle (0,0) to (i-1,j-1)
def build_2d_prefix(grid):
    R, C = len(grid), len(grid[0])
    p = [[0] * (C + 1) for _ in range(R + 1)]
    for r in range(R):
        for c in range(C):
            p[r+1][c+1] = grid[r][c] + p[r][c+1] + p[r+1][c] - p[r][c]
    return p

def query_2d(p, r1, c1, r2, c2):
    # Sum of rectangle (r1,c1) to (r2,c2) inclusive
    return p[r2+1][c2+1] - p[r1][c2+1] - p[r2+1][c1] + p[r1][c1]`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Classic — Subarray Sum Equals K',
          content: `# Count subarrays where sum equals k.
# Brute force: O(n^2). Prefix sum + hashmap: O(n).

# Key insight: sum(L..R) = prefix[R+1] - prefix[L] = k
# So we need prefix[R+1] - k = prefix[L] for some earlier L
# Count how many times each prefix sum has appeared.

def subarray_sum(nums, k):
    count = 0
    prefix = 0
    seen = {0: 1}     # prefix sum 0 has been seen once (empty prefix)

    for num in nums:
        prefix += num
        count += seen.get(prefix - k, 0)   # how many L's make this sum = k
        seen[prefix] = seen.get(prefix, 0) + 1

    return count

print(subarray_sum([1, 1, 1], 2))  # 2   ([1,1] appears at positions 0-1 and 1-2)
print(subarray_sum([1, 2, 3], 3))  # 2   ([1,2] and [3])`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Difference Arrays — Range Update in O(1)',
          content: `# Problem: apply M range updates to an array, then read final values.
# Naive: each update is O(n). Total: O(M*n).
# Difference array: each update is O(1). Final scan: O(n). Total: O(M + n).

# diff[i] = arr[i] - arr[i-1]
# To add val to arr[L..R]: diff[L] += val, diff[R+1] -= val
# Reconstruct arr by computing prefix sum of diff.

def range_updates(n, updates):
    diff = [0] * (n + 1)

    for L, R, val in updates:
        diff[L] += val
        if R + 1 <= n:
            diff[R + 1] -= val

    # Reconstruct final array
    result = []
    running = 0
    for i in range(n):
        running += diff[i]
        result.append(running)
    return result

# Start with [0,0,0,0,0], apply updates:
# Add 10 to [1,3], Add 20 to [2,4], Subtract 5 from [0,2]
updates = [(1, 3, 10), (2, 4, 20), (0, 2, -5)]
print(range_updates(5, updates))  # [-5, 5, 25, 30, 20]`,
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Prefix Sum Patterns',
          items: [
            'Build: prefix[i+1] = prefix[i] + arr[i]. Query sum(L,R): prefix[R+1] - prefix[L]',
            'Subarray sum = k: use a hashmap of prefix sums. Look for (current_prefix - k) in the map.',
            'Difference array: for bulk range-add operations. Update O(1), reconstruct O(n).',
            '2D prefix sums: sum of any rectangle in O(1) after O(m×n) build',
            'Can extend to prefix min, prefix max, prefix XOR, prefix product — not just sum',
          ],
        },
      ],
      exercises: [
        {
          id: 'cp-4-ex1',
          title: 'Range Sum Query',
          entryFn: 'rangeSumDemo',
          description: 'Given an integer array, handle multiple sumRange(left, right) queries returning the sum of elements between indices left and right inclusive. The rangeSumDemo driver is already complete — the tests run your class through it.',
          type: 'coding',
          starterCode: `class NumArray {
  constructor(nums) {
    // Build prefix sum array
  }
  sumRange(left, right) {
    // O(1) query
  }
}

// Test driver (already complete — do not modify):
function rangeSumDemo(nums, queries) {
  const na = new NumArray(nums);
  return queries.map(([l, r]) => na.sumRange(l, r));
}`,
          solution: `class NumArray {
  constructor(nums) {
    this.prefix = new Array(nums.length + 1).fill(0);
    for (let i = 0; i < nums.length; i++) {
      this.prefix[i + 1] = this.prefix[i] + nums[i];
    }
  }
  sumRange(left, right) {
    return this.prefix[right + 1] - this.prefix[left];
  }
}

function rangeSumDemo(nums, queries) {
  const na = new NumArray(nums);
  return queries.map(([l, r]) => na.sumRange(l, r));
}`,
          testCases: [
            { input: [[-2, 0, 3, -5, 2, -1], [[0, 2], [2, 5], [0, 5]]], expected: [1, -1, -3], label: 'LeetCode 303 example' },
            { input: [[5], [[0, 0]]], expected: [5], label: 'Single element' },
          ],
          hints: ['Build prefix[i+1] = prefix[i] + nums[i] in constructor', 'sumRange(L, R) = prefix[R+1] - prefix[L]'],
        },
        {
          id: 'cp-4-ex2',
          title: 'Product of Array Except Self',
          description: 'Return an array where output[i] is the product of all elements except nums[i]. No division, O(n) time, O(1) extra space.',
          type: 'coding',
          starterCode: `function productExceptSelf(nums) {
  // Left prefix products * right suffix products
}`,
          solution: `function productExceptSelf(nums) {
  const n = nums.length;
  const result = new Array(n).fill(1);
  let prefix = 1;
  for (let i = 0; i < n; i++) { result[i] = prefix; prefix *= nums[i]; }
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) { result[i] *= suffix; suffix *= nums[i]; }
  return result;
}`,
          testCases: [
            { input: [[1, 2, 3, 4]], expected: [24, 12, 8, 6] },
            { input: [[-1, 1, 0, -3, 3]], expected: [0, 0, 9, 0, 0] },
          ],
          hints: ['First pass: fill result with prefix products (everything to the left)', 'Second pass: multiply by suffix products (everything to the right)'],
        },
      ],
      quiz: [
        {
          type: 'multiple_choice',
          question: 'Why does the prefix sum hashmap approach to "Subarray Sum = K" initialize the map with {0: 1}?',
          options: [
            'To handle the edge case where the array is empty',
            'To account for subarrays that start at index 0 — when prefix[R+1] - k == 0, there must be a recorded occurrence of prefix sum 0 (the empty prefix before the array starts)',
            'To prevent a KeyError when the map is empty',
            'Because 0 is always a valid subarray sum',
          ],
          correct: 1,
          explanation: 'When the entire subarray from index 0 to R sums to k, we need prefix[R+1] - k = 0 to be in the map. Seeding {0: 1} represents the empty prefix (before index 0), which has sum 0. Without this seed, we would miss subarrays that start at the beginning of the array.',
        },
        {
          type: 'code_predict',
          question: 'What does range_updates(5, [(0, 4, 10), (2, 3, 5)]) return?',
          code: `def range_updates(n, updates):
    diff = [0] * (n + 1)
    for L, R, val in updates:
        diff[L] += val
        if R + 1 <= n: diff[R + 1] -= val
    result, running = [], 0
    for i in range(n):
        running += diff[i]
        result.append(running)
    return result`,
          expected: '[10, 10, 15, 15, 10]',
          explanation: 'Update 1 adds 10 to all 5 positions. Update 2 adds 5 to positions 2 and 3. Result: [10, 10, 10+5, 10+5, 10] = [10, 10, 15, 15, 10].',
        },
      ],
    },

    // ── LESSON 5: SEGMENT TREES ───────────────────────────────────────────────
    {
      id: 'cp-5',
      title: 'Segment Trees',
      duration: '45 min',
      sections: [
        {
          type: 'text',
          content: 'A Segment Tree is a binary tree built over an array that answers range queries (sum, min, max) in O(log n) and supports point updates in O(log n). This beats prefix sums when the array is mutable — prefix sums answer queries in O(1) but require O(n) to rebuild after an update. Segment trees handle both in O(log n).',
        },
        {
          type: 'code',
          language: 'python',
          title: 'Segment Tree — Array-based implementation (Range Sum)',
          content: `class SegmentTree:
    def __init__(self, arr):
        self.n = len(arr)
        self.tree = [0] * (4 * self.n)
        self._build(arr, 0, 0, self.n - 1)

    def _build(self, arr, node, start, end):
        if start == end:
            self.tree[node] = arr[start]
        else:
            mid = (start + end) // 2
            self._build(arr, 2*node+1, start, mid)
            self._build(arr, 2*node+2, mid+1, end)
            self.tree[node] = self.tree[2*node+1] + self.tree[2*node+2]

    def update(self, node, start, end, idx, val):
        """Point update: set arr[idx] = val"""
        if start == end:
            self.tree[node] = val
        else:
            mid = (start + end) // 2
            if idx <= mid:
                self.update(2*node+1, start, mid, idx, val)
            else:
                self.update(2*node+2, mid+1, end, idx, val)
            self.tree[node] = self.tree[2*node+1] + self.tree[2*node+2]

    def query(self, node, start, end, L, R):
        """Range sum query [L, R]"""
        if R < start or end < L:
            return 0              # completely outside
        if L <= start and end <= R:
            return self.tree[node]  # completely inside
        mid = (start + end) // 2
        left  = self.query(2*node+1, start, mid, L, R)
        right = self.query(2*node+2, mid+1, end, L, R)
        return left + right

    # Public API
    def range_sum(self, L, R): return self.query(0, 0, self.n-1, L, R)
    def point_update(self, idx, val): self.update(0, 0, self.n-1, idx, val)

arr = [1, 3, 5, 7, 9, 11]
st = SegmentTree(arr)
print(st.range_sum(1, 3))   # 3+5+7 = 15
st.point_update(1, 10)
print(st.range_sum(1, 3))   # 10+5+7 = 22`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Fenwick Tree (BIT) — Simpler alternative for prefix sums',
          content: `# Fenwick Tree (Binary Indexed Tree) is simpler to code than a Segment Tree
# and handles point updates + prefix sum queries in O(log n).
# Less flexible (no range min/max), but perfect for sum problems.

class FenwickTree:
    def __init__(self, n):
        self.n = n
        self.tree = [0] * (n + 1)   # 1-indexed

    def update(self, i, delta):
        """Add delta to position i (1-indexed)"""
        while i <= self.n:
            self.tree[i] += delta
            i += i & (-i)   # jump to next responsible node (add lowest set bit)

    def prefix_sum(self, i):
        """Sum of [1..i]"""
        total = 0
        while i > 0:
            total += self.tree[i]
            i -= i & (-i)   # jump to parent (remove lowest set bit)
        return total

    def range_sum(self, L, R):
        """Sum of [L..R] (1-indexed)"""
        return self.prefix_sum(R) - self.prefix_sum(L - 1)

ft = FenwickTree(6)
for i, val in enumerate([1, 3, 5, 7, 9, 11], start=1):
    ft.update(i, val)

print(ft.range_sum(2, 4))   # 3+5+7 = 15
ft.update(2, 7)              # arr[2] += 7 → becomes 10
print(ft.range_sum(2, 4))   # 10+5+7 = 22`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Lazy Propagation — Range Updates on Segment Tree',
          content: `# Lazy propagation defers range updates: instead of updating every node
# in a range immediately (O(n)), mark nodes as "lazy" and propagate
# the update only when the node is actually visited.

class LazySegTree:
    def __init__(self, arr):
        self.n = len(arr)
        self.tree = [0] * (4 * self.n)
        self.lazy = [0] * (4 * self.n)
        self._build(arr, 0, 0, self.n - 1)

    def _build(self, arr, node, s, e):
        if s == e: self.tree[node] = arr[s]; return
        mid = (s + e) // 2
        self._build(arr, 2*node+1, s, mid)
        self._build(arr, 2*node+2, mid+1, e)
        self.tree[node] = self.tree[2*node+1] + self.tree[2*node+2]

    def _push_down(self, node, s, e):
        if self.lazy[node]:
            mid = (s + e) // 2
            self.tree[2*node+1] += self.lazy[node] * (mid - s + 1)
            self.tree[2*node+2] += self.lazy[node] * (e - mid)
            self.lazy[2*node+1] += self.lazy[node]
            self.lazy[2*node+2] += self.lazy[node]
            self.lazy[node] = 0

    def range_update(self, node, s, e, L, R, val):
        if R < s or e < L: return
        if L <= s and e <= R:
            self.tree[node] += val * (e - s + 1)
            self.lazy[node] += val
            return
        self._push_down(node, s, e)
        mid = (s + e) // 2
        self.range_update(2*node+1, s, mid, L, R, val)
        self.range_update(2*node+2, mid+1, e, L, R, val)
        self.tree[node] = self.tree[2*node+1] + self.tree[2*node+2]

    def range_query(self, node, s, e, L, R):
        if R < s or e < L: return 0
        if L <= s and e <= R: return self.tree[node]
        self._push_down(node, s, e)
        mid = (s + e) // 2
        return self.range_query(2*node+1, s, mid, L, R) + \
               self.range_query(2*node+2, mid+1, e, L, R)`,
        },
        {
          type: 'warning',
          content: 'Allocate tree size as 4*n, not 2*n. A segment tree on n elements can have up to 4n nodes in the array representation when n is not a power of 2. Using 2*n will cause index-out-of-bounds bugs that are hard to track down.',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Segment Tree vs. Other Range Structures',
          items: [
            'Prefix sum: O(1) query, O(n) update — use when array is immutable',
            'Fenwick / BIT: O(log n) query and update — use for sum queries, simpler to code than segment tree',
            'Segment tree: O(log n) query and update — use for min/max/GCD queries or lazy range updates',
            'Sparse table: O(1) query for idempotent ops (min/max), O(n log n) build, no updates',
            'Lazy propagation: range updates in O(log n). Push the lazy tag down only when visiting children.',
          ],
        },
      ],
      exercises: [
        {
          id: 'cp-5-ex1',
          title: 'Range Sum Query — Mutable',
          entryFn: 'mutableRangeDemo',
          description: 'Build a data structure for an integer array that supports update(i, val) and sumRange(left, right) both in O(log n). The mutableRangeDemo driver is already complete — the tests run your class through a mixed sequence of sum and update operations.',
          type: 'coding',
          starterCode: `class NumArray {
  constructor(nums) {
    // Build a Fenwick tree (1-indexed)
    this.n = nums.length;
    this.tree = new Array(nums.length + 1).fill(0);
    // initialize by calling update for each element
  }
  _update(i, delta) { /* Fenwick update */ }
  _prefix(i) { /* Fenwick prefix sum */ }
  update(index, val) { /* add (val - old value) */ }
  sumRange(left, right) { /* prefix(right+1) - prefix(left) */ }
}

// Test driver (already complete — do not modify):
// ops: ["sum", l, r] or ["update", i, val]; returns the result of every sum.
function mutableRangeDemo(nums, ops) {
  const na = new NumArray(nums);
  const out = [];
  for (const [op, a, b] of ops) {
    if (op === 'update') na.update(a, b);
    else out.push(na.sumRange(a, b));
  }
  return out;
}`,
          solution: `class NumArray {
  constructor(nums) {
    this.n = nums.length;
    this.tree = new Array(nums.length + 1).fill(0);
    this.nums = [...nums];
    for (let i = 0; i < nums.length; i++) this._update(i + 1, nums[i]);
  }
  _update(i, delta) {
    for (; i <= this.n; i += i & -i) this.tree[i] += delta;
  }
  _prefix(i) {
    let s = 0;
    for (; i > 0; i -= i & -i) s += this.tree[i];
    return s;
  }
  update(index, val) {
    this._update(index + 1, val - this.nums[index]);
    this.nums[index] = val;
  }
  sumRange(left, right) {
    return this._prefix(right + 1) - this._prefix(left);
  }
}

function mutableRangeDemo(nums, ops) {
  const na = new NumArray(nums);
  const out = [];
  for (const [op, a, b] of ops) {
    if (op === 'update') na.update(a, b);
    else out.push(na.sumRange(a, b));
  }
  return out;
}`,
          testCases: [
            { input: [[1, 3, 5], [['sum', 0, 2], ['update', 1, 2], ['sum', 0, 2]]], expected: [9, 8], label: 'LeetCode 307 example' },
            { input: [[2, 4], [['update', 0, 10], ['sum', 0, 1]]], expected: [14], label: 'Update then sum' },
          ],
          hints: ['Use a Fenwick tree (BIT) — simpler than full segment tree for sum queries', 'Track original values to compute delta on update'],
        },
      ],
      quiz: [
        {
          type: 'multiple_choice',
          question: 'A Segment Tree handles range sum queries and point updates both in O(log n). Why is a Prefix Sum array not sufficient when the array is frequently updated?',
          options: [
            'Prefix sums cannot handle sum queries',
            'Each point update to the original array requires O(n) time to rebuild the prefix sum array, making M updates cost O(M×n) total',
            'Prefix sums use too much memory',
            'Prefix sums only work for sorted arrays',
          ],
          correct: 1,
          explanation: 'A prefix sum array is precomputed in O(n) and queries are O(1), but updating element arr[i] changes prefix[i], prefix[i+1], ..., prefix[n] — a chain of n changes. If you have M updates, that is O(M×n). A Segment Tree resolves this by only updating O(log n) nodes per change, making it suitable for mutable arrays with frequent updates.',
        },
        {
          type: 'multiple_choice',
          question: 'In a Fenwick Tree, the line i += i & (-i) in the update operation jumps to the next node. What does i & (-i) compute?',
          options: [
            'The parent of node i',
            'The lowest set bit of i, used to find the next node responsible for a wider range',
            'The right child of node i',
            'The number of elements node i is responsible for',
          ],
          correct: 1,
          explanation: 'i & (-i) isolates the lowest set bit of i. In a Fenwick tree, each node i is responsible for the range of length equal to its lowest set bit. Adding this value to i jumps to the next node up the "responsibility chain" during updates. Subtracting it (i -= i & -i) moves to the parent during queries.',
        },
      ],
    },
    ...competitiveProgrammingExtraLessons,
  ],
};
