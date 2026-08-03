import type { Lesson } from '../../types';

/**
 * Additional Competitive Programming lessons, spread into
 * competitiveProgrammingTopic. Existing lessons cover greedy algorithms,
 * backtracking, bit manipulation, prefix sums, and segment trees.
 *
 * These complete the original wishlist (graph algorithms, union-find, number
 * theory) and add the contest craft that decides results as much as algorithms.
 */
export const competitiveProgrammingExtraLessons: Lesson[] = [
  // ── 1. GRAPH ALGORITHMS ────────────────────────────────────────────────────
  {
    id: 'cp-6',
    title: 'Graph Algorithms for Contests',
    duration: '55 min',
    sections: [
      {
        type: 'text',
        content: 'Graphs appear in a large share of contest problems, often disguised — a grid is a graph, states in a puzzle are a graph, dependencies are a graph. Recognising that and knowing which of five algorithms applies is most of the work; the implementations are short and worth memorising.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Choosing the right shortest-path algorithm',
        content: `THE DECISION TABLE — this is the part worth internalising

  UNWEIGHTED graph, shortest path        -> BFS            O(V + E)
  ALL WEIGHTS EQUAL                      -> BFS
  WEIGHTS 0 or 1 only                    -> 0-1 BFS (deque) O(V + E)
  NON-NEGATIVE weights, one source       -> DIJKSTRA       O((V+E) log V)
  NEGATIVE weights allowed, one source   -> BELLMAN-FORD   O(V * E)
  ALL PAIRS, small V (<= ~400)           -> FLOYD-WARSHALL O(V^3)
  DAG, one source                        -> topological order + relax, O(V+E)

⚠ DIJKSTRA IS WRONG WITH NEGATIVE EDGES. It finalises a node the first
  time it is popped, assuming no cheaper path can appear later — which
  a negative edge breaks. Use Bellman-Ford, which also DETECTS a
  negative cycle: if a V-th relaxation round still improves something,
  a negative cycle exists.

BFS FOR SHORTEST PATH (unweighted)
    queue = [start]; dist[start] = 0
    while queue:
        u = queue.popleft()
        for v in adj[u]:
            if dist[v] is unset:
                dist[v] = dist[u] + 1
                queue.push(v)
  Correct because BFS visits in non-decreasing distance order. Using
  DFS here is a classic wrong answer — it finds *a* path, not the
  shortest.

DIJKSTRA with a priority queue
    push (0, start)
    while pq:
        (d, u) = pop_min()
        if d > dist[u]: continue        # stale entry, skip it
        for (v, w) in adj[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                push (dist[v], v)
  ⚠ The staleness check matters. Without a decrease-key operation you
    push duplicates, and skipping outdated pops is what keeps it correct
    and fast.

TOPOLOGICAL SORT (Kahn's algorithm) — for dependency ordering
    compute in-degrees; queue every node with in-degree 0
    pop, append to order, decrement neighbours, enqueue new zeros
  ⚠ If the output is shorter than V, the graph has a CYCLE. That is the
    standard cycle-detection test for a directed graph.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Spanning trees, components, and grids',
        content: `MINIMUM SPANNING TREE — connect everything at least cost
  KRUSKAL  sort edges by weight, add an edge if it joins two different
           components (union-find answers that). O(E log E). Easiest to
           write when you already have DSU.
  PRIM     grow from one node, always taking the cheapest edge leaving
           the tree. O(E log V) with a heap. Better on dense graphs.

CONNECTED COMPONENTS: repeated BFS or DFS from each unvisited node, or
  union-find. Counting components is an extremely common subproblem.

⚠ GRIDS ARE GRAPHS. A great many "grid" problems are just BFS:
    directions = [(0,1),(0,-1),(1,0),(-1,0)]        # 4-directional
    for (dr, dc) in directions:
        nr, nc = r + dr, c + dc
        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != wall:
            ...
  Recognising this converts a large family of problems into one you
  have already solved. Watch for 8-directional variants.

MULTI-SOURCE BFS: push EVERY starting cell before the loop begins, all
  at distance 0. This solves "distance to the nearest X" for all cells
  in one pass rather than running BFS from each source — a frequent and
  large optimisation.

STATE-SPACE BFS: the node does not have to be a position. It can be
  (position, keys collected) or (position, fuel remaining). If the
  state fits in memory, BFS over states works exactly the same way.

⚠ REPRESENTATION MATTERS FOR PERFORMANCE
  adjacency list   O(V + E) space — the default for contests
  adjacency matrix O(V^2) space — only for small dense graphs, but O(1)
                   edge lookup and required by Floyd-Warshall
  ⚠ Watch for MULTI-EDGES and SELF-LOOPS. Problems rarely say they are
    absent, and code assuming otherwise fails on a hidden test.

⚠ RECURSION DEPTH: a DFS over 10^5 nodes will stack overflow in many
  languages at default limits. Either raise the limit or write it
  iteratively with an explicit stack.`,
      },
      {
        type: 'warning',
        title: 'Dijkstra silently produces wrong answers on negative edges',
        content: 'It does not crash or loop — it returns a plausible but incorrect result, which is the worst failure mode in a contest because you will not suspect the algorithm. The moment a problem allows negative weights, switch to Bellman-Ford, which also tells you whether a negative cycle exists.',
      },
      {
        type: 'tip',
        title: 'Ask "is this a graph?" early',
        content: 'Grids, state puzzles, dependency chains, word ladders, and transformation problems are all graphs. If you can define what a node is and what an edge is, you can usually reach for BFS or Dijkstra directly — and that reframing is often the entire difficulty of the problem.',
      },
      {
        type: 'keypoints',
        items: [
          'BFS for unweighted shortest paths; DFS finds a path, not the shortest.',
          'Dijkstra needs non-negative weights; Bellman-Ford handles negatives and detects negative cycles.',
          'Floyd-Warshall gives all pairs in O(V^3), practical only for small V.',
          'Topological sort ordering shorter than V means the directed graph has a cycle.',
          'Kruskal pairs naturally with union-find; Prim suits dense graphs.',
          'Grids are graphs, and multi-source BFS solves "nearest X for every cell" in one pass.',
          'Deep DFS overflows the stack at contest input sizes — go iterative or raise the limit.',
        ],
      },
    ],
    exercises: [
      {
        id: 'cp-6-ex1',
        title: 'BFS Shortest Path on a Grid',
        description: 'Implement the pattern most grid problems reduce to. shortestPath(grid, start, end) takes a 2D array where 0 is passable and 1 is a wall, plus [row, col] coordinates, and returns the fewest 4-directional steps from start to end, or -1 if unreachable. Return 0 when start equals end, and -1 if either endpoint is a wall or out of bounds.',
        type: 'coding',
        starterCode: `function shortestPath(grid, start, end) {
  // BFS from start, expanding 4-directionally, tracking distance
}`,
        solution: `function shortestPath(grid, start, end) {
  const rows = grid.length;
  if (rows === 0) return -1;
  const cols = grid[0].length;

  const inBounds = (r, c) => r >= 0 && r < rows && c >= 0 && c < cols;
  const [sr, sc] = start;
  const [er, ec] = end;
  if (!inBounds(sr, sc) || !inBounds(er, ec)) return -1;
  if (grid[sr][sc] === 1 || grid[er][ec] === 1) return -1;
  if (sr === er && sc === ec) return 0;

  const dist = Array.from({ length: rows }, () => new Array(cols).fill(-1));
  dist[sr][sc] = 0;
  let queue = [[sr, sc]];
  const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];

  while (queue.length > 0) {
    const next = [];
    for (const [r, c] of queue) {
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (!inBounds(nr, nc) || grid[nr][nc] === 1 || dist[nr][nc] !== -1) continue;
        dist[nr][nc] = dist[r][c] + 1;
        if (nr === er && nc === ec) return dist[nr][nc];
        next.push([nr, nc]);
      }
    }
    queue = next;
  }
  return -1;
}`,
        testCases: [
          {
            input: [[[0, 0, 0], [1, 1, 0], [0, 0, 0]], [0, 0], [2, 2]],
            expected: 4,
            label: 'Around the wall',
          },
          {
            input: [[[0, 1], [1, 0]], [0, 0], [1, 1]],
            expected: -1,
            label: 'Diagonally blocked — no 4-directional route',
          },
          {
            input: [[[0, 0, 0]], [0, 0], [0, 2]],
            expected: 2,
            label: 'Straight line',
          },
          {
            input: [[[0]], [0, 0], [0, 0]],
            expected: 0,
            label: 'Already there',
          },
          {
            input: [[[0, 0], [0, 1]], [0, 0], [1, 1]],
            expected: -1,
            label: 'Destination is a wall',
          },
        ],
        hints: [
          'Mark distance when you ENQUEUE, not when you dequeue, or nodes get added twice.',
          'A distance array doubles as the visited set.',
          'Returning as soon as you reach the end avoids exploring the rest of the grid.',
        ],
      },
      {
        id: 'cp-6-ex2',
        title: 'Topological Sort With Cycle Detection',
        description: 'Implement Kahn\'s algorithm. topoSort(n, edges) takes a node count (nodes are 0..n-1) and directed edges as [from, to] pairs, returning a valid ordering, or null if a cycle exists. Among nodes available at the same time, always take the SMALLEST index so the result is deterministic.',
        type: 'coding',
        starterCode: `function topoSort(n, edges) {
  // in-degrees, then repeatedly take the smallest available node;
  // an output shorter than n means a cycle
}`,
        solution: `function topoSort(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  const inDegree = new Array(n).fill(0);

  for (const [from, to] of edges) {
    adj[from].push(to);
    inDegree[to]++;
  }

  const available = [];
  for (let i = 0; i < n; i++) if (inDegree[i] === 0) available.push(i);

  const order = [];
  while (available.length > 0) {
    available.sort((a, b) => a - b);
    const u = available.shift();
    order.push(u);
    for (const v of adj[u]) {
      inDegree[v]--;
      if (inDegree[v] === 0) available.push(v);
    }
  }
  return order.length === n ? order : null;
}`,
        testCases: [
          {
            input: [4, [[0, 1], [1, 2], [2, 3]]],
            expected: [0, 1, 2, 3],
            label: 'A simple chain',
          },
          {
            input: [3, [[0, 1], [0, 2]]],
            expected: [0, 1, 2],
            label: 'Ties broken by smallest index',
          },
          {
            input: [2, [[0, 1], [1, 0]]],
            expected: null,
            label: 'A cycle has no valid ordering',
          },
          {
            input: [3, []],
            expected: [0, 1, 2],
            label: 'No dependencies at all',
          },
        ],
        hints: [
          'A node is available once its in-degree reaches zero.',
          'Sorting the available list keeps the output deterministic.',
          'If fewer than n nodes come out, something was never freed — that is the cycle.',
        ],
      },
    ],
    quiz: [
      {
        question: 'A problem has non-negative edge weights and asks for the shortest path from one source. Which algorithm?',
        options: [
          'BFS',
          'Dijkstra — BFS only gives shortest paths when every edge costs the same',
          'Floyd-Warshall',
          'DFS',
        ],
        correct: 1,
        explanation: 'BFS explores in order of edge count, which equals distance only for uniform weights. Dijkstra explores in order of accumulated cost using a priority queue. Floyd-Warshall would work but computes all pairs at O(V^3), which is wasteful for a single source.',
      },
      {
        question: 'Why does Dijkstra fail on graphs with negative edge weights?',
        options: [
          'It runs forever',
          'It finalises a node the first time it is popped, assuming no cheaper route can appear later — a negative edge can create exactly that, so it returns a wrong answer silently',
          'The priority queue cannot store negative values',
          'It throws an error',
        ],
        correct: 1,
        explanation: 'The greedy correctness argument depends on all weights being non-negative. With a negative edge the algorithm produces a plausible but incorrect result rather than failing loudly, which makes it particularly dangerous in a contest. Bellman-Ford handles this and detects negative cycles.',
      },
        {
        type: 'fill_blank',
        question: 'If a topological sort produces fewer than V nodes, the directed graph contains a [BLANK]. Pushing every source cell into the queue before starting is called [BLANK]-source BFS, which finds the distance to the nearest source for every cell in one pass.',
        blanks: ['cycle', 'multi'],
        explanation: 'Nodes inside a cycle never reach in-degree zero, so they are never emitted — which makes Kahn\'s algorithm a cycle detector as well as a sorter. Multi-source BFS avoids running a separate search from each source, turning an O(sources x cells) approach into a single O(cells) pass.',
      },
      {
        question: 'A DFS over 100,000 nodes crashes. What is the most likely cause?',
        options: [
          'The graph has a cycle',
          'Stack overflow from recursion depth — rewrite it iteratively with an explicit stack, or raise the recursion limit',
          'Insufficient memory for the adjacency list',
          'An integer overflow',
        ],
        correct: 1,
        explanation: 'Default recursion limits are far below typical contest input sizes, and a path-shaped graph produces depth equal to the node count. An explicit stack removes the limit entirely and is the safer default for large inputs.',
      },
    ],
  },

  // ── 2. UNION-FIND ──────────────────────────────────────────────────────────
  {
    id: 'cp-7',
    title: 'Union-Find (Disjoint Set Union)',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Union-find answers one question extremely fast: are these two things in the same group, and can I merge two groups? That sounds narrow, and it turns out to solve a surprising range of problems — connectivity, cycle detection, Kruskal\'s MST, and grouping under equivalence rules. It is also short enough to memorise.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The structure and its two optimisations',
        content: `THE IDEA: each set is a tree, identified by its root. Two elements are
in the same set exactly when they have the same root.

  parent[i] = i initially — every element is its own set

  FIND(x)   follow parent pointers to the root
  UNION(a,b) attach one root to the other

⚠ THE NAIVE VERSION DEGRADES TO O(n) PER OPERATION. Repeated unions can
  build a long chain, and every find walks it. Two optimisations fix
  this, and you should always write both:

1. PATH COMPRESSION — during find, point every node directly at the root
     function find(x):
         if parent[x] != x:
             parent[x] = find(parent[x])      # flatten on the way back
         return parent[x]
   The next find on any of those nodes is immediate.

2. UNION BY RANK (or size) — attach the SHORTER tree under the taller
     function union(a, b):
         ra, rb = find(a), find(b)
         if ra == rb: return false            # already together
         if rank[ra] < rank[rb]: swap(ra, rb)
         parent[rb] = ra
         if rank[ra] == rank[rb]: rank[ra]++
         return true
   Without this, attaching arbitrarily can build tall trees.

TOGETHER the amortised cost is O(alpha(n)) — the inverse Ackermann
function, which is below 5 for any input that fits in the universe.
Treat it as effectively constant.

⚠ UNION RETURNING A BOOLEAN IS THE USEFUL DESIGN. Returning false when
  the elements were already connected gives you cycle detection and
  Kruskal's edge test for free, with no extra code.

TRACKING COMPONENT COUNT: start at n and decrement on every successful
union. Answering "how many groups are there?" then costs nothing.
Tracking SIZE per root is equally cheap and often asked for.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Where it shows up',
        content: `KRUSKAL'S MST — the canonical application
    sort edges by weight
    for (w, u, v) in edges:
        if union(u, v):          # false means it would form a cycle
            total += w
    The union return value IS the cycle check. This is why Kruskal is
    the easier MST to write once you have DSU.

CYCLE DETECTION IN AN UNDIRECTED GRAPH
    for each edge (u, v):
        if not union(u, v): a cycle exists
  (For a DIRECTED graph use topological sort instead — DSU does not
  capture direction.)

CONNECTED COMPONENTS after a series of merges, and answering
  connectivity queries in near-constant time.

GROUPING BY EQUIVALENCE: "these accounts share an email, merge them",
  "these strings are equivalent under these swaps". Any transitive
  relation is a union-find problem.

⚠ OFFLINE TRICK: DSU can only merge, never split. When a problem asks
  about DISCONNECTING things over time, process the queries in REVERSE
  — deletions become additions and the whole problem becomes tractable.
  This reversal is a standard and genuinely surprising technique.

WEIGHTED / DSU WITH PARITY: store an offset to the parent to answer
  relative questions ("is x in the same group as y, and on the same
  side?"). Used for bipartiteness checking and equation-consistency
  problems.

IMPLEMENTATION NOTES FOR CONTESTS
  • use arrays, not maps, when elements are 0..n-1 — much faster
  • if the elements are strings or arbitrary ids, map them to indices
    first rather than using a dictionary inside find
  • write find ITERATIVELY if n is large, since the recursive version
    can overflow the stack before path compression has flattened
    anything`,
      },
      {
        type: 'warning',
        title: 'Union-find cannot undo a merge',
        content: 'The structure only ever combines sets — there is no split operation, because path compression destroys the information needed to reverse it. When a problem removes edges over time, process the queries in reverse so removals become additions. Trying to implement deletion directly is a dead end.',
      },
      {
        type: 'tip',
        title: 'Memorise it — it is fifteen lines',
        content: 'Union-find is short enough to write from memory and appears often enough to be worth it. Having it ready as a template with path compression, union by rank, a boolean return, and a component counter means several categories of problem become almost immediate.',
      },
      {
        type: 'keypoints',
        items: [
          'Each set is a tree identified by its root; same root means same set.',
          'Always write both path compression and union by rank — naive DSU degrades to O(n).',
          'Together they give effectively constant amortised time.',
          'Have union return false when already connected — that is cycle detection for free.',
          'Kruskal\'s MST is Kruskal plus that boolean; component count is a decrement per merge.',
          'DSU works for undirected cycles; use topological sort for directed graphs.',
          'It cannot split — process deletion queries in reverse so removals become merges.',
        ],
      },
    ],
    exercises: [
      {
        id: 'cp-7-ex1',
        title: 'Implement Union-Find',
        description: 'Build the structure. dsu(n, operations) starts with n singleton sets (0..n-1) and processes ["union", a, b] and ["find", a, b] operations. Return { results, components } where results contains a boolean for every "union" (true if it merged, false if already connected) and for every "find" (true if a and b are in the same set), in operation order — and components is the final number of disjoint sets.',
        type: 'coding',
        starterCode: `function dsu(n, operations) {
  // path compression + union by rank; union returns whether it merged
}`,
        solution: `function dsu(n, operations) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const rank = new Array(n).fill(0);
  let components = n;

  function find(x) {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];   // path halving
      x = parent[x];
    }
    return x;
  }

  function union(a, b) {
    let ra = find(a);
    let rb = find(b);
    if (ra === rb) return false;
    if (rank[ra] < rank[rb]) { const t = ra; ra = rb; rb = t; }
    parent[rb] = ra;
    if (rank[ra] === rank[rb]) rank[ra]++;
    components--;
    return true;
  }

  const results = [];
  for (const [op, a, b] of operations) {
    if (op === 'union') results.push(union(a, b));
    else if (op === 'find') results.push(find(a) === find(b));
  }
  return { results, components };
}`,
        testCases: [
          {
            input: [4, [['union', 0, 1], ['union', 2, 3], ['find', 0, 1], ['find', 0, 2]]],
            expected: { results: [true, true, true, false], components: 2 },
            label: 'Two pairs merged into two components',
          },
          {
            input: [3, [['union', 0, 1], ['union', 0, 1]]],
            expected: { results: [true, false], components: 2 },
            label: 'The second union is a no-op — that is the cycle check',
          },
          {
            input: [3, [['union', 0, 1], ['union', 1, 2], ['find', 0, 2]]],
            expected: { results: [true, true, true], components: 1 },
            label: 'Connectivity is transitive',
          },
          { input: [3, []], expected: { results: [], components: 3 }, label: 'No operations' },
        ],
        hints: [
          'Path halving inside a while loop avoids recursion entirely.',
          'Only decrement the component count on a successful merge.',
          'Union returning false is what makes Kruskal trivial.',
        ],
      },
      {
        id: 'cp-7-ex2',
        title: 'Kruskal\'s Minimum Spanning Tree',
        description: 'Use DSU for its canonical application. kruskal(n, edges) takes a node count and edges as [u, v, weight], and returns { weight, edgeCount } — the total weight of a minimum spanning tree and how many edges it uses. Sort by weight ascending, breaking ties by the order given. If the graph is disconnected, return the minimum spanning FOREST, so edgeCount will be less than n-1.',
        type: 'coding',
        starterCode: `function kruskal(n, edges) {
  // sort by weight, add an edge only if it connects two components
}`,
        solution: `function kruskal(n, edges) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };

  const sorted = edges
    .map((e, i) => ({ e, i }))
    .sort((a, b) => a.e[2] - b.e[2] || a.i - b.i)
    .map(x => x.e);

  let weight = 0;
  let edgeCount = 0;
  for (const [u, v, w] of sorted) {
    const ru = find(u);
    const rv = find(v);
    if (ru === rv) continue;
    parent[rv] = ru;
    weight += w;
    edgeCount++;
  }
  return { weight, edgeCount };
}`,
        testCases: [
          {
            input: [4, [[0, 1, 1], [1, 2, 2], [2, 3, 3], [0, 3, 10]]],
            expected: { weight: 6, edgeCount: 3 },
            label: 'The expensive edge is skipped',
          },
          {
            input: [3, [[0, 1, 5], [0, 1, 1]]],
            expected: { weight: 1, edgeCount: 1 },
            label: 'Cheaper parallel edge wins; node 2 stays isolated',
          },
          {
            input: [4, [[0, 1, 1], [2, 3, 1]]],
            expected: { weight: 2, edgeCount: 2 },
            label: 'Disconnected graph gives a spanning forest',
          },
          { input: [3, []], expected: { weight: 0, edgeCount: 0 }, label: 'No edges' },
        ],
        hints: [
          'Keep the original index so equal weights sort deterministically.',
          'Skipping an edge whose endpoints already share a root is the cycle check.',
          'A connected graph yields exactly n-1 edges.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why must union-find use both path compression and union by rank?',
        options: [
          'Only one is needed; the other is optional',
          'Without them the trees can become long chains and each find degrades to O(n) — together they give effectively constant amortised time',
          'They reduce memory usage',
          'They are required for correctness',
        ],
        correct: 1,
        explanation: 'Both are performance optimisations rather than correctness requirements, but without them repeated unions can build a path-shaped tree that every find must walk. Combined, the amortised cost is the inverse Ackermann function, which is below 5 for any realistic input.',
      },
      {
        question: 'How does union-find make Kruskal\'s algorithm straightforward?',
        options: [
          'It sorts the edges',
          'Union returns false when the endpoints are already connected, so that single value is the cycle check — add the edge only when union succeeds',
          'It computes edge weights',
          'It finds the shortest path first',
        ],
        correct: 1,
        explanation: 'Kruskal must skip any edge that would create a cycle, which is exactly "are these two already in the same component?". Designing union to report whether it merged folds that test into the operation you were performing anyway.',
      },
      {
        type: 'fill_blank',
        question: 'Path [BLANK] points nodes directly at the root during find, flattening the tree for later queries. Because DSU cannot split sets, problems involving deletions are solved by processing the queries in [BLANK].',
        blanks: ['compression', 'reverse'],
        explanation: 'Flattening on the way back from a find means subsequent lookups on those nodes are immediate. Reversing the query order turns each deletion into an addition, which the structure handles — a standard technique worth recognising because the forward version looks impossible.',
      },
      {
        question: 'Which problem is union-find NOT suited to?',
        options: [
          'Counting connected components',
          'Detecting a cycle in a DIRECTED graph — DSU has no notion of direction, so use topological sort instead',
          'Kruskal\'s minimum spanning tree',
          'Grouping items under an equivalence relation',
        ],
        correct: 1,
        explanation: 'Union-find models symmetric, transitive relationships, which is exactly undirected connectivity. Direction is invisible to it, so a directed cycle cannot be detected this way — Kahn\'s algorithm producing fewer than V nodes is the standard test there.',
      },
    ],
  },

  // ── 3. NUMBER THEORY ───────────────────────────────────────────────────────
  {
    id: 'cp-8',
    title: 'Number Theory & Modular Arithmetic',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Contest problems constantly say "output the answer modulo 1000000007". That is not decoration — it means the real answer is astronomically large and the entire solution must be computed in modular arithmetic. Knowing the handful of rules involved turns a category of problems from impossible into routine.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Modular arithmetic and fast exponentiation',
        content: `WHY 1000000007? It is prime and fits comfortably in a 32-bit signed
integer, so products of two values below it fit in 64 bits without
overflow. (998244353 is the other common choice, used because it suits
number-theoretic transforms.)

THE RULES THAT DISTRIBUTE
  (a + b) mod m = ((a mod m) + (b mod m)) mod m
  (a - b) mod m = ((a mod m) - (b mod m) + m) mod m     <- the + m matters
  (a * b) mod m = ((a mod m) * (b mod m)) mod m

⚠ SUBTRACTION CAN GO NEGATIVE. In most languages -3 % 7 is -3, not 4.
  Always add m before the final mod.

⚠ DIVISION DOES NOT DISTRIBUTE. (a / b) mod m is NOT (a mod m)/(b mod m).
  You must multiply by the MODULAR INVERSE — see below.

⚠ TAKE THE MOD AT EVERY STEP, not only at the end. Waiting until the end
  overflows long before you get there.

FAST EXPONENTIATION (binary exponentiation) — O(log n)
    function power(base, exp, mod):
        result = 1
        base = base mod mod
        while exp > 0:
            if exp is odd: result = result * base mod mod
            base = base * base mod mod
            exp = exp / 2 (integer division)
        return result
  Computing 2^1000000 mod m takes about 20 iterations rather than a
  million. This is the single most reused number-theory routine.

MODULAR INVERSE — how to divide
  When m is PRIME, Fermat's little theorem gives:
      inverse(a) = power(a, m - 2, m)
  Then (a / b) mod m becomes (a * inverse(b)) mod m.
  ⚠ This requires m prime and a not divisible by m. For a composite
    modulus use the extended Euclidean algorithm instead.
  This is exactly why contest moduli are prime.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Primes, GCD, and combinatorics',
        content: `SIEVE OF ERATOSTHENES — all primes up to n in O(n log log n)
    is_prime = [true] * (n+1); is_prime[0] = is_prime[1] = false
    for i from 2 while i*i <= n:
        if is_prime[i]:
            for j from i*i step i: is_prime[j] = false
  ⚠ Start the inner loop at i*i — smaller multiples already had a
    smaller factor strike them out.
  A LINEAR SIEVE also records the smallest prime factor of every
  number, which makes factorising many values almost free afterwards.

TRIAL DIVISION for a single number: test divisors up to sqrt(n) only.
  If no divisor exists below the square root, none exists above it.

GCD via Euclid — the whole algorithm is one line
    gcd(a, b) = b == 0 ? a : gcd(b, a mod b)
  LCM(a, b) = a / gcd(a, b) * b
  ⚠ Divide BEFORE multiplying, or the intermediate product overflows.

COMBINATORICS UNDER A MODULUS
  nCr = n! / (r! * (n-r)!) — but that division needs inverses.
  PRECOMPUTE factorials and their inverses once:
      fact[i] = fact[i-1] * i mod m
      invFact[n] = power(fact[n], m-2, m)
      invFact[i] = invFact[i+1] * (i+1) mod m      # walk downward
  Then every nCr query is O(1):
      nCr = fact[n] * invFact[r] mod m * invFact[n-r] mod m

OTHER USEFUL FACTS
  • the number of divisors of n comes from its prime factorisation:
    multiply (exponent + 1) across all prime factors
  • a x b = gcd(a,b) x lcm(a,b)
  • Euler's totient counts integers below n coprime to it
  • Chinese Remainder Theorem combines congruences with coprime moduli

⚠ WATCH FOR OVERFLOW EVEN WITH A MODULUS. Two values just under 10^9
  multiply to nearly 10^18, which fits in a 64-bit signed integer but
  NOT in 32 bits. In JavaScript, values beyond 2^53 lose precision
  entirely — use BigInt when the intermediate product can exceed that.`,
      },
      {
        type: 'warning',
        title: 'Modular division requires an inverse, not a division',
        content: 'Writing (a / b) % m gives a wrong answer, usually without any sign that something failed. Under a prime modulus, divide by multiplying with the modular inverse: a * power(b, m-2, m) % m. This is precisely why contest problems specify a prime modulus, and forgetting it is one of the most common silent errors.',
      },
      {
        type: 'tip',
        title: 'Keep binary exponentiation as a template',
        content: 'Fast power appears in modular inverses, combinatorics, matrix exponentiation for linear recurrences, and cryptography exercises. It is ten lines and reused constantly — having it memorised removes a step from a whole family of problems.',
      },
      {
        type: 'keypoints',
        items: [
          'Contest moduli are prime and sized so that a product of two values fits in 64 bits.',
          'Addition, subtraction, and multiplication distribute over the modulus; division does not.',
          'Add m before the final mod on subtraction, or the result can be negative.',
          'Binary exponentiation computes a^n mod m in O(log n) and is the most reused routine.',
          'Under a prime modulus the inverse of a is a^(m-2), which is how you divide.',
          'The sieve finds all primes to n in near-linear time; start the inner loop at i*i.',
          'Precomputed factorials and inverse factorials make every nCr query O(1).',
        ],
      },
    ],
    exercises: [
      {
        id: 'cp-8-ex1',
        title: 'Binary Exponentiation',
        description: 'Implement the routine everything else depends on. modPow(base, exponent, modulus) computes base^exponent mod modulus in O(log exponent) using squaring. Return 0 if modulus is 1, and 1 when the exponent is 0 (for any modulus above 1). Use BigInt internally so intermediate products do not lose precision, and return a Number.',
        type: 'coding',
        starterCode: `function modPow(base, exponent, modulus) {
  // square the base each round; multiply into the result when the
  // current exponent bit is 1
}`,
        solution: `function modPow(base, exponent, modulus) {
  if (modulus === 1) return 0;

  let result = BigInt(1);
  let b = BigInt(base) % BigInt(modulus);
  let e = BigInt(exponent);
  const m = BigInt(modulus);
  const two = BigInt(2);

  while (e > BigInt(0)) {
    if (e % two === BigInt(1)) result = (result * b) % m;
    b = (b * b) % m;
    e = e / two;
  }
  return Number(result);
}`,
        testCases: [
          { input: [2, 10, 1000000007], expected: 1024, label: '2^10 fits directly' },
          { input: [2, 0, 7], expected: 1, label: 'Anything to the power 0' },
          { input: [3, 100, 7], expected: 4, label: 'A large exponent under a small modulus' },
          { input: [5, 3, 1], expected: 0, label: 'Everything is 0 mod 1' },
          {
            input: [123456789, 5, 1000000007],
            expected: 880392912,
            label: 'Large base and modulus — needs BigInt',
          },
        ],
        hints: [
          'Reduce the base modulo m before starting.',
          'Square the base every iteration regardless; multiply into the result only on odd exponents.',
          'Integer-divide the exponent by 2 each round.',
        ],
      },
      {
        id: 'cp-8-ex2',
        title: 'Sieve of Eratosthenes',
        description: 'Generate primes efficiently. sieve(n) returns all prime numbers from 2 to n inclusive, in ascending order. Return an empty array for n below 2. Start the inner marking loop at i*i, since smaller multiples of i already have a smaller prime factor.',
        type: 'coding',
        starterCode: `function sieve(n) {
  // mark composites; the inner loop starts at i*i
}`,
        solution: `function sieve(n) {
  if (n < 2) return [];

  const isPrime = new Array(n + 1).fill(true);
  isPrime[0] = false;
  isPrime[1] = false;

  for (let i = 2; i * i <= n; i++) {
    if (!isPrime[i]) continue;
    for (let j = i * i; j <= n; j += i) isPrime[j] = false;
  }

  const primes = [];
  for (let i = 2; i <= n; i++) if (isPrime[i]) primes.push(i);
  return primes;
}`,
        testCases: [
          { input: [10], expected: [2, 3, 5, 7], label: 'Primes up to 10' },
          { input: [2], expected: [2], label: 'The smallest prime' },
          { input: [1], expected: [], label: 'Nothing below 2' },
          {
            input: [30],
            expected: [2, 3, 5, 7, 11, 13, 17, 19, 23, 29],
            label: 'Primes up to 30',
          },
          { input: [0], expected: [], label: 'Zero' },
        ],
        hints: [
          'The outer loop only needs to reach sqrt(n).',
          'Starting the inner loop at i*i skips work already done.',
          'Remember 0 and 1 are not prime.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why do contest problems specify a modulus of 1000000007?',
        options: [
          'It is the largest 32-bit integer',
          'It is prime and small enough that the product of two values below it fits in 64 bits — and being prime allows modular inverses via Fermat\'s little theorem',
          'It is a random convention',
          'It makes results easier to read',
        ],
        correct: 1,
        explanation: 'Primality is the important part: it means every non-zero value has a modular inverse computable as a^(m-2), which is how division works under a modulus. The size ensures intermediate products stay within 64-bit range.',
      },
      {
        question: 'How do you compute (a / b) mod m when m is prime?',
        options: [
          'Divide a by b, then take the modulus',
          'Multiply a by the modular inverse of b, where inverse(b) = b^(m-2) mod m',
          'Take a mod m and divide by b mod m',
          'Division is not possible under a modulus',
        ],
        correct: 1,
        explanation: 'Division does not distribute over a modulus. Fermat\'s little theorem gives b^(m-1) = 1 mod m for prime m, so b^(m-2) is the multiplicative inverse. Computing it with binary exponentiation makes modular division a multiplication.',
      },
      {
        type: 'fill_blank',
        question: 'Binary exponentiation computes a^n mod m in O(log n) by repeatedly [BLANK] the base. In the sieve of Eratosthenes, the inner marking loop starts at i*[BLANK] because smaller multiples already have a smaller prime factor.',
        blanks: ['squaring', 'i'],
        explanation: 'Squaring the base each round means the exponent halves, so a million-step calculation becomes about twenty. Starting at i squared avoids re-marking numbers like 2i and 3i, which were already struck out when processing 2 and 3.',
      },
      {
        question: 'Why must you add m before taking the modulus after a subtraction?',
        options: [
          'To make the result larger',
          'Because most languages return a negative value for a negative operand — -3 % 7 is -3, not 4 — so adding m first keeps the result in range',
          'It improves performance',
          'It is only necessary for prime moduli',
        ],
        correct: 1,
        explanation: 'The mathematical definition of modulo yields a non-negative result, but C, Java, and JavaScript follow the sign of the dividend. Writing ((a - b) % m + m) % m normalises it, and forgetting this produces wrong answers that are easy to miss.',
      },
    ],
  },

  // ── 4. SEARCH PATTERNS ─────────────────────────────────────────────────────
  {
    id: 'cp-9',
    title: 'Two Pointers, Sliding Window & Binary Search on the Answer',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'These three patterns turn quadratic brute force into linear or logarithmic solutions, and between them they cover a large share of contest problems. Binary search on the answer in particular is the one that feels like a trick the first time and then keeps applying everywhere.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Two pointers and sliding window',
        content: `TWO POINTERS — usually on a SORTED array, moving inward or together

  Find a pair summing to a target:
    left = 0; right = n - 1
    while left < right:
        s = a[left] + a[right]
        if s == target: found
        elif s < target: left++          # need more, move the small end
        else: right--                     # need less, move the big end
  O(n) instead of O(n^2), and correct only because sorting means moving
  a pointer changes the sum in a known direction.

  Also used for: removing duplicates in place, merging two sorted
  arrays, partitioning, and three-sum (fix one element, two-pointer the
  rest).

SLIDING WINDOW — a contiguous range that grows and shrinks

  FIXED SIZE: add the entering element, remove the leaving one.
    for i in 0..n-1:
        sum += a[i]
        if i >= k: sum -= a[i - k]
        if i >= k - 1: record(sum)

  VARIABLE SIZE: expand right until the window is invalid, then shrink
  from the left until it is valid again.
    left = 0
    for right in 0..n-1:
        add a[right] to the window
        while window is invalid:
            remove a[left]; left++
        best = max(best, right - left + 1)

  ⚠ Each element enters once and leaves once, so this is O(n) despite
    the nested loop. That surprises people reading it as O(n^2).

  Applies to: longest substring without repeats, smallest subarray with
  sum at least K, longest window with at most K distinct values.

⚠ WHEN SLIDING WINDOW DOES NOT WORK: it needs the validity condition to
  be MONOTONIC — once a window is invalid, extending it further right
  cannot make it valid again. With negative numbers, "subarray sum at
  least K" breaks that assumption, and you need prefix sums with a map
  instead. Check this before reaching for the pattern.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Binary search, and searching the answer space',
        content: `BINARY SEARCH ON AN ARRAY is straightforward. The version worth real
attention is BINARY SEARCH ON THE ANSWER.

THE INSIGHT: when checking "is X achievable?" is easy, but finding the
best X directly is hard, binary search over the ANSWER SPACE.

  It works whenever the predicate is MONOTONIC: if X works, everything
  above (or below) it also works. That monotonicity is the entire
  requirement — verify it before writing the search.

  TEMPLATE (finding the smallest workable value)
    lo = lowest conceivable answer
    hi = highest conceivable answer
    while lo < hi:
        mid = lo + (hi - lo) / 2          # avoids overflow
        if feasible(mid): hi = mid         # mid works, try smaller
        else:             lo = mid + 1     # mid fails, must go higher
    return lo

WORKED EXAMPLE — "split an array into k parts, minimising the largest part"
  Finding the optimal split directly is hard. But "can we do it with
  every part at most X?" is a simple greedy pass:
    feasible(X): walk the array, start a new part whenever adding the
                 next element would exceed X; return partsUsed <= k
  And it is monotonic: if X works, any larger X also works. So binary
  search X between max(element) and sum(array).

  Complexity becomes O(n log(sum)) — the check is O(n) and the search
  adds a log factor.

OTHER PROBLEMS IN THIS SHAPE
  • minimum capacity to ship packages within D days
  • minimum eating speed to finish within H hours
  • maximum minimum distance when placing K items
  • smallest maximum wait time
  The phrasing "minimise the maximum" or "maximise the minimum" is a
  very strong signal for this technique.

⚠ FOR REAL-VALUED ANSWERS, iterate a fixed number of times (100 is
  ample) rather than comparing floats for equality, or the loop may
  never terminate.

⚠ OFF-BY-ONE IS THE USUAL BUG. Decide whether you are finding the first
  true or the last true, keep the invariant consistent, and test on
  arrays of size 0, 1, and 2 — that catches nearly all of them.`,
      },
      {
        type: 'warning',
        title: 'Sliding window needs a monotonic validity condition',
        content: 'The pattern assumes that once a window becomes invalid, extending it rightward cannot fix it — which is what justifies only ever moving the left pointer forward. Negative numbers break this for sum-based conditions, and applying the pattern anyway produces a plausible wrong answer. Confirm monotonicity before using it.',
      },
      {
        type: 'tip',
        title: 'Let the constraints choose the technique',
        content: 'n up to 10^5 rules out O(n^2) and points at O(n) or O(n log n) — two pointers, sliding window, sorting, or binary search. n up to 20 suggests exponential enumeration is intended. n up to 500 permits O(n^3). Reading the constraint bounds first often identifies the approach before you have finished the statement.',
      },
      {
        type: 'keypoints',
        items: [
          'Two pointers on sorted data turn pair-finding from O(n^2) into O(n).',
          'Sliding window is O(n) because each element enters and leaves once, despite the nested loop.',
          'The window pattern requires a monotonic validity condition — negatives often break it.',
          'Binary search on the answer applies when checking feasibility is easy but optimising directly is hard.',
          'It requires monotonicity: if a value works, everything above or below it must also work.',
          '"Minimise the maximum" or "maximise the minimum" is a strong signal for the technique.',
          'Use lo + (hi - lo) / 2, and test sizes 0, 1, and 2 to catch off-by-one errors.',
        ],
      },
    ],
    exercises: [
      {
        id: 'cp-9-ex1',
        title: 'Longest Window With At Most K Distinct Values',
        description: 'Implement the variable sliding window. longestWindow(values, k) returns the length of the longest contiguous subarray containing at most k distinct values. Return 0 if k is 0 or the array is empty. Expand the right edge, and shrink from the left while the window holds more than k distinct values.',
        type: 'coding',
        starterCode: `function longestWindow(values, k) {
  // grow right; while distinct count exceeds k, shrink from the left
}`,
        solution: `function longestWindow(values, k) {
  if (k <= 0 || values.length === 0) return 0;

  const counts = new Map();
  let left = 0;
  let best = 0;

  for (let right = 0; right < values.length; right++) {
    const v = values[right];
    counts.set(v, (counts.get(v) ?? 0) + 1);

    while (counts.size > k) {
      const l = values[left];
      const c = counts.get(l) - 1;
      if (c === 0) counts.delete(l);
      else counts.set(l, c);
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}`,
        testCases: [
          {
            input: [[1, 2, 1, 3, 4], 2],
            expected: 3,
            label: 'The window [1,2,1] holds two distinct values',
          },
          {
            input: [[1, 1, 1, 1], 1],
            expected: 4,
            label: 'All identical',
          },
          {
            input: [[1, 2, 3, 4], 1],
            expected: 1,
            label: 'Every value differs',
          },
          { input: [[1, 2, 3], 0], expected: 0, label: 'k of zero admits nothing' },
          { input: [[], 2], expected: 0, label: 'Empty input' },
        ],
        hints: [
          'A Map from value to count tracks how many distinct values the window holds.',
          'Delete the key when its count reaches zero, or size stays wrong.',
          'Each element is added once and removed at most once, which is why this is O(n).',
        ],
      },
      {
        id: 'cp-9-ex2',
        title: 'Binary Search on the Answer',
        description: 'Apply the technique to array splitting. minLargestSplit(nums, k) returns the smallest possible value of the largest part when nums is split into at most k contiguous non-empty parts. Binary search the answer between max(nums) and sum(nums), using a greedy feasibility check that starts a new part whenever adding the next element would exceed the candidate. Return 0 for an empty array, and -1 if k is less than 1.',
        type: 'coding',
        starterCode: `function minLargestSplit(nums, k) {
  // lo = max element, hi = total sum
  // feasible(x): greedily count how many parts are needed if no part
  // may exceed x
}`,
        solution: `function minLargestSplit(nums, k) {
  if (k < 1) return -1;
  if (nums.length === 0) return 0;

  const feasible = (limit) => {
    let parts = 1;
    let current = 0;
    for (const n of nums) {
      if (current + n > limit) {
        parts++;
        current = n;
      } else {
        current += n;
      }
    }
    return parts <= k;
  };

  let lo = Math.max(...nums);
  let hi = nums.reduce((s, n) => s + n, 0);

  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (feasible(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
        testCases: [
          {
            input: [[7, 2, 5, 10, 8], 2],
            expected: 18,
            label: 'Split as [7,2,5] and [10,8]',
          },
          {
            input: [[1, 2, 3, 4, 5], 2],
            expected: 9,
            label: 'Split as [1,2,3,4] and [5]',
          },
          {
            input: [[1, 4, 4], 3],
            expected: 4,
            label: 'Each element its own part',
          },
          {
            input: [[5], 1],
            expected: 5,
            label: 'A single element',
          },
          { input: [[], 2], expected: 0, label: 'Nothing to split' },
        ],
        hints: [
          'The answer is at least the largest single element — no part can be smaller than that.',
          'The answer is at most the total sum, which is one part containing everything.',
          'When mid is feasible, search lower; when it is not, search higher.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why is a variable sliding window O(n) despite containing a nested loop?',
        options: [
          'The inner loop rarely executes',
          'Each element is added once and removed at most once across the whole run, so the total work of the inner loop is bounded by n',
          'The compiler optimises it',
          'It is actually O(n^2) in the worst case',
        ],
        correct: 1,
        explanation: 'The left pointer only ever moves forward and can advance at most n times in total across all iterations. Counting operations rather than loop nesting gives the correct bound — a useful habit when analysing amortised algorithms.',
      },
      {
        question: 'A problem asks you to minimise the maximum load across k workers. What technique does that phrasing suggest?',
        options: [
          'Dynamic programming',
          'Binary search on the answer — checking "can we achieve a maximum of X?" is usually easy and monotonic, even when optimising directly is hard',
          'Greedy assignment',
          'A sliding window',
        ],
        correct: 1,
        explanation: '"Minimise the maximum" and "maximise the minimum" are strong signals. The feasibility check is typically a simple greedy pass, and feasibility is monotonic in X — so binary searching the answer space converts a hard optimisation into an easy decision problem plus a log factor.',
      },
      {
        type: 'fill_blank',
        question: 'Binary search on the answer requires the feasibility predicate to be [BLANK] — if a value works, everything above or below it must also work. Compute the midpoint as lo + (hi - lo) / 2 rather than (lo + hi) / 2 to avoid [BLANK].',
        blanks: ['monotonic', 'overflow'],
        explanation: 'Without monotonicity the search can discard the region containing the answer. The midpoint form matters in languages with fixed-width integers, where lo + hi can exceed the maximum value even though both operands are valid.',
      },
      {
        question: 'When does the sliding window pattern fail?',
        options: [
          'On arrays larger than 10^5',
          'When the validity condition is not monotonic — with negative numbers, an invalid window can become valid again by extending it, so advancing only the left pointer is unsound',
          'When the array is sorted',
          'When k is large',
        ],
        correct: 1,
        explanation: 'The pattern only ever moves the left pointer forward, which assumes an invalid window cannot be repaired by extending right. Negative values break that for sum conditions, and the code then returns a plausible wrong answer. Prefix sums with a hash map handle those cases.',
      },
    ],
  },

  // ── 5. CONTEST STRATEGY ────────────────────────────────────────────────────
  {
    id: 'cp-10',
    title: 'Contest Strategy & Debugging Under Pressure',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Two people who know the same algorithms can place very differently. The gap is problem selection, reading constraints correctly, avoiding a small set of recurring mistakes, and staying calm when a submission fails. All of that is learnable, and most people never work on it.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Reading constraints, and running the contest',
        content: `⚠ READ THE CONSTRAINTS BEFORE THE STATEMENT. They tell you the
  intended complexity, which usually identifies the technique.

  Assuming roughly 10^8 simple operations per second:
    n <= 10          O(n!) or O(2^n)     permutations, subsets
    n <= 25          O(2^(n/2))          meet in the middle
    n <= 100         O(n^4)
    n <= 500         O(n^3)              Floyd-Warshall, interval DP
    n <= 5000        O(n^2)              simple DP, nested loops
    n <= 10^5        O(n log n)          sorting, heaps, segment tree
    n <= 10^6        O(n) or O(n log n)  linear scan, sieve, two pointers
    n > 10^7         O(n) or O(log n)    or a closed-form formula

  Also read: the TIME LIMIT, the MEMORY LIMIT, and whether there are
  multiple test cases per file — that last one multiplies your cost and
  is very easy to miss.

CONTEST FLOW
  1. READ EVERY PROBLEM FIRST, briefly. Ten minutes spent surveying
     avoids two hours on the hardest problem while an easy one sits
     unsolved.
  2. SOLVE IN ORDER OF DIFFICULTY, not problem order. On most platforms
     the number of solvers is visible and is a far better guide than
     the letter.
  3. Get the easy problems in cleanly and early. Points are points, and
     penalty time accumulates.
  4. TIMEBOX. Stuck for 20-25 minutes with no new idea? Move on and
     return with a fresh perspective — which genuinely works.
  5. Leave time to re-read your submissions against the statement.

⚠ THE PENALTY SYSTEM REWARDS CARE. On most judges a wrong submission
  adds penalty minutes, so testing your own edge cases before
  submitting is worth more than submitting quickly to check.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'The mistakes that cost most, and how to debug fast',
        content: `THE RECURRING ERRORS, in rough order of how often they appear

  INTEGER OVERFLOW      sums and products exceeding 32 bits. Default to
                        64-bit integers. In JavaScript, anything beyond
                        2^53 silently loses precision — use BigInt.
  OFF-BY-ONE            inclusive versus exclusive bounds, 0- versus
                        1-indexed input. Write down which you are using.
  EDGE CASES            n = 0, n = 1, all elements identical, already
                        sorted, reverse sorted, maximum values, negative
                        values, an empty result.
  SLOW I/O              with 10^6 lines, unbuffered input can dominate
                        the runtime. Read the whole input at once and
                        split it, and build output in one string rather
                        than printing per line.
  UNINITIALISED STATE   forgetting to reset globals between multiple
                        test cases in one file — this produces a
                        maddening pattern where the first case passes
                        and later ones fail.
  RECURSION DEPTH       stack overflow on large inputs.
  MODULO ERRORS         forgetting to reduce at each step, or negative
                        results after subtraction.

DECODING THE VERDICT
  WRONG ANSWER          logic error, or an unhandled edge case. Re-read
                        the statement — misreading it is more common
                        than a broken algorithm.
  TIME LIMIT EXCEEDED   wrong complexity class, or slow I/O. Recheck the
                        constraint table above.
  RUNTIME ERROR         out-of-bounds access, division by zero, stack
                        overflow, or a failed assertion.
  MEMORY LIMIT          allocating an array sized for the wrong bound.

STRESS TESTING — the technique that finds what your eyes cannot
  1. Write a slow but obviously correct brute force.
  2. Write a small random test generator.
  3. Loop: generate, run both, compare, stop on a mismatch.
  A failing case small enough to trace by hand appears within seconds,
  and this beats staring at code almost every time.

⚠ AFTER THE CONTEST, UPSOLVE. Solving the problems you could not finish,
  while the context is fresh, is where nearly all the improvement comes
  from. Then read other people's solutions even for problems you
  solved — there is usually a shorter path than yours.`,
      },
      {
        type: 'warning',
        title: 'Reset your global state between test cases',
        content: 'Many problems put multiple test cases in one input file. Arrays, counters, visited markers, and memo tables carried over from the previous case produce failures that look random — the first case passes and later ones do not. Clearing everything at the start of each case is a habit worth building deliberately.',
      },
      {
        type: 'tip',
        title: 'Write the brute force before you need it',
        content: 'A slow, obviously correct solution is useful twice: it validates your fast solution through stress testing, and if you run out of time it may still pass the smaller subtasks on judges that award partial credit. It usually takes five minutes and is the fastest route out of a wrong-answer verdict.',
      },
      {
        type: 'keypoints',
        items: [
          'Read the constraints first — they identify the intended complexity and therefore the technique.',
          'Survey every problem before starting, and solve in order of difficulty rather than order presented.',
          'Timebox at 20-25 minutes without progress and return later.',
          'Default to 64-bit integers; in JavaScript use BigInt beyond 2^53.',
          'Reset global state between test cases, and use fast bulk I/O for large inputs.',
          'Stress test against a brute force with random inputs to find failing cases automatically.',
          'Upsolve after every contest — that is where the improvement actually comes from.',
        ],
      },
    ],
    exercises: [
      {
        id: 'cp-10-ex1',
        title: 'Choose the Technique From the Constraint',
        description: 'Let the bounds pick the approach. suggestApproach(n) returns the largest complexity that fits, assuming about 10^8 operations per second: n <= 10 gives "O(2^n) or O(n!)"; n <= 25 gives "meet in the middle"; n <= 500 gives "O(n^3)"; n <= 5000 gives "O(n^2)"; n <= 1000000 gives "O(n log n)"; otherwise "O(n) or better". Return "invalid" for n below 1.',
        type: 'coding',
        starterCode: `function suggestApproach(n) {
  // map the input bound to the intended complexity class
}`,
        solution: `function suggestApproach(n) {
  if (n < 1) return 'invalid';
  if (n <= 10) return 'O(2^n) or O(n!)';
  if (n <= 25) return 'meet in the middle';
  if (n <= 500) return 'O(n^3)';
  if (n <= 5000) return 'O(n^2)';
  if (n <= 1000000) return 'O(n log n)';
  return 'O(n) or better';
}`,
        testCases: [
          { input: [8], expected: 'O(2^n) or O(n!)', label: 'Tiny bound invites enumeration' },
          { input: [20], expected: 'meet in the middle', label: 'The classic 2^(n/2) range' },
          { input: [400], expected: 'O(n^3)', label: 'Floyd-Warshall territory' },
          { input: [100000], expected: 'O(n log n)', label: 'Sorting or a segment tree' },
          { input: [10000000], expected: 'O(n) or better', label: 'Only a linear pass will fit' },
          { input: [0], expected: 'invalid', label: 'Not a valid bound' },
        ],
        hints: [
          'Check the thresholds from smallest to largest.',
          'A bound of 20 is a deliberate hint that exponential is intended.',
          'Reading this table off the constraints often identifies the approach immediately.',
        ],
      },
      {
        id: 'cp-10-ex2',
        title: 'Stress Test Against a Brute Force',
        description: 'Automate finding a counterexample. stressTest(cases, fast, brute) runs both functions on each case in order and returns the FIRST case where their outputs differ, as { input, fastResult, bruteResult }, or null if every case agrees. Compare results with JSON.stringify so arrays and objects compare structurally.',
        type: 'coding',
        starterCode: `function stressTest(cases, fast, brute) {
  // return the first disagreement, or null if they always match
}`,
        solution: `function stressTest(cases, fast, brute) {
  for (const input of cases) {
    const fastResult = fast(input);
    const bruteResult = brute(input);
    if (JSON.stringify(fastResult) !== JSON.stringify(bruteResult)) {
      return { input, fastResult, bruteResult };
    }
  }
  return null;
}`,
        testCases: [
          {
            input: [
              [[1, 2], [3, 4]],
              (a: number[]) => a[0] + a[1],
              (a: number[]) => a.reduce((s, x) => s + x, 0),
            ],
            expected: null,
            label: 'Both implementations agree',
          },
          {
            input: [
              [[1, 2], [3, 4]],
              (a: number[]) => a[0],
              (a: number[]) => a.reduce((s, x) => s + x, 0),
            ],
            expected: { input: [1, 2], fastResult: 1, bruteResult: 3 },
            label: 'The first failing case is returned',
          },
          {
            input: [[], (a: number[]) => a, (a: number[]) => a],
            expected: null,
            label: 'No cases to check',
          },
        ],
        hints: [
          'Return immediately on the first mismatch — you want the smallest failing case.',
          'JSON.stringify handles arrays and objects structurally.',
          'In practice you generate the cases randomly and shrink until one is traceable by hand.',
        ],
      },
    ],
    quiz: [
      {
        question: 'A problem states n can be up to 20. What does that strongly suggest?',
        options: [
          'An O(n^2) solution is expected',
          'An exponential solution is intended — 2^20 is about a million operations, which is trivially fast, so subset or permutation enumeration is likely the point',
          'The problem is very easy',
          'You need a segment tree',
        ],
        correct: 1,
        explanation: 'Small bounds are deliberate signals. A limit of 20 would be pointless if a polynomial solution existed, so it almost always indicates that enumerating subsets or permutations is the intended approach — reading it saves you looking for a cleverer solution that is not there.',
      },
      {
        question: 'Your solution passes the first test case but fails later ones in the same file. What is the most likely cause?',
        options: [
          'The algorithm is wrong',
          'Global state — arrays, counters, or memo tables not reset between test cases, so results from the previous case leak into the next',
          'The time limit is too strict',
          'An input parsing error',
        ],
        correct: 1,
        explanation: 'This specific pattern — first case correct, subsequent ones wrong — almost always means leftover state. Clearing every global structure at the start of each case is the fix, and building the habit prevents a genuinely frustrating debugging session.',
      },
      {
        type: 'fill_blank',
        question: 'Comparing a fast solution against an obviously correct brute force on random inputs is called [BLANK] testing. After a contest, solving the problems you could not finish is called [BLANK], and it is where most improvement comes from.',
        blanks: ['stress', 'upsolving'],
        explanation: 'Stress testing finds a small failing case automatically, usually within seconds, which is far more reliable than re-reading code. Upsolving while the problem is still fresh converts a failure into a learned technique rather than a missed opportunity.',
      },
      {
        question: 'You have been stuck on a problem for 25 minutes with no new ideas. What should you do?',
        options: [
          'Keep working — persistence pays off',
          'Move to another problem and return later; a fresh perspective solves a surprising share, and you gain points elsewhere in the meantime',
          'Submit whatever you have',
          'Read the editorial',
        ],
        correct: 1,
        explanation: 'Extended fixation narrows thinking and stops new hypotheses forming. Switching problems both banks points elsewhere and lets the stuck problem process in the background — returning to it later with a different angle is a genuinely effective technique.',
      },
    ],
  },
];
