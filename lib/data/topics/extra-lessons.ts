import type { Lesson } from '../../types';

// ── EXTRA DSA LESSONS ────────────────────────────────────────────────────────

export const dsaExtraLessons: Lesson[] = [
  {
    id: 'dsa-trees-graphs',
    title: 'Trees & Graphs',
    duration: '55 min',
    sections: [
      {
        type: 'text',
        content: 'Trees and graphs are non-linear data structures that model hierarchical and networked relationships. A tree is a connected acyclic graph with a designated root. Every node has exactly one parent (except the root). Binary trees limit each node to at most two children — they are the foundation of BSTs, heaps, and many algorithms.',
      },
      {
        type: 'code',
        language: 'python',
        title: 'Binary Tree — Node, Traversals, Height',
        content: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

# Build:       4
#             / \\
#            2   6
#           / \\ / \\
#          1  3 5  7
root = TreeNode(4,
    TreeNode(2, TreeNode(1), TreeNode(3)),
    TreeNode(6, TreeNode(5), TreeNode(7))
)

# ── TRAVERSALS ────────────────────────────────────────
def inorder(node):    # LEFT → ROOT → RIGHT  (gives sorted order for BST)
    if not node: return []
    return inorder(node.left) + [node.val] + inorder(node.right)

def preorder(node):   # ROOT → LEFT → RIGHT  (copy/serialize tree)
    if not node: return []
    return [node.val] + preorder(node.left) + preorder(node.right)

def postorder(node):  # LEFT → RIGHT → ROOT  (delete tree, calculate size)
    if not node: return []
    return postorder(node.left) + postorder(node.right) + [node.val]

def level_order(root):  # BFS — level by level
    if not root: return []
    from collections import deque
    queue, result = deque([root]), []
    while queue:
        level = []
        for _ in range(len(queue)):    # process entire level at once
            node = queue.popleft()
            level.append(node.val)
            if node.left:  queue.append(node.left)
            if node.right: queue.append(node.right)
        result.append(level)
    return result

# ── HEIGHT / DEPTH ────────────────────────────────────
def height(node):
    if not node: return 0
    return 1 + max(height(node.left), height(node.right))

print(inorder(root))      # [1, 2, 3, 4, 5, 6, 7]
print(level_order(root))  # [[4], [2, 6], [1, 3, 5, 7]]
print(height(root))       # 3`,
      },
      {
        type: 'code',
        language: 'python',
        title: 'Binary Search Tree (BST) — Insert, Search, Delete',
        content: `class BST:
    def __init__(self): self.root = None

    def insert(self, val):
        def _insert(node, val):
            if not node: return TreeNode(val)
            if val < node.val:  node.left  = _insert(node.left, val)
            elif val > node.val: node.right = _insert(node.right, val)
            return node  # if val == node.val: ignore duplicate
        self.root = _insert(self.root, val)

    def search(self, val):
        node = self.root
        while node:
            if val == node.val: return True
            node = node.left if val < node.val else node.right
        return False

    def delete(self, val):
        def _delete(node, val):
            if not node: return None
            if val < node.val:   node.left  = _delete(node.left, val)
            elif val > node.val: node.right = _delete(node.right, val)
            else:  # found the node to delete
                if not node.left:  return node.right  # case 1: no left child
                if not node.right: return node.left   # case 2: no right child
                # case 3: two children — replace with in-order successor
                successor = node.right
                while successor.left: successor = successor.left
                node.val = successor.val
                node.right = _delete(node.right, successor.val)
            return node
        self.root = _delete(self.root, val)

# BST properties: search/insert/delete = O(log n) AVERAGE, O(n) worst (skewed)
# Balanced BSTs (AVL, Red-Black) guarantee O(log n) worst case`,
      },
      {
        type: 'code',
        language: 'python',
        title: 'Graph Representation & Traversal',
        content: `from collections import defaultdict, deque

class Graph:
    def __init__(self, directed=False):
        self.adj = defaultdict(list)
        self.directed = directed

    def add_edge(self, u, v, weight=1):
        self.adj[u].append((v, weight))
        if not self.directed:
            self.adj[v].append((u, weight))

# ── DFS — depth-first search ──────────────────────────
def dfs(graph, start, visited=None):
    if visited is None: visited = set()
    visited.add(start)
    result = [start]
    for neighbor, _ in graph.adj[start]:
        if neighbor not in visited:
            result.extend(dfs(graph, neighbor, visited))
    return result

# DFS with explicit stack (iterative)
def dfs_iterative(graph, start):
    visited, stack, result = set(), [start], []
    while stack:
        node = stack.pop()
        if node not in visited:
            visited.add(node)
            result.append(node)
            for neighbor, _ in graph.adj[node]:
                if neighbor not in visited:
                    stack.append(neighbor)
    return result

# ── BFS — breadth-first search ────────────────────────
def bfs(graph, start):
    visited, queue, result = {start}, deque([start]), []
    while queue:
        node = queue.popleft()
        result.append(node)
        for neighbor, _ in graph.adj[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
    return result

# ── SHORTEST PATH (unweighted) via BFS ───────────────
def shortest_path(graph, start, end):
    if start == end: return [start]
    visited = {start}
    queue = deque([(start, [start])])
    while queue:
        node, path = queue.popleft()
        for neighbor, _ in graph.adj[node]:
            if neighbor == end: return path + [neighbor]
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append((neighbor, path + [neighbor]))
    return []  # no path

# ── CYCLE DETECTION (directed graph) ─────────────────
def has_cycle(graph, nodes):
    WHITE, GRAY, BLACK = 0, 1, 2
    color = {n: WHITE for n in nodes}

    def dfs(node):
        color[node] = GRAY
        for neighbor, _ in graph.adj[node]:
            if color[neighbor] == GRAY: return True    # back edge = cycle
            if color[neighbor] == WHITE and dfs(neighbor): return True
        color[node] = BLACK
        return False

    return any(dfs(n) for n in nodes if color[n] == WHITE)`,
      },
      {
        type: 'tip',
        title: 'DFS vs BFS — When to Use Which',
        content: 'BFS: shortest path in unweighted graph, level-order traversal, "closest" nodes first. DFS: cycle detection, topological sort, connected components, path existence, maze solving. BFS uses a queue (FIFO). DFS uses a stack (LIFO) or recursion.',
      },
      {
        type: 'keypoints',
        content: '',
        items: [
          'BST inorder traversal produces sorted output. Time: O(log n) average, O(n) worst case.',
          'Tree traversals: inorder (L-Root-R), preorder (Root-L-R), postorder (L-R-Root), level-order (BFS).',
          'BFS uses a queue. Guarantees shortest path in unweighted graphs. DFS uses stack/recursion.',
          'Cycle detection in directed graphs: DFS with 3-color marking (white/gray/black). Gray = in current path.',
          'Graphs: adjacency list for sparse graphs (most real-world). Adjacency matrix for dense or frequent edge lookups.',
        ],
      },
    ],
    exercises: [
      {
        id: 'dsa-max-depth',
        title: 'Maximum Depth of Binary Tree',
        description: 'Given the root of a binary tree, return its maximum depth (number of nodes along the longest path from root to leaf).',
        type: 'coding',
        starterCode: `function maxDepth(root) {
  // root = {val, left, right} or null
  // Return max depth (integer)

}`,
        testCases: [
          { input: [{ val: 3, left: { val: 9, left: null, right: null }, right: { val: 20, left: { val: 15, left: null, right: null }, right: { val: 7, left: null, right: null } } }], expected: 3 },
          { input: [{ val: 1, left: null, right: { val: 2, left: null, right: null } }], expected: 2 },
          { input: [null], expected: 0 },
        ],
        hints: [
          'Base case: null node has depth 0',
          'Recursive case: 1 + max(depth of left, depth of right)',
          'This is a postorder traversal — compute children before parent',
        ],
      },
      {
        id: 'dsa-valid-bst',
        title: 'Validate Binary Search Tree',
        description: 'Given the root of a binary tree, determine if it is a valid BST. A valid BST: left subtree nodes are strictly less than root, right subtree nodes are strictly greater than root, and both subtrees are also valid BSTs.',
        type: 'coding',
        starterCode: `function isValidBST(root) {
  // Use min/max bounds passed down during traversal

  function validate(node, min, max) {
    if (!node) return true;
    if (node.val <= min || node.val >= max) return false;
    return validate(node.left, min, node.val) &&
           validate(node.right, node.val, max);
  }

  return validate(root, -Infinity, Infinity);
}`,
        testCases: [
          { input: [{ val: 2, left: { val: 1, left: null, right: null }, right: { val: 3, left: null, right: null } }], expected: true },
          { input: [{ val: 5, left: { val: 1, left: null, right: null }, right: { val: 4, left: { val: 3, left: null, right: null }, right: { val: 6, left: null, right: null } } }], expected: false },
        ],
        hints: [
          'Don\'t just check node vs immediate children — that misses deeper violations',
          'Pass min and max bounds down: left children must be < current val, right must be > current val',
          'Start with validate(root, -Infinity, Infinity)',
        ],
      },
    ],
    quiz: [
      {
        question: 'Which tree traversal visits nodes in sorted order for a Binary Search Tree?',
        options: ['Preorder', 'Inorder', 'Postorder', 'Level-order'],
        correct: 1,
        explanation: 'Inorder traversal (Left → Root → Right) visits BST nodes in ascending sorted order. This is because all left descendants are smaller, we visit root, then all right descendants which are larger.',
      },
      {
        type: 'fill_blank' as const,
        question: 'BFS uses a [BLANK] data structure and guarantees [BLANK] path in unweighted graphs.',
        blanks: ['queue', 'shortest'],
        explanation: 'BFS processes nodes level by level using a FIFO queue. Since it explores all neighbors at distance 1 before distance 2, the first time it reaches a node is via the shortest path.',
      },
      {
        type: 'code_predict' as const,
        question: 'What is the inorder traversal output of this BST?',
        code: `    4
   / \\
  2   6
 / \\
1   3   `,
        expected: '[1, 2, 3, 4, 6]',
        explanation: 'Inorder traversal (L-Root-R) of a BST gives sorted order. Starting at 4: go left to 2, left again to 1 (print 1), back to 2 (print 2), right to 3 (print 3), back to 4 (print 4), right to 6 (print 6).',
      },
      {
        type: 'debug' as const,
        question: 'This BFS implementation has a bug. What is it?',
        code: `def bfs(graph, start):
    queue = deque([start])
    result = []
    while queue:
        node = queue.popleft()
        result.append(node)
        for neighbor in graph[node]:
            queue.append(neighbor)  # ← bug here?
    return result`,
        language: 'python',
        options: [
          'Should use queue.pop() not queue.popleft()',
          'Missing visited set — will loop infinitely on graphs with cycles',
          'result.append should come before the loop',
          'deque should be initialized empty',
        ],
        correct: 1,
        explanation: 'Without a visited set, BFS will re-enqueue nodes it\'s already processed, causing infinite loops on any graph with cycles (even undirected graphs where you can go A→B→A→B...). Fix: add visited = {start} and check before appending.',
      },
    ],
  },
  {
    id: 'dsa-sorting',
    title: 'Sorting Algorithms',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Sorting is one of the most fundamental operations in computer science. Understanding sorting algorithms teaches divide-and-conquer, recursion, and algorithm analysis. In practice, you use built-in sort (Timsort in Python/Java), but interviews test your ability to implement and analyze them.',
      },
      {
        type: 'code',
        language: 'python',
        title: 'Comparison Sorts — O(n²) and O(n log n)',
        content: `# ── BUBBLE SORT — O(n²) ─────────────────────────────
def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        swapped = False
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped: break  # optimization: already sorted
    return arr

# ── MERGE SORT — O(n log n), stable, O(n) space ──────
def merge_sort(arr):
    if len(arr) <= 1: return arr
    mid = len(arr) // 2
    left  = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i]); i += 1
        else:
            result.append(right[j]); j += 1
    return result + left[i:] + right[j:]

# ── QUICK SORT — O(n log n) avg, O(n²) worst ─────────
def quick_sort(arr, lo=0, hi=None):
    if hi is None: hi = len(arr) - 1
    if lo < hi:
        pivot_idx = partition(arr, lo, hi)
        quick_sort(arr, lo, pivot_idx - 1)
        quick_sort(arr, pivot_idx + 1, hi)
    return arr

def partition(arr, lo, hi):
    pivot = arr[hi]           # choose last element as pivot
    i = lo - 1                # pointer for smaller elements
    for j in range(lo, hi):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[hi] = arr[hi], arr[i + 1]
    return i + 1

# ── HEAP SORT — O(n log n), in-place, not stable ─────
import heapq
def heap_sort(arr):
    heapq.heapify(arr)              # O(n) — build min-heap
    return [heapq.heappop(arr) for _ in range(len(arr))]  # O(n log n)`,
      },
      {
        type: 'code',
        language: 'python',
        title: 'Non-Comparison Sorts — O(n)',
        content: `# Comparison sorts have lower bound of O(n log n).
# These break that barrier by NOT comparing elements.

# ── COUNTING SORT — O(n + k) where k = value range ───
def counting_sort(arr, max_val):
    count = [0] * (max_val + 1)
    for x in arr:
        count[x] += 1                    # count occurrences
    result = []
    for val, cnt in enumerate(count):
        result.extend([val] * cnt)       # reconstruct sorted array
    return result

counting_sort([4, 2, 2, 8, 3, 3, 1], max_val=8)
# Works great when k is small (e.g., sort by age 0-120, sort chars)

# ── RADIX SORT — O(d × (n + k)) ──────────────────────
def radix_sort(arr):
    if not arr: return arr
    max_val = max(arr)
    exp = 1
    while max_val // exp > 0:
        counting_sort_by_digit(arr, exp)
        exp *= 10
    return arr

def counting_sort_by_digit(arr, exp):
    n = len(arr)
    output = [0] * n
    count = [0] * 10
    for i in arr:
        count[(i // exp) % 10] += 1
    for i in range(1, 10):
        count[i] += count[i - 1]
    for i in range(n - 1, -1, -1):
        digit = (arr[i] // exp) % 10
        output[count[digit] - 1] = arr[i]
        count[digit] -= 1
    for i in range(n):
        arr[i] = output[i]`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Sorting Algorithm Comparison',
        content: `Algorithm      Time (best/avg/worst)   Space   Stable  Notes
─────────────────────────────────────────────────────────────
Bubble Sort    O(n) / O(n²) / O(n²)    O(1)    Yes     Only good for nearly sorted
Selection Sort O(n²) / O(n²) / O(n²)   O(1)    No      Fewest swaps
Insertion Sort O(n) / O(n²) / O(n²)    O(1)    Yes     Great for small/nearly sorted
Merge Sort     O(n log n) always        O(n)    Yes     Best for linked lists
Quick Sort     O(n log n) / O(n²) worst O(log n) No     Best cache performance
Heap Sort      O(n log n) always        O(1)    No      Not cache-friendly
Counting Sort  O(n + k)                 O(k)    Yes     Requires bounded integer range
Radix Sort     O(d(n + k))             O(n+k)  Yes     Digits d, base k

Python's sort: Timsort = merge sort + insertion sort = O(n log n), stable
JavaScript's sort: Timsort in V8 (Node/Chrome), stable since ECMAScript 2019

Interview quick answers:
  "Which is fastest?" → Quick sort (best cache, avg O(n log n))
  "Which is most stable?" → Merge sort (always O(n log n), stable)
  "Which uses least memory?" → Heap sort (O(1) space, in-place)
  "Which is best for nearly-sorted?" → Insertion sort O(n) or Timsort`,
      },
      {
        type: 'keypoints',
        content: '',
        items: [
          'Comparison sorts lower bound: O(n log n). Cannot be beaten by any comparison-based algorithm.',
          'Merge sort: stable, always O(n log n), uses O(n) extra space. Best for external sort and linked lists.',
          'Quick sort: unstable, O(n log n) avg but O(n²) worst (bad pivot). Fix: random pivot selection.',
          'Counting/Radix sort: O(n) but only works on integers within a known range.',
          'In practice: use built-in sort. Implement merge sort or quick sort in interviews.',
        ],
      },
    ],
    exercises: [
      {
        id: 'dsa-merge-sort',
        title: 'Implement Merge Sort',
        description: 'Implement merge sort that sorts an array of numbers in ascending order. Must use the divide-and-conquer merge approach.',
        type: 'coding',
        starterCode: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }

  return [...result, ...left.slice(i), ...right.slice(j)];
}`,
        testCases: [
          { input: [[5, 3, 8, 1, 9, 2, 7, 4, 6]], expected: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
          { input: [[1]], expected: [1] },
          { input: [[-3, 0, -1, 2, -2, 1]], expected: [-3, -2, -1, 0, 1, 2] },
        ],
        hints: [
          'Base case: array of length 0 or 1 is already sorted',
          'Split in half, recursively sort both halves, then merge',
          'Merge: compare front of both arrays, take the smaller one each time',
        ],
      },
      {
        id: 'dsa-kth-largest',
        title: 'Kth Largest Element',
        description: 'Find the kth largest element in an unsorted array. You must solve it in O(n) average using QuickSelect (a variant of QuickSort).',
        type: 'coding',
        starterCode: `function findKthLargest(nums, k) {
  // QuickSelect: partition around pivot, recurse on correct half
  // k-th largest = (n-k)-th smallest (0-indexed)

  function quickSelect(lo, hi, target) {
    const pivot = nums[hi];
    let p = lo;

    for (let i = lo; i < hi; i++) {
      if (nums[i] <= pivot) {
        [nums[p], nums[i]] = [nums[i], nums[p]];
        p++;
      }
    }
    [nums[p], nums[hi]] = [nums[hi], nums[p]];

    if (p === target) return nums[p];
    if (p < target) return quickSelect(p + 1, hi, target);
    return quickSelect(lo, p - 1, target);
  }

  return quickSelect(0, nums.length - 1, nums.length - k);
}`,
        testCases: [
          { input: [[3, 2, 1, 5, 6, 4], 2], expected: 5 },
          { input: [[3, 2, 3, 1, 2, 4, 5, 5, 6], 4], expected: 4 },
          { input: [[1], 1], expected: 1 },
        ],
        hints: [
          'QuickSelect: partition like QuickSort but only recurse on one side',
          'kth largest = (n-k)th smallest (0-indexed)',
          'After partitioning, pivot is in its final sorted position',
        ],
      },
    ],
    quiz: [
      {
        question: 'What is the time complexity of Merge Sort in ALL cases (best, average, worst)?',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
        correct: 1,
        explanation: 'Merge Sort always divides the array in half (log n levels) and merges each level (O(n) work per level), giving O(n log n) in all cases. Unlike Quick Sort, it has no "bad pivot" scenario.',
      },
      {
        type: 'fill_blank' as const,
        question: 'Quick Sort has O(n log n) average but O([BLANK]) worst case, which occurs when the pivot always picks the [BLANK] element.',
        blanks: ['n²', 'smallest/largest'],
        explanation: 'If the pivot is always the min or max, each partition only reduces the problem by 1 element, giving n partitions × n work = O(n²). Fix with random pivot selection or median-of-three.',
      },
    ],
  },
  {
    id: 'dsa-dp',
    title: 'Dynamic Programming',
    duration: '60 min',
    sections: [
      {
        type: 'text',
        content: 'Dynamic Programming (DP) solves problems by breaking them into overlapping subproblems, solving each once, and storing results. If you\'ve solved the subproblem before, you return the cached answer instead of recomputing. DP is the hardest topic in interviews — mastering it separates senior engineers from juniors.',
      },
      {
        type: 'text',
        content: 'There are two DP approaches: Top-down (memoization) — start with the big problem, recurse, cache results. Bottom-up (tabulation) — start with smallest subproblems, build up to the answer. Both give the same asymptotic complexity. Top-down is easier to think about; bottom-up uses less call stack space.',
      },
      {
        type: 'code',
        language: 'python',
        title: 'Classic DP — Fibonacci, Coin Change, Knapsack',
        content: `# ── FIBONACCI — canonical DP example ────────────────

# Naive recursion: O(2^n) — exponential!
def fib_naive(n):
    if n <= 1: return n
    return fib_naive(n - 1) + fib_naive(n - 2)

# Top-down DP (memoization): O(n)
from functools import lru_cache

@lru_cache(maxsize=None)
def fib_memo(n):
    if n <= 1: return n
    return fib_memo(n - 1) + fib_memo(n - 2)

# Bottom-up DP (tabulation): O(n) time, O(1) space
def fib_dp(n):
    if n <= 1: return n
    prev, curr = 0, 1
    for _ in range(2, n + 1):
        prev, curr = curr, prev + curr
    return curr

# ── COIN CHANGE — minimum coins to make amount ───────
def coin_change(coins, amount):
    # dp[i] = min coins to make amount i
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0  # base case: 0 coins to make 0

    for i in range(1, amount + 1):
        for coin in coins:
            if coin <= i:
                dp[i] = min(dp[i], dp[i - coin] + 1)

    return dp[amount] if dp[amount] != float('inf') else -1

# coin_change([1, 5, 10, 25], 36) = 3 (25+10+1)

# ── 0/1 KNAPSACK ─────────────────────────────────────
def knapsack(weights, values, capacity):
    n = len(weights)
    # dp[i][w] = max value using first i items with capacity w
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]

    for i in range(1, n + 1):
        for w in range(capacity + 1):
            # Don't take item i
            dp[i][w] = dp[i-1][w]
            # Take item i (if it fits)
            if weights[i-1] <= w:
                dp[i][w] = max(dp[i][w],
                               dp[i-1][w - weights[i-1]] + values[i-1])

    return dp[n][capacity]

# knapsack([2,3,4,5], [3,4,5,6], capacity=5) = 7 (item 0+1: weight 5, value 7)`,
      },
      {
        type: 'code',
        language: 'python',
        title: 'String DP — Longest Common Subsequence & Edit Distance',
        content: `# ── LONGEST COMMON SUBSEQUENCE (LCS) ────────────────
def lcs(s1, s2):
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1  # chars match: extend
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])  # skip one

    return dp[m][n]

# lcs("ABCBDAB", "BDCAB") = 4 ("BCAB")

# ── EDIT DISTANCE (Levenshtein) ───────────────────────
# Minimum insertions/deletions/substitutions to transform s1 → s2
def edit_distance(s1, s2):
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    # Base cases: empty string transformations
    for i in range(m + 1): dp[i][0] = i  # delete all of s1
    for j in range(n + 1): dp[0][j] = j  # insert all of s2

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1]           # no operation
            else:
                dp[i][j] = 1 + min(
                    dp[i-1][j],    # delete from s1
                    dp[i][j-1],    # insert into s1
                    dp[i-1][j-1],  # substitute
                )

    return dp[m][n]

# edit_distance("horse", "ros") = 3

# ── LONGEST INCREASING SUBSEQUENCE (LIS) ─────────────
def lis(nums):
    # dp[i] = length of LIS ending at index i
    dp = [1] * len(nums)
    for i in range(1, len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)  # O(n²)

# lis([10, 9, 2, 5, 3, 7, 101, 18]) = 4 (2,3,7,101)`,
      },
      {
        type: 'tip',
        title: 'DP Pattern Recognition',
        content: 'A problem is likely DP if: (1) it asks for optimum (min/max/count), (2) the problem has overlapping subproblems, (3) the problem has optimal substructure (optimal solution built from optimal sub-solutions). Key DP patterns: 1D (Fibonacci, coin change), 2D (grid paths, LCS, edit distance), interval (matrix chain), tree DP.',
      },
      {
        type: 'keypoints',
        content: '',
        items: [
          'DP = recursion + memoization, or bottom-up table building. Avoids recomputing overlapping subproblems.',
          'Top-down: natural recursion + cache. Bottom-up: fill table from base cases up. Same complexity.',
          'Define state clearly. dp[i] = what? Establish recurrence relation. Identify base cases.',
          'Coin change pattern: dp[amount] = min(dp[amount - coin] + 1) for each coin.',
          'LCS/Edit distance use 2D table where dp[i][j] represents a state for prefixes s1[:i] and s2[:j].',
        ],
      },
    ],
    exercises: [
      {
        id: 'dsa-climbing-stairs',
        title: 'Climbing Stairs',
        description: 'You climb a staircase with n steps. Each time you can climb 1 or 2 steps. How many distinct ways can you climb to the top? This is essentially Fibonacci.',
        type: 'coding',
        starterCode: `function climbStairs(n) {
  // dp[i] = number of ways to reach step i
  // dp[i] = dp[i-1] + dp[i-2]

}`,
        testCases: [
          { input: [2], expected: 2 },
          { input: [3], expected: 3 },
          { input: [5], expected: 8 },
          { input: [10], expected: 89 },
        ],
        hints: [
          'To reach step n, you either came from step n-1 (1 step) or step n-2 (2 steps)',
          'dp[n] = dp[n-1] + dp[n-2] — this is exactly Fibonacci!',
          'Base cases: dp[1] = 1, dp[2] = 2',
        ],
      },
      {
        id: 'dsa-coin-change',
        title: 'Coin Change',
        description: 'Given coin denominations and an amount, return the fewest number of coins needed to make up that amount. Return -1 if impossible.',
        type: 'coding',
        starterCode: `function coinChange(coins, amount) {
  // dp[i] = minimum coins to make amount i
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;  // 0 coins to make amount 0

  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (coin <= i) {
        dp[i] = Math.min(dp[i], dp[i - coin] + 1);
      }
    }
  }

  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
        testCases: [
          { input: [[1, 5, 10, 25], 36], expected: 3 },
          { input: [[2], 3], expected: -1 },
          { input: [[1, 2, 5], 11], expected: 3 },
        ],
        hints: [
          'dp[i] = min coins to make amount i. Build up from dp[0]=0.',
          'For each amount i, try every coin: dp[i] = min(dp[i], dp[i-coin]+1)',
          'If dp[amount] is still Infinity after filling, return -1',
        ],
      },
    ],
    quiz: [
      {
        question: 'What distinguishes Dynamic Programming from plain recursion?',
        options: [
          'DP uses iteration instead of recursion',
          'DP caches results of subproblems to avoid recomputation',
          'DP only works on sorted inputs',
          'DP requires O(1) space',
        ],
        correct: 1,
        explanation: 'DP memoizes (caches) subproblem results so each unique subproblem is solved only once. Without caching, naive recursion recomputes the same subproblems exponentially many times (e.g., fib(n) is O(2^n) without DP, O(n) with).',
      },
      {
        type: 'fill_blank' as const,
        question: 'The Coin Change DP fills from [BLANK] to [BLANK], using the recurrence: dp[i] = min(dp[i], dp[i - coin] + [BLANK])',
        blanks: ['0', 'amount', '1'],
        explanation: 'Bottom-up DP fills from smallest subproblem (amount=0, zero coins) up to the target. For each amount, we try every coin and take the minimum. The +1 counts the current coin we\'re adding.',
      },
    ],
  },
];

// ── EXTRA FUNDAMENTALS LESSONS ───────────────────────────────────────────────

export const fundamentalsExtraLessons: Lesson[] = [
  {
    id: 'fundamentals-error-handling',
    title: 'Error Handling & Debugging',
    duration: '35 min',
    sections: [
      {
        type: 'text',
        content: 'Errors are inevitable. The difference between a junior and senior engineer is not that seniors write code without bugs — it\'s that seniors build systems that handle errors gracefully, provide clear diagnostic information, and fail safely. Good error handling is part of the feature, not an afterthought.',
      },
      {
        type: 'code',
        language: 'python',
        title: 'Exception Hierarchy & Custom Exceptions',
        content: `# Python exception hierarchy
# BaseException
#   └── Exception
#         ├── ValueError  (bad value: int("abc"))
#         ├── TypeError   (wrong type: len(42))
#         ├── KeyError    (missing dict key: d["x"])
#         ├── IndexError  (out of bounds: arr[100])
#         ├── FileNotFoundError
#         ├── PermissionError
#         ├── ZeroDivisionError
#         └── RuntimeError (generic)

# ── BASIC TRY/EXCEPT ─────────────────────────────────
try:
    result = int(input("Enter number: "))
    print(10 / result)
except ValueError:
    print("Not a valid number")
except ZeroDivisionError:
    print("Cannot divide by zero")
except Exception as e:
    print(f"Unexpected error: {e}")
    raise  # re-raise: don't swallow unexpected errors!
else:
    print("Success!")     # runs only if NO exception
finally:
    print("Always runs")  # cleanup: close files, release resources

# ── CUSTOM EXCEPTIONS ────────────────────────────────
class AppError(Exception):
    """Base exception for this application."""
    pass

class ValidationError(AppError):
    def __init__(self, field: str, message: str):
        self.field = field
        self.message = message
        super().__init__(f"{field}: {message}")

class NotFoundError(AppError):
    def __init__(self, resource: str, id: str):
        super().__init__(f"{resource} with id '{id}' not found")

# Usage
def get_user(user_id: str):
    if not user_id:
        raise ValidationError("user_id", "cannot be empty")
    user = db.find(user_id)
    if not user:
        raise NotFoundError("User", user_id)
    return user

try:
    user = get_user("")
except ValidationError as e:
    print(f"Validation failed on '{e.field}': {e.message}")
except NotFoundError as e:
    print(f"Not found: {e}")`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Error Handling in JavaScript / TypeScript',
        content: `// ── SYNCHRONOUS ERRORS ───────────────────────────────
function parseJSON(str) {
  try {
    return { data: JSON.parse(str), error: null };
  } catch (e) {
    return { data: null, error: e.message };
  }
}

// Custom error classes
class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

class NotFoundError extends AppError {
  constructor(resource) {
    super(\`\${resource} not found\`, 404);
  }
}

class ValidationError extends AppError {
  constructor(field, message) {
    super(\`\${field}: \${message}\`, 400);
    this.field = field;
  }
}

// ── ASYNC ERROR HANDLING ──────────────────────────────
async function fetchUser(id) {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) {
    if (res.status === 404) throw new NotFoundError('User');
    throw new AppError(\`API error: \${res.status}\`, res.status);
  }
  return res.json();
}

// Pattern: don't throw in every layer — handle at boundary
async function handleGetUser(req, res) {
  try {
    const user = await fetchUser(req.params.id);
    res.json(user);
  } catch (err) {
    if (err instanceof NotFoundError) {
      return res.status(404).json({ error: err.message });
    }
    if (err instanceof ValidationError) {
      return res.status(400).json({ error: err.message, field: err.field });
    }
    // Unknown error — log it, return generic message
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
}`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Debugging Techniques',
        content: `// ── CONSOLE METHODS ──────────────────────────────────
console.log('Basic output');
console.error('Prints to stderr, red in browser');
console.warn('Yellow warning');
console.table([{ name: 'Alice', age: 25 }, { name: 'Bob', age: 30 }]);
console.group('User Data');
  console.log('name: Alice');
  console.log('role: admin');
console.groupEnd();
console.time('sort');
arr.sort();
console.timeEnd('sort');  // "sort: 1.23ms"
console.trace();  // print call stack

// ── THE DEBUGGER STATEMENT ────────────────────────────
function processOrder(order) {
  debugger;  // Pauses execution in DevTools/Node inspector
  const total = order.items.reduce((sum, i) => sum + i.price, 0);
  return total;
}
// Run Node: node --inspect-brk app.js
// Then open Chrome: chrome://inspect

// ── COMMON BUGS AND HOW TO FIND THEM ─────────────────

// 1. Undefined is not a function
const user = null;
// user.getName();  // TypeError: Cannot read properties of null
// Fix: optional chaining
const name = user?.getName?.() ?? 'Anonymous';

// 2. Off-by-one errors
const arr = [1, 2, 3, 4, 5];
for (let i = 0; i <= arr.length; i++) {  // BUG: should be <
  console.log(arr[i]);  // undefined on last iteration
}

// 3. Async/await gotcha — forgetting await
async function bad() {
  const data = fetchUser(1);    // returns Promise, not data!
  console.log(data.name);       // undefined
}
async function good() {
  const data = await fetchUser(1);  // wait for it
  console.log(data.name);           // works
}`,
      },
      {
        type: 'keypoints',
        content: '',
        items: [
          'Catch specific exceptions. Don\'t catch Exception/Error as a blanket — you\'ll hide real bugs.',
          'Use finally for cleanup (close files, release locks) regardless of success or failure.',
          'Custom exception classes carry context: field name, status code, resource type. Far more useful than bare strings.',
          'Don\'t swallow errors silently. Either handle them fully, or re-raise. Logging and re-throwing is valid.',
          'debugger statement + node --inspect-brk lets you step through code line by line. More powerful than console.log.',
        ],
      },
    ],
    exercises: [
      {
        id: 'fundamentals-safe-parse',
        title: 'Safe JSON Parser',
        description: 'Write a safeParseJSON function that attempts to parse a JSON string and returns {success: true, data: parsedValue} on success, or {success: false, error: errorMessage} on failure. Never throw.',
        type: 'coding',
        starterCode: `function safeParseJSON(str) {
  // Always returns {success, data} or {success, error}
  // Never throws

}`,
        testCases: [
          { input: ['{"name":"Fanny","age":25}'], expected: { success: true, data: { name: 'Fanny', age: 25 } } },
          { input: ['[1,2,3]'], expected: { success: true, data: [1, 2, 3] } },
          { input: ['invalid json'], expected: { success: false, error: 'Unexpected token \'i\', "invalid json" is not valid JSON' } },
          { input: [''], expected: { success: false, error: 'Unexpected end of JSON input' } },
        ],
        hints: [
          'Wrap JSON.parse in a try/catch block',
          'On success: return { success: true, data: JSON.parse(str) }',
          'On catch: return { success: false, error: e.message }',
        ],
      },
    ],
    quiz: [
      {
        question: 'What is the purpose of the "finally" block in a try/catch/finally statement?',
        options: [
          'To catch errors not caught by the catch block',
          'To run cleanup code that executes regardless of whether an error occurred',
          'To re-throw errors to the calling function',
          'To run code only when the try block succeeds',
        ],
        correct: 1,
        explanation: '"finally" always executes — whether try succeeds, catch handles an error, or even if there\'s a return/throw in catch. Use it to close files, release database connections, or clear timers that must always be cleaned up.',
      },
      {
        type: 'debug' as const,
        question: 'What is wrong with this error handling?',
        code: `async function getUser(id) {
  try {
    const user = await db.findUser(id);
    return user;
  } catch (e) {
    console.log("error occurred");
    // silently continues
  }
}

const user = await getUser(123);
console.log(user.name);  // crashes here`,
        language: 'javascript',
        options: [
          'db.findUser should not be awaited',
          'The catch block swallows the error — getUser returns undefined, causing crash on user.name',
          'console.log should be console.error',
          'The function should not be async',
        ],
        correct: 1,
        explanation: 'The catch block catches the error but doesn\'t re-throw or return a fallback, so getUser() resolves to undefined. Then user.name crashes. Either re-throw (throw e), return a null/default, or handle the null case at the call site.',
      },
    ],
  },
  {
    id: 'fundamentals-memory-types',
    title: 'Memory, Types & How Computers Work',
    duration: '40 min',
    sections: [
      {
        type: 'text',
        content: 'Understanding how computers actually store and manipulate data makes you a dramatically better programmer. Bugs involving floating point, integer overflow, reference vs value semantics, and encoding issues become obvious — not mysterious — once you understand the underlying model.',
      },
      {
        type: 'code',
        language: 'python',
        title: 'Bits, Bytes, Binary & Number Systems',
        content: `# Everything in a computer is 0s and 1s (bits)
# 8 bits = 1 byte

# ── BINARY ───────────────────────────────────────────
bin(42)        # '0b101010' — base 2
hex(255)       # '0xff'     — base 16 (used for memory addresses, colors)
oct(8)         # '0o10'     — base 8

int('101010', 2)   # 42   — binary string to int
int('ff', 16)      # 255  — hex string to int
int('10', 8)       # 8    — octal string to int

# Bit operations (crucial for systems programming and many algorithms)
a, b = 0b1100, 0b1010  # 12, 10

a & b    # 0b1000 = 8   (AND: both must be 1)
a | b    # 0b1110 = 14  (OR: either must be 1)
a ^ b    # 0b0110 = 6   (XOR: exactly one must be 1)
~a       # -13           (NOT: flip all bits, two's complement)
a << 1   # 24            (left shift: multiply by 2)
a >> 1   # 6             (right shift: floor divide by 2)

# Practical bit tricks
n & 1              # check if odd (last bit = 1)
n & (n - 1)        # clear lowest set bit (check if power of 2: n & (n-1) == 0)
n ^ n              # always 0
a ^ b ^ a          # b (XOR twice cancels out — used to swap: a^=b; b^=a; a^=b)

# ── INTEGER SIZES ────────────────────────────────────
import sys
# In Python: integers are arbitrary precision (no overflow)
# In C/Java/Rust: fixed size
# int32: -2^31 to 2^31-1 = -2,147,483,648 to 2,147,483,647
# int64: ±9.2 × 10^18
# uint8: 0 to 255

# Two's complement: how negative numbers are stored
# -1 in int8 = 0b11111111 (flip bits of 1, add 1: 0b00000001 → 0b11111110 → 0b11111111)`,
      },
      {
        type: 'code',
        language: 'python',
        title: 'Floating Point — Why 0.1 + 0.2 ≠ 0.3',
        content: `# Floats are stored in IEEE 754 binary format
# 0.1 in binary is 0.0001100110011... (repeating!) — can't be stored exactly

print(0.1 + 0.2)        # 0.30000000000000004 — NOT 0.3!
print(0.1 + 0.2 == 0.3) # False!

# Fix: use tolerance comparison
import math
math.isclose(0.1 + 0.2, 0.3)   # True (tolerance = 1e-9)
abs(0.1 + 0.2 - 0.3) < 1e-9   # True

# For money: NEVER use float!
from decimal import Decimal
price = Decimal('0.10')
tax   = Decimal('0.025')
total = price + tax  # Exact: 0.125

# Float limits
import sys
sys.float_info.max  # ~1.8e308
sys.float_info.epsilon  # ~2.2e-16 (smallest difference from 1.0)
float('inf')   # positive infinity
float('nan')   # not a number (nan != nan is True!)

# Special values
float('inf') > 1e308   # True
float('nan') == float('nan')  # False! Use math.isnan()

# ── REFERENCE VS VALUE SEMANTICS ─────────────────────
# Primitives (int, float, bool, string): value semantics
a = 5
b = a
b = 10
print(a)  # still 5 — b got a copy

# Objects, lists, dicts: reference semantics
x = [1, 2, 3]
y = x          # y points to SAME list!
y.append(4)
print(x)       # [1, 2, 3, 4] — x was mutated!

y = x.copy()   # shallow copy — top level is new, nested refs shared
import copy
y = copy.deepcopy(x)  # deep copy — fully independent`,
      },
      {
        type: 'code',
        language: 'python',
        title: 'String Encoding — ASCII, UTF-8, Unicode',
        content: `# ASCII: 128 characters (A=65, a=97, 0=48, space=32)
ord('A')    # 65
chr(65)     # 'A'
ord('a') - ord('A')  # 32 (difference is always 32)

# Unicode: 1.1 million possible code points
# UTF-8: variable length encoding (1-4 bytes per character)
# ASCII characters use 1 byte in UTF-8 — backward compatible

s = "Hello, 世界! 🌍"
len(s)           # 12 characters
s.encode('utf-8')  # b'Hello, \\xe4\\xb8\\x96\\xe7\\x95\\x8c! \\xf0\\x9f\\x8c\\x8d'
len(s.encode('utf-8'))  # 18 bytes (Chinese chars = 3 bytes each, emoji = 4)

# Encoding/Decoding
text = "café"
encoded = text.encode('utf-8')   # bytes: b'caf\\xc3\\xa9'
decoded = encoded.decode('utf-8')  # back to string: "café"

# Common encoding bugs
# UnicodeDecodeError: opened file with wrong encoding
with open('file.txt', encoding='utf-8') as f:  # always specify!
    content = f.read()

# String interning (Python optimization)
a = "hello"
b = "hello"
a is b   # True (Python interns short strings — same object!)
a == b   # True (content equal)

x = "hello world"
y = "hello world"
x is y   # may be False (not interned)
x == y   # True`,
      },
      {
        type: 'keypoints',
        content: '',
        items: [
          'Every value in memory is bits. Understanding binary, hex, and two\'s complement makes low-level bugs obvious.',
          'Floating point cannot represent most decimal fractions exactly. Never use == with floats. Use math.isclose() or Decimal for money.',
          'Primitives are passed by value. Objects/lists/dicts are passed by reference. Mutating a passed list changes the original.',
          'UTF-8 encodes Unicode: ASCII chars = 1 byte, common non-ASCII = 2-3 bytes, emoji = 4 bytes. len() counts chars, not bytes.',
          'Bit operations: & (AND), | (OR), ^ (XOR), ~ (NOT), << (shift left = ×2), >> (shift right = ÷2).',
        ],
      },
    ],
    exercises: [
      {
        id: 'fundamentals-bits',
        title: 'Bit Manipulation — Count Set Bits',
        description: 'Write a function countBits(n) that returns the number of 1-bits in the binary representation of n. Example: 13 = 0b1101 → 3 set bits.',
        type: 'coding',
        starterCode: `function countBits(n) {
  // Count the number of 1s in binary representation of n
  // Hint: n & 1 checks lowest bit, n >> 1 shifts right

}`,
        testCases: [
          { input: [13], expected: 3 },
          { input: [0], expected: 0 },
          { input: [255], expected: 8 },
          { input: [1024], expected: 1 },
        ],
        hints: [
          'Use n & 1 to check if the lowest bit is set',
          'Use n >> 1 (or n = Math.floor(n/2)) to remove the lowest bit',
          'Loop until n === 0, counting set bits as you go',
        ],
      },
    ],
    quiz: [
      {
        type: 'code_predict' as const,
        question: 'What does this code output?',
        code: `a = [1, 2, 3]
b = a
b.append(4)
print(len(a))`,
        expected: '4',
        explanation: 'b = a does NOT copy the list. Both a and b point to the same list in memory. When b.append(4) mutates the list, a sees the change too. Use b = a.copy() or b = a[:] for a shallow copy.',
      },
      {
        type: 'fill_blank' as const,
        question: 'The expression 0.1 + 0.2 == 0.3 evaluates to [BLANK] in Python because floating point numbers are stored in [BLANK] format and cannot represent most decimals exactly.',
        blanks: ['False', 'binary (IEEE 754)'],
        explanation: '0.1 in binary is 0.00011001100110011... (repeating) — it\'s impossible to store exactly in a finite number of bits. The tiny rounding errors accumulate, making 0.1 + 0.2 = 0.30000000000000004.',
      },
    ],
  },
];
