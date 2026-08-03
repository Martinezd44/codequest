import type { Lesson } from '../../types';

/**
 * Additional Databases lessons, spread into databasesTopic in os-databases.ts.
 *
 * Exercises are JavaScript because the in-browser runner evaluates JS — but each
 * one asks you to *implement the operation a database performs internally*
 * (hash join, GROUP BY, MVCC visibility, consistent hashing). That teaches the
 * engine behaviour behind the SQL rather than just the syntax.
 */
export const databasesExtraLessons: Lesson[] = [
  // ── 1. JOINS ───────────────────────────────────────────────────────────────
  {
    id: 'db-joins',
    title: 'Joins In Depth — Every Type & How They Execute',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'A join combines rows from two tables using a condition. "Write a query with a join" is the single most common SQL interview task, and "why is this join slow?" is the most common real-world database problem. Understanding both the semantics (which rows come back) and the execution (how the engine actually does it) is what separates someone who can write SQL from someone who can debug it.',
      },
      {
        type: 'code',
        language: 'sql',
        title: 'The five join types',
        content: `-- Setup: users(id, name, city_id) and cities(id, name)
-- Some users have city_id = NULL. Some cities have no users.

-- INNER JOIN — only rows matching on BOTH sides
SELECT u.name, c.name AS city
FROM users u
INNER JOIN cities c ON u.city_id = c.id;
-- Users with no city: dropped. Cities with no users: dropped.

-- LEFT JOIN — ALL left rows; NULLs where the right has no match
SELECT u.name, c.name AS city
FROM users u
LEFT JOIN cities c ON u.city_id = c.id;
-- Users with no city: kept, city = NULL. This is the one you'll use most.

-- RIGHT JOIN — ALL right rows (rare; just flip the tables and use LEFT)
SELECT u.name, c.name AS city
FROM users u
RIGHT JOIN cities c ON u.city_id = c.id;
-- Cities with no users: kept, name = NULL.

-- FULL OUTER JOIN — everything from both sides
SELECT u.name, c.name AS city
FROM users u
FULL OUTER JOIN cities c ON u.city_id = c.id;
-- (MySQL has no FULL OUTER JOIN — emulate with LEFT UNION RIGHT.)

-- CROSS JOIN — every combination (Cartesian product). 1000 x 1000 = 1,000,000 rows
SELECT u.name, c.name FROM users u CROSS JOIN cities c;

-- SELF JOIN — a table joined to itself, e.g. employee -> manager
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.id;`,
      },
      {
        type: 'code',
        language: 'sql',
        title: 'Anti-joins and the WHERE-on-a-LEFT-JOIN trap',
        content: `-- ANTI-JOIN: "users who have never placed an order"
SELECT u.name
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.id IS NULL;          -- keep only the rows where no match was found

-- Equivalent, often clearer, sometimes faster:
SELECT name FROM users u
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id);

-- ⚠ THE CLASSIC BUG — this silently becomes an INNER JOIN:
SELECT u.name, o.total
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.total > 100;         -- ✗ NULL > 100 is NULL -> row filtered out!
-- Every user without orders is dropped, defeating the LEFT JOIN.

-- ✓ Put the condition in the ON clause instead:
SELECT u.name, o.total
FROM users u
LEFT JOIN orders o ON o.user_id = u.id AND o.total > 100;
-- ON filters BEFORE the join; WHERE filters AFTER it.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'How the engine actually executes a join',
        content: `The optimizer picks one of three strategies. EXPLAIN shows you which.

1. NESTED LOOP JOIN                       O(n * m), or O(n log m) with an index
   for each row in A:
       find matching rows in B
   Best when: A is small and B has an index on the join column.
   This is what you want for "get the 10 orders for user 42".

2. HASH JOIN                              O(n + m), needs memory
   build a hash table from the smaller table, keyed on the join column
   scan the larger table, probing the hash table for each row
   Best when: joining two large tables on equality with no useful index.
   Equality only — cannot do a > b.

3. MERGE JOIN                             O(n log n + m log m), or O(n+m) if sorted
   sort both inputs on the join key, then walk them together like a zipper
   Best when: both sides are already sorted (e.g. index-ordered) or very large.

WHY YOUR JOIN IS SLOW — the usual causes:
  • No index on the foreign key column  -> nested loop degrades to O(n*m)
  • Wrapping the join column in a function: ON UPPER(a.x) = b.y kills the index
  • Type mismatch: joining VARCHAR to INT forces a cast, ignoring the index
  • Joining on a low-cardinality column, producing an accidental row explosion`,
      },
      {
        type: 'warning',
        title: 'Joins multiply rows',
        content: 'If a user has 3 orders, joining users to orders gives 3 rows for that user — their name repeats. Aggregates then double-count: SUM(u.credit) adds their credit 3 times. Fix by aggregating in a subquery/CTE first, then joining the single-row result.',
      },
      {
        type: 'tip',
        title: 'Interview answer for "INNER vs LEFT"',
        content: '"INNER returns only rows with a match on both sides. LEFT returns every row from the left table, filling the right side with NULLs when there is no match — so I use LEFT whenever missing data is a valid result I still want to see, like users who have not ordered yet."',
      },
      {
        type: 'keypoints',
        items: [
          'INNER = matches only. LEFT = all left rows + NULLs. FULL = both sides. CROSS = every combination.',
          'A condition on the right table belongs in ON, not WHERE — WHERE turns a LEFT JOIN into an INNER JOIN.',
          'Anti-join ("rows with no match") = LEFT JOIN ... WHERE right.id IS NULL, or NOT EXISTS.',
          'Three execution strategies: nested loop (small + indexed), hash join (large, equality), merge join (sorted).',
          'Always index your foreign keys — an unindexed FK is the #1 cause of slow joins.',
          'Joins multiply rows; aggregate before joining to avoid double-counting.',
        ],
      },
    ],
    exercises: [
      {
        id: 'db-joins-ex1',
        title: 'Implement LEFT JOIN',
        description: 'Implement the semantics of a LEFT JOIN. leftJoin(left, right, leftKey, rightKey) returns one row per LEFT row: { ...leftRow, matched: <the matching right row or null> }. If several right rows match, emit one output row per match (joins multiply rows). If none match, emit a single row with matched: null.',
        type: 'coding',
        starterCode: `function leftJoin(left, right, leftKey, rightKey) {
  // For each left row: find right rows where right[rightKey] === left[leftKey]
  //  - matches found -> one output row per match, matched = that right row
  //  - no matches     -> one output row, matched = null
}`,
        solution: `function leftJoin(left, right, leftKey, rightKey) {
  const out = [];
  for (const l of left) {
    const matches = right.filter(r => r[rightKey] === l[leftKey]);
    if (matches.length === 0) {
      out.push({ ...l, matched: null });
    } else {
      for (const m of matches) out.push({ ...l, matched: m });
    }
  }
  return out;
}`,
        testCases: [
          {
            input: [
              [{ id: 1, name: 'Ana', cityId: 10 }, { id: 2, name: 'Bo', cityId: null }],
              [{ id: 10, city: 'Newark' }],
              'cityId',
              'id',
            ],
            expected: [
              { id: 1, name: 'Ana', cityId: 10, matched: { id: 10, city: 'Newark' } },
              { id: 2, name: 'Bo', cityId: null, matched: null },
            ],
            label: 'Unmatched left row is kept with null',
          },
          {
            input: [
              [{ id: 1, name: 'Ana' }],
              [{ uid: 1, item: 'pen' }, { uid: 1, item: 'book' }],
              'id',
              'uid',
            ],
            expected: [
              { id: 1, name: 'Ana', matched: { uid: 1, item: 'pen' } },
              { id: 1, name: 'Ana', matched: { uid: 1, item: 'book' } },
            ],
            label: 'Two matches produce two rows (joins multiply)',
          },
          { input: [[], [{ id: 1 }], 'a', 'id'], expected: [], label: 'Empty left side' },
        ],
        hints: [
          'Loop the left rows; filter the right rows for matches on each.',
          'Zero matches is the special case — push one row with matched: null.',
          'Spread the left row into the output: { ...l, matched: m }.',
        ],
      },
      {
        id: 'db-joins-ex2',
        title: 'Hash Join vs Nested Loop',
        description: 'Implement an INNER JOIN using the hash-join strategy: build a Map from the smaller input keyed on the join column, then scan the other input and probe the map. Return an array of { left, right } pairs, in the order the scanned (larger) side is walked. Build the hash table from `right` and scan `left`.',
        type: 'coding',
        starterCode: `function hashJoin(left, right, leftKey, rightKey) {
  // 1. Build: Map from right[rightKey] -> array of right rows
  // 2. Probe: for each left row, look up its key and emit { left, right }
}`,
        solution: `function hashJoin(left, right, leftKey, rightKey) {
  const table = new Map();
  for (const r of right) {
    const k = r[rightKey];
    if (!table.has(k)) table.set(k, []);
    table.get(k).push(r);
  }
  const out = [];
  for (const l of left) {
    const matches = table.get(l[leftKey]);
    if (!matches) continue;
    for (const r of matches) out.push({ left: l, right: r });
  }
  return out;
}`,
        testCases: [
          {
            input: [
              [{ id: 1, n: 'Ana' }, { id: 2, n: 'Bo' }],
              [{ uid: 2, item: 'pen' }],
              'id',
              'uid',
            ],
            expected: [{ left: { id: 2, n: 'Bo' }, right: { uid: 2, item: 'pen' } }],
            label: 'Only matching rows survive (INNER)',
          },
          {
            input: [
              [{ id: 1 }],
              [{ uid: 1, x: 'a' }, { uid: 1, x: 'b' }],
              'id',
              'uid',
            ],
            expected: [
              { left: { id: 1 }, right: { uid: 1, x: 'a' } },
              { left: { id: 1 }, right: { uid: 1, x: 'b' } },
            ],
            label: 'Duplicate keys on the build side',
          },
          { input: [[{ id: 9 }], [{ uid: 1 }], 'id', 'uid'], expected: [], label: 'No matches' },
        ],
        hints: [
          'A Map value should be an ARRAY of rows — join keys are not unique.',
          'Build the table in one pass, then probe in a second pass: O(n + m).',
          'Skip left rows whose key is missing from the map — that is what makes it INNER.',
        ],
      },
    ],
    quiz: [
      {
        question: 'You write a LEFT JOIN from users to orders, then add `WHERE orders.total > 100`. What happens?',
        options: [
          'Users without orders still appear with NULL totals',
          'Users without orders are dropped — the LEFT JOIN behaves like an INNER JOIN',
          'The query returns an error',
          'Orders under 100 are set to NULL',
        ],
        correct: 1,
        explanation: 'For a user with no orders, orders.total is NULL, and `NULL > 100` evaluates to NULL (not true), so WHERE filters the row out. Put the condition in the ON clause to filter before the join and preserve the LEFT semantics.',
      },
      {
        question: 'Two large tables are joined on equality with no useful index. Which strategy will the optimizer most likely choose?',
        options: ['Nested loop join', 'Hash join', 'Merge join', 'Cross join'],
        correct: 1,
        explanation: 'Hash join is O(n + m) and needs no index — it builds a hash table from the smaller input and probes it. Nested loop would be O(n*m) without an index. Merge join requires sorted inputs. Hash join only works for equality conditions.',
      },
      {
        type: 'fill_blank',
        question: 'To find rows with NO match in another table, LEFT JOIN and then filter with `WHERE right.id IS [BLANK]`. Conditions on the right table belong in the [BLANK] clause, not WHERE.',
        blanks: ['NULL', 'ON'],
        explanation: 'That pattern is an anti-join: unmatched rows get NULL on the right side, so `IS NULL` isolates them. ON filters before the join is performed; WHERE filters the joined result.',
      },
      {
        type: 'debug',
        question: 'This query should show each user\'s total credit, but the totals are far too high. What is wrong?',
        code: `SELECT u.name, SUM(u.credit) AS total_credit
FROM users u
JOIN orders o ON o.user_id = u.id
GROUP BY u.name;`,
        options: [
          'SUM cannot be used with GROUP BY',
          'The join multiplies user rows by their order count, so each user\'s credit is added once per order',
          'GROUP BY should use u.id instead of u.name',
          'JOIN should be LEFT JOIN',
        ],
        correct: 1,
        explanation: 'A user with 5 orders appears in 5 joined rows, so SUM(u.credit) adds their credit 5 times. Aggregate the orders in a subquery/CTE first and join the single-row result, or sum a column that genuinely belongs to orders.',
      },
    ],
  },

  // ── 2. NORMALIZATION & DESIGN ──────────────────────────────────────────────
  {
    id: 'db-design-normalization',
    title: 'Schema Design & Normalization',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Normalization is the process of organising columns into tables so that every fact is stored exactly once. It is the most reliable way to prevent your data from contradicting itself. Interviewers ask you to "design a schema for X" constantly — for a library, a ride-share, a booking system — and what they are checking is whether you can spot redundancy and model relationships correctly.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Why redundancy is dangerous — the three anomalies',
        content: `An UNNORMALIZED table:

 order_id | customer_name | customer_email    | product | price
 ---------|---------------|-------------------|---------|------
 1        | Ana Diaz      | ana@mail.com      | Pen     | 2.00
 2        | Ana Diaz      | ana@mail.com      | Book    | 15.00
 3        | Bo Chen       | bo@mail.com       | Pen     | 2.00

UPDATE ANOMALY
  Ana changes her email. You must update EVERY row containing it.
  Miss one and the database now holds two different emails for one person.

INSERT ANOMALY
  You cannot record a new customer until they place an order —
  there is nowhere to put a customer without an order_id.

DELETE ANOMALY
  Delete order 3 (Bo's only order) and you erase Bo entirely.
  You lost customer data you never intended to delete.

NORMALIZED — every fact in exactly one place:

  customers(id, name, email)
  products(id, name, price)
  orders(id, customer_id -> customers.id, product_id -> products.id)

Now Ana's email lives in exactly one row. One UPDATE, no contradictions.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'The normal forms, in plain English',
        content: `1NF — atomic values, no repeating groups
  ✗ phone_numbers = "555-1234, 555-9876"      (a list in one cell)
  ✗ columns item1, item2, item3               (a repeating group)
  ✓ a separate phones table, one row per phone

2NF — 1NF, plus: no partial dependency on part of a composite key
  Table order_items(order_id, product_id, quantity, product_name)
  PK is (order_id, product_id).
  ✗ product_name depends only on product_id — HALF the key.
  ✓ move product_name to the products table.

3NF — 2NF, plus: no transitive dependency (non-key -> non-key)
  Table employees(id, name, dept_id, dept_name)
  ✗ dept_name depends on dept_id, which is not the key.
  ✓ move dept_name to a departments table.

  Rule of thumb: "every non-key column depends on the key,
  the whole key, and nothing but the key."

BCNF — stricter 3NF: every determinant must be a candidate key.
  Rarely matters in practice; 3NF is the working target.

DENORMALIZATION — deliberately duplicating data for read speed.
  Legitimate when: reads vastly outnumber writes, the join is provably
  a bottleneck, and you accept the cost of keeping copies in sync.
  Common examples: a cached comment_count on posts; storing the price
  ON the order line (here it is not redundancy — it is a historical
  record of what the customer actually paid).`,
      },
      {
        type: 'code',
        language: 'sql',
        title: 'Modelling the three relationship types',
        content: `-- ONE-TO-MANY: one user has many orders (the most common)
-- The foreign key goes on the MANY side.
CREATE TABLE orders (
  id          SERIAL PRIMARY KEY,
  user_id     INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  total_cents INT NOT NULL CHECK (total_cents >= 0),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_orders_user ON orders(user_id);   -- always index the FK

-- MANY-TO-MANY: students <-> courses. Requires a junction table.
CREATE TABLE enrollments (
  student_id INT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course_id  INT NOT NULL REFERENCES courses(id)  ON DELETE CASCADE,
  enrolled_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  grade      TEXT,                       -- attributes can live on the relationship
  PRIMARY KEY (student_id, course_id)    -- composite PK prevents duplicate enrollment
);

-- ONE-TO-ONE: split rarely-used or sensitive columns off
CREATE TABLE user_profiles (
  user_id INT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  bio     TEXT,
  avatar_url TEXT
);`,
      },
      {
        type: 'tip',
        title: 'How to answer "design a schema for ___"',
        content: 'Say the nouns out loud — those are your tables. Then say the relationships ("a user HAS MANY orders") — one-to-many puts a FK on the many side, many-to-many needs a junction table. Then add constraints (NOT NULL, UNIQUE, CHECK, FK) and index every foreign key. Narrating that process is what the interviewer is grading.',
      },
      {
        type: 'warning',
        title: 'Normalize first, denormalize with evidence',
        content: 'Denormalizing "for performance" before you have a measured slow query is guesswork that buys you duplicate data and sync bugs for nothing. Design in 3NF, measure, and only then duplicate — with a documented plan for keeping the copies consistent.',
      },
      {
        type: 'keypoints',
        items: [
          'Redundancy causes update, insert, and delete anomalies — the same fact stored twice will eventually disagree.',
          '1NF: atomic values. 2NF: no dependency on part of a composite key. 3NF: no non-key -> non-key dependency.',
          '"Every non-key column depends on the key, the whole key, and nothing but the key."',
          'One-to-many: FK on the many side. Many-to-many: junction table with a composite primary key.',
          'Always index foreign keys; always add ON DELETE behaviour deliberately.',
          'Denormalize only with measurements, and only when you can keep the duplicates in sync.',
        ],
      },
    ],
    exercises: [
      {
        id: 'db-design-ex1',
        title: 'Detect a Transitive Dependency (3NF Violation)',
        description: 'Given rows from a single table, detect a 3NF violation: a non-key column whose value is fully determined by another non-key column. Write violates3NF(rows, keyCol, colA, colB) that returns true when every distinct value of colA maps to exactly one value of colB (meaning colB depends on colA, not on the key). Return false if any colA value maps to two different colB values.',
        type: 'coding',
        starterCode: `function violates3NF(rows, keyCol, colA, colB) {
  // Build a map colA value -> colB value.
  // If a colA value ever maps to a DIFFERENT colB value, there is no
  // functional dependency -> return false. Otherwise return true.
}`,
        solution: `function violates3NF(rows, keyCol, colA, colB) {
  const seen = new Map();
  for (const row of rows) {
    const a = row[colA];
    const b = row[colB];
    if (seen.has(a)) {
      if (seen.get(a) !== b) return false;
    } else {
      seen.set(a, b);
    }
  }
  return true;
}`,
        testCases: [
          {
            input: [
              [
                { id: 1, dept_id: 10, dept_name: 'Eng' },
                { id: 2, dept_id: 10, dept_name: 'Eng' },
                { id: 3, dept_id: 20, dept_name: 'Sales' },
              ],
              'id',
              'dept_id',
              'dept_name',
            ],
            expected: true,
            label: 'dept_name depends on dept_id -> 3NF violation',
          },
          {
            input: [
              [
                { id: 1, dept_id: 10, note: 'a' },
                { id: 2, dept_id: 10, note: 'b' },
              ],
              'id',
              'dept_id',
              'note',
            ],
            expected: false,
            label: 'note varies for the same dept_id -> no dependency',
          },
          { input: [[], 'id', 'a', 'b'], expected: true, label: 'Empty table' },
        ],
        hints: [
          'A Map from colA value to the colB value you first saw for it.',
          'The moment a colA value maps to a different colB value, return false.',
          'Surviving the whole loop means the dependency holds.',
        ],
      },
      {
        id: 'db-design-ex2',
        title: 'Normalize a Flat Table',
        description: 'Split a denormalized array of order rows into normalized tables. normalize(rows) takes rows like { orderId, customerEmail, customerName, product } and returns { customers, orders } where customers is a deduplicated array of { email, name } (in first-seen order) and orders is an array of { orderId, customerEmail, product }. Each customer appears exactly once.',
        type: 'coding',
        starterCode: `function normalize(rows) {
  // customers: unique by email, in first-seen order, shape { email, name }
  // orders:    one per input row, shape { orderId, customerEmail, product }
  return { customers: [], orders: [] };
}`,
        solution: `function normalize(rows) {
  const byEmail = new Map();
  const orders = [];
  for (const r of rows) {
    if (!byEmail.has(r.customerEmail)) {
      byEmail.set(r.customerEmail, { email: r.customerEmail, name: r.customerName });
    }
    orders.push({ orderId: r.orderId, customerEmail: r.customerEmail, product: r.product });
  }
  return { customers: [...byEmail.values()], orders };
}`,
        testCases: [
          {
            input: [[
              { orderId: 1, customerEmail: 'ana@m.com', customerName: 'Ana', product: 'Pen' },
              { orderId: 2, customerEmail: 'ana@m.com', customerName: 'Ana', product: 'Book' },
              { orderId: 3, customerEmail: 'bo@m.com', customerName: 'Bo', product: 'Pen' },
            ]],
            expected: {
              customers: [{ email: 'ana@m.com', name: 'Ana' }, { email: 'bo@m.com', name: 'Bo' }],
              orders: [
                { orderId: 1, customerEmail: 'ana@m.com', product: 'Pen' },
                { orderId: 2, customerEmail: 'ana@m.com', product: 'Book' },
                { orderId: 3, customerEmail: 'bo@m.com', product: 'Pen' },
              ],
            },
            label: 'Ana stored once, orders reference her by email',
          },
          { input: [[]], expected: { customers: [], orders: [] }, label: 'Empty input' },
        ],
        hints: [
          'A Map keyed on email deduplicates while preserving insertion order.',
          'Every input row still produces exactly one order row.',
          '[...map.values()] converts back to an array in first-seen order.',
        ],
      },
    ],
    quiz: [
      {
        question: 'A table employees(id, name, dept_id, dept_name) with primary key id violates which normal form?',
        options: ['1NF — values are not atomic', '2NF — partial dependency on a composite key', '3NF — dept_name depends on dept_id, a non-key column', 'It is fully normalized'],
        correct: 2,
        explanation: 'This is a transitive dependency: id determines dept_id, and dept_id determines dept_name. dept_name depends on a non-key column rather than directly on the key, which breaks 3NF. Move dept_name into a departments table. (2NF cannot be violated here — the key is a single column, so no partial dependency is possible.)',
      },
      {
        question: 'How do you model a many-to-many relationship between students and courses?',
        options: [
          'Put a course_id foreign key on students',
          'Put a comma-separated course list in a column on students',
          'Create a junction table enrollments(student_id, course_id) with a composite primary key',
          'Use a one-to-one table and duplicate rows',
        ],
        correct: 2,
        explanation: 'A single FK only models one-to-many. A comma-separated list breaks 1NF and cannot be indexed or joined. A junction table with a composite PK represents each pairing once, prevents duplicate enrollments, and gives you a place to store attributes of the relationship such as grade or enrolled_at.',
      },
      {
        type: 'fill_blank',
        question: 'The 3NF rule of thumb: every non-key column must depend on the key, the [BLANK] key, and nothing but the [BLANK].',
        blanks: ['whole', 'key'],
        explanation: '"The key" = 1NF/identification, "the whole key" = 2NF (no partial dependency on part of a composite key), "nothing but the key" = 3NF (no transitive dependency through another non-key column).',
      },
      {
        question: 'When is storing the product price ON the order line NOT a normalization violation?',
        options: [
          'It always is a violation and should be removed',
          'Because the order line records the historical price actually paid, which is a different fact from the current product price',
          'Because prices are numbers, which are exempt',
          'Because orders are written more often than they are read',
        ],
        correct: 1,
        explanation: 'Redundancy means storing the SAME fact twice. "The price of this product today" and "the price this customer actually paid on that date" are different facts — if you only referenced products.price, every historical invoice would silently change whenever you adjusted a price.',
      },
    ],
  },

  // ── 3. AGGREGATION & WINDOW FUNCTIONS ──────────────────────────────────────
  {
    id: 'db-aggregation-windows',
    title: 'Aggregation, GROUP BY & Window Functions',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Aggregation turns many rows into summary values, and it is where most real analytical SQL lives. Window functions go further: they compute across a set of rows while KEEPING every individual row — which is how you write running totals, rankings, and "compare this row to its group" queries. Window functions are the single most impressive thing you can demonstrate in a SQL interview, and most candidates cannot use them.',
      },
      {
        type: 'code',
        language: 'sql',
        title: 'GROUP BY, HAVING, and the order of execution',
        content: `SELECT department, COUNT(*) AS headcount, AVG(salary) AS avg_salary
FROM employees
WHERE active = true            -- 1. filter ROWS first
GROUP BY department            -- 2. collapse into one row per department
HAVING COUNT(*) > 5            -- 3. filter GROUPS after aggregating
ORDER BY avg_salary DESC       -- 4. sort the result
LIMIT 10;                      -- 5. take the top slice

-- LOGICAL EXECUTION ORDER (not the order you write it!):
--   FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT
--
-- Two consequences that trip people up:
--   • You cannot use a SELECT alias in WHERE (WHERE runs before SELECT)
--   • You CAN use it in ORDER BY (ORDER BY runs after SELECT)

-- WHERE vs HAVING:
WHERE  salary > 100000   -- looks at individual rows, BEFORE grouping
HAVING AVG(salary) > 100000  -- looks at the group, AFTER aggregating

-- NULL handling — the classic gotcha:
SELECT COUNT(*),          -- counts ALL rows, including those with NULLs
       COUNT(bonus),      -- counts only rows where bonus IS NOT NULL
       AVG(bonus)         -- ignores NULLs entirely (does NOT treat them as 0!)
FROM employees;
-- If half your rows have NULL bonus, AVG(bonus) is the average of the other
-- half — often not what you want. Use AVG(COALESCE(bonus, 0)) if NULL means 0.`,
      },
      {
        type: 'code',
        language: 'sql',
        title: 'Window functions — aggregate without collapsing',
        content: `-- GROUP BY collapses rows. A window function keeps them.
SELECT
  name,
  department,
  salary,
  AVG(salary) OVER (PARTITION BY department)      AS dept_avg,
  salary - AVG(salary) OVER (PARTITION BY department) AS diff_from_avg
FROM employees;
-- Every employee row survives, each annotated with its department's average.
-- Doing this with GROUP BY would require a self-join.

-- RANKING — the three ranking functions differ on ties:
SELECT name, department, salary,
  ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS row_num,
  RANK()       OVER (PARTITION BY department ORDER BY salary DESC) AS rank,
  DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS dense_rank
FROM employees;
--  salaries 100, 90, 90, 80  ->
--    row_number: 1, 2, 3, 4   (always unique, ties broken arbitrarily)
--    rank:       1, 2, 2, 4   (ties share a rank, then it SKIPS)
--    dense_rank: 1, 2, 2, 3   (ties share a rank, no gap)

-- RUNNING TOTAL — a frame that grows as you walk down the rows
SELECT order_date, amount,
  SUM(amount) OVER (ORDER BY order_date
                    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total
FROM orders;

-- LAG / LEAD — reach into the previous or next row
SELECT month, revenue,
  LAG(revenue) OVER (ORDER BY month) AS prev_month,
  revenue - LAG(revenue) OVER (ORDER BY month) AS change
FROM monthly_revenue;

-- "Top N per group" — the classic window-function interview question
SELECT * FROM (
  SELECT name, department, salary,
         ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rn
  FROM employees
) ranked
WHERE rn <= 3;   -- top 3 earners in EVERY department
-- You cannot filter on a window function directly in WHERE — window functions
-- are computed after WHERE, so you must wrap it in a subquery or CTE.`,
      },
      {
        type: 'tip',
        title: 'GROUP BY or window function?',
        content: 'Ask: do I still need the individual rows? If the answer is "one row per group" use GROUP BY. If it is "every row, plus something about its group" use a window function. "Show each employee alongside their department average" is the giveaway phrasing for a window function.',
      },
      {
        type: 'warning',
        title: 'You cannot filter a window function in WHERE',
        content: 'WHERE runs before window functions are computed, so `WHERE ROW_NUMBER() OVER (...) <= 3` is a syntax error. Wrap the query in a subquery or CTE and filter on the alias in the outer query.',
      },
      {
        type: 'keypoints',
        items: [
          'Logical order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT.',
          'WHERE filters rows before grouping; HAVING filters groups after aggregating.',
          'COUNT(*) counts all rows; COUNT(col) and AVG(col) skip NULLs — AVG does not treat NULL as zero.',
          'Window functions aggregate over a set of rows without collapsing them.',
          'ROW_NUMBER is always unique; RANK skips after ties; DENSE_RANK does not skip.',
          '"Top N per group" = ROW_NUMBER() PARTITION BY, wrapped in a subquery and filtered outside.',
        ],
      },
    ],
    exercises: [
      {
        id: 'db-agg-ex1',
        title: 'Implement GROUP BY with HAVING',
        description: 'Implement groupAndFilter(rows, groupCol, valueCol, minCount). Group the rows by groupCol, and for each group with AT LEAST minCount rows return { key, count, sum, avg } where sum and avg are over valueCol. avg must be rounded to 2 decimal places. Return groups in first-seen order. This is GROUP BY + HAVING COUNT(*) >= minCount.',
        type: 'coding',
        starterCode: `function groupAndFilter(rows, groupCol, valueCol, minCount) {
  // Group -> aggregate -> filter groups by count (that last step is HAVING)
}`,
        solution: `function groupAndFilter(rows, groupCol, valueCol, minCount) {
  const groups = new Map();
  for (const r of rows) {
    const k = r[groupCol];
    if (!groups.has(k)) groups.set(k, { key: k, count: 0, sum: 0 });
    const g = groups.get(k);
    g.count++;
    g.sum += r[valueCol];
  }
  const out = [];
  for (const g of groups.values()) {
    if (g.count >= minCount) {
      out.push({ key: g.key, count: g.count, sum: g.sum, avg: Math.round((g.sum / g.count) * 100) / 100 });
    }
  }
  return out;
}`,
        testCases: [
          {
            input: [
              [
                { dept: 'eng', salary: 100 },
                { dept: 'eng', salary: 200 },
                { dept: 'hr', salary: 50 },
              ],
              'dept',
              'salary',
              2,
            ],
            expected: [{ key: 'eng', count: 2, sum: 300, avg: 150 }],
            label: 'hr filtered out by HAVING count >= 2',
          },
          {
            input: [
              [{ d: 'a', v: 1 }, { d: 'a', v: 2 }, { d: 'a', v: 2 }],
              'd',
              'v',
              1,
            ],
            expected: [{ key: 'a', count: 3, sum: 5, avg: 1.67 }],
            label: 'Average rounded to 2 decimals',
          },
          { input: [[], 'd', 'v', 1], expected: [], label: 'Empty input' },
        ],
        hints: [
          'One pass to accumulate count and sum per group key.',
          'Filter by count AFTER aggregating — that is exactly what HAVING does.',
          'Round with Math.round(x * 100) / 100.',
        ],
      },
      {
        id: 'db-agg-ex2',
        title: 'Implement RANK, DENSE_RANK and ROW_NUMBER',
        description: 'Implement rankRows(rows, valueCol) which sorts rows by valueCol DESCENDING and returns each row annotated with { value, rowNumber, rank, denseRank }. rowNumber is always sequential from 1. rank shares a number for ties then skips (1,2,2,4). denseRank shares a number for ties with no gap (1,2,2,3).',
        type: 'coding',
        starterCode: `function rankRows(rows, valueCol) {
  // Sort descending by valueCol, then assign the three ranking styles.
  // Ties = equal values.
}`,
        solution: `function rankRows(rows, valueCol) {
  const sorted = [...rows].sort((a, b) => b[valueCol] - a[valueCol]);
  const out = [];
  let rank = 0;
  let denseRank = 0;
  let prev = null;
  sorted.forEach((r, i) => {
    const v = r[valueCol];
    if (prev === null || v !== prev) {
      rank = i + 1;
      denseRank++;
      prev = v;
    }
    out.push({ value: v, rowNumber: i + 1, rank, denseRank });
  });
  return out;
}`,
        testCases: [
          {
            input: [[{ s: 90 }, { s: 100 }, { s: 90 }, { s: 80 }], 's'],
            expected: [
              { value: 100, rowNumber: 1, rank: 1, denseRank: 1 },
              { value: 90, rowNumber: 2, rank: 2, denseRank: 2 },
              { value: 90, rowNumber: 3, rank: 2, denseRank: 2 },
              { value: 80, rowNumber: 4, rank: 4, denseRank: 3 },
            ],
            label: 'rank skips to 4, denseRank goes to 3',
          },
          {
            input: [[{ s: 5 }, { s: 5 }], 's'],
            expected: [
              { value: 5, rowNumber: 1, rank: 1, denseRank: 1 },
              { value: 5, rowNumber: 2, rank: 1, denseRank: 1 },
            ],
            label: 'All tied',
          },
        ],
        hints: [
          'Copy before sorting ([...rows]) so you do not mutate the input.',
          'rank = current index + 1, but only recalculated when the value CHANGES.',
          'denseRank simply increments by 1 on each new distinct value.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Which clause filters GROUPS after aggregation, rather than individual rows before it?',
        options: ['WHERE', 'HAVING', 'ORDER BY', 'PARTITION BY'],
        correct: 1,
        explanation: 'WHERE runs before GROUP BY and filters individual rows. HAVING runs after aggregation and can therefore reference aggregate results like COUNT(*) or AVG(salary).',
      },
      {
        type: 'code_predict',
        question: 'Salaries in a department are 100, 90, 90, 80. What does RANK() produce, in order?',
        code: `SELECT salary,
       RANK() OVER (ORDER BY salary DESC) AS rank
FROM employees;
-- salaries: 100, 90, 90, 80`,
        expected: '1 2 2 4',
        explanation: 'RANK gives tied rows the same rank and then SKIPS the intervening values — the two 90s both rank 2, so the next distinct value gets 4, not 3. DENSE_RANK would give 1, 2, 2, 3.',
      },
      {
        question: 'You need every employee row shown alongside their department\'s average salary. What should you use?',
        options: [
          'GROUP BY department',
          'A window function: AVG(salary) OVER (PARTITION BY department)',
          'ORDER BY department',
          'HAVING AVG(salary)',
        ],
        correct: 1,
        explanation: 'GROUP BY would collapse each department to a single row, losing the individual employees. A window function computes the aggregate across the partition while preserving every row — "each row plus something about its group" is the signature of a window function.',
      },
      {
        type: 'debug',
        question: 'This query fails with an error. Why?',
        code: `SELECT name, department, salary
FROM employees
WHERE ROW_NUMBER() OVER (PARTITION BY department
                         ORDER BY salary DESC) <= 3;`,
        options: [
          'ROW_NUMBER requires a PARTITION BY clause',
          'Window functions are computed after WHERE, so they cannot be referenced there — wrap it in a subquery or CTE and filter outside',
          'You must use RANK instead of ROW_NUMBER',
          'ORDER BY is not allowed inside OVER',
        ],
        correct: 1,
        explanation: 'The logical order is FROM -> WHERE -> GROUP BY -> HAVING -> SELECT (window functions) -> ORDER BY. At WHERE time the window function does not exist yet. Compute it in a subquery/CTE that assigns an alias, then filter on that alias in the outer query.',
      },
    ],
  },

  // ── 4. SUBQUERIES & CTEs ───────────────────────────────────────────────────
  {
    id: 'db-subqueries-ctes',
    title: 'Subqueries, CTEs & Recursive Queries',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'A subquery is a query nested inside another. A CTE (Common Table Expression, the WITH clause) is a named subquery written up front. CTEs are how you turn an unreadable 60-line nested query into a readable pipeline of named steps — and recursive CTEs let SQL walk trees and graphs, which surprises people who assume that requires application code.',
      },
      {
        type: 'code',
        language: 'sql',
        title: 'Subquery types',
        content: `-- SCALAR subquery — returns exactly one value
SELECT name, salary,
       (SELECT AVG(salary) FROM employees) AS company_avg
FROM employees;

-- IN — returns a column of values
SELECT name FROM users
WHERE id IN (SELECT user_id FROM orders WHERE total > 500);

-- EXISTS — returns true/false; stops at the first match (often fastest)
SELECT name FROM users u
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id);

-- CORRELATED subquery — references the outer query, so it re-runs PER ROW.
-- Powerful but a common performance trap on large tables.
SELECT name, salary, department
FROM employees e
WHERE salary > (SELECT AVG(salary)
                FROM employees
                WHERE department = e.department);  -- <- e. makes it correlated

-- Derived table — a subquery in FROM
SELECT department, avg_salary
FROM (SELECT department, AVG(salary) AS avg_salary
      FROM employees GROUP BY department) AS dept_stats
WHERE avg_salary > 80000;

-- ⚠ NOT IN + NULL is a landmine:
SELECT name FROM users WHERE id NOT IN (SELECT user_id FROM orders);
-- If ANY user_id is NULL, this returns ZERO rows — because "id NOT IN (1, NULL)"
-- evaluates to NULL, never true. Use NOT EXISTS instead, which is NULL-safe.`,
      },
      {
        type: 'code',
        language: 'sql',
        title: 'CTEs — readable pipelines',
        content: `-- The same logic as a nested query, but readable top to bottom.
WITH monthly_sales AS (
  SELECT DATE_TRUNC('month', created_at) AS month,
         SUM(total) AS revenue
  FROM orders
  GROUP BY 1
),
with_growth AS (
  SELECT month,
         revenue,
         LAG(revenue) OVER (ORDER BY month) AS prev_revenue
  FROM monthly_sales
)
SELECT month,
       revenue,
       ROUND(100.0 * (revenue - prev_revenue) / prev_revenue, 1) AS growth_pct
FROM with_growth
WHERE prev_revenue IS NOT NULL
ORDER BY month;

-- Each CTE is a named step. You can reference an earlier CTE in a later one,
-- and reference the same CTE multiple times (unlike a derived table).`,
      },
      {
        type: 'code',
        language: 'sql',
        title: 'Recursive CTEs — walking trees and graphs',
        content: `-- An org chart: employees(id, name, manager_id)
-- Find everyone under Ana, at any depth.

WITH RECURSIVE reports AS (
  -- BASE CASE: where the walk starts
  SELECT id, name, manager_id, 1 AS depth
  FROM employees
  WHERE name = 'Ana'

  UNION ALL

  -- RECURSIVE STEP: joins back to the CTE itself
  SELECT e.id, e.name, e.manager_id, r.depth + 1
  FROM employees e
  JOIN reports r ON e.manager_id = r.id
  WHERE r.depth < 10          -- ALWAYS bound the depth: cycles = infinite loop
)
SELECT * FROM reports ORDER BY depth;

-- How it runs: evaluate the base case, then repeatedly apply the recursive
-- step to the rows added last, until it produces no new rows.

-- Also useful for: category trees, bill-of-materials, generating date series,
-- and finding a path between two nodes in a graph.`,
      },
      {
        type: 'tip',
        title: 'Reach for a CTE by default',
        content: 'If a query needs more than one logical step, write it as CTEs. Nested subqueries are read inside-out; CTEs are read top-down like a program. On modern PostgreSQL, SQL Server and MySQL 8+, CTEs are also optimized just like subqueries, so readability is usually free.',
      },
      {
        type: 'warning',
        title: 'Correlated subqueries run once per outer row',
        content: 'A correlated subquery over a million-row table can mean a million executions. If it is slow, rewrite it as a join against a pre-aggregated CTE — one grouped scan instead of N lookups.',
      },
      {
        type: 'keypoints',
        items: [
          'Scalar returns one value; IN returns a column; EXISTS returns a boolean and short-circuits.',
          'A correlated subquery references the outer query and re-executes per row — a common performance trap.',
          'NOT IN with any NULL in the list returns no rows; use NOT EXISTS, which is NULL-safe.',
          'CTEs (WITH) name each step, can be reused, and read top-down instead of inside-out.',
          'WITH RECURSIVE = base case + UNION ALL + a step joining back to the CTE; always bound the depth.',
        ],
      },
    ],
    exercises: [
      {
        id: 'db-cte-ex1',
        title: 'Recursive CTE — Walk an Org Chart',
        description: 'Implement what WITH RECURSIVE does. findReports(employees, rootName, maxDepth) takes employees like { id, name, managerId } and returns everyone below rootName (excluding the root) as { name, depth }, where the root\'s direct reports have depth 1. Traverse breadth-first and stop past maxDepth. Return [] if rootName is not found.',
        type: 'coding',
        starterCode: `function findReports(employees, rootName, maxDepth) {
  // 1. Base case: find the root employee
  // 2. Recursive step: repeatedly find employees whose managerId is in the
  //    previous level, incrementing depth, until maxDepth or no new rows
}`,
        solution: `function findReports(employees, rootName, maxDepth) {
  const root = employees.find(e => e.name === rootName);
  if (!root) return [];

  const out = [];
  let frontier = [root.id];
  let depth = 1;

  while (frontier.length > 0 && depth <= maxDepth) {
    const next = employees.filter(e => frontier.includes(e.managerId));
    for (const e of next) out.push({ name: e.name, depth });
    frontier = next.map(e => e.id);
    depth++;
  }
  return out;
}`,
        testCases: [
          {
            input: [
              [
                { id: 1, name: 'Ana', managerId: null },
                { id: 2, name: 'Bo', managerId: 1 },
                { id: 3, name: 'Cy', managerId: 1 },
                { id: 4, name: 'Di', managerId: 2 },
              ],
              'Ana',
              10,
            ],
            expected: [
              { name: 'Bo', depth: 1 },
              { name: 'Cy', depth: 1 },
              { name: 'Di', depth: 2 },
            ],
            label: 'Two levels deep, breadth-first',
          },
          {
            input: [
              [
                { id: 1, name: 'Ana', managerId: null },
                { id: 2, name: 'Bo', managerId: 1 },
                { id: 3, name: 'Cy', managerId: 2 },
              ],
              'Ana',
              1,
            ],
            expected: [{ name: 'Bo', depth: 1 }],
            label: 'maxDepth stops the walk',
          },
          { input: [[{ id: 1, name: 'Ana', managerId: null }], 'Zed', 5], expected: [], label: 'Root not found' },
        ],
        hints: [
          'Track a "frontier" of ids from the level you just processed.',
          'Each round: find employees whose managerId is in the frontier.',
          'Stop when the frontier is empty or depth exceeds maxDepth.',
        ],
      },
      {
        id: 'db-cte-ex2',
        title: 'NOT IN vs NOT EXISTS with NULL',
        description: 'Demonstrate the NULL trap. Write notInBuggy(ids, list) that mimics SQL\'s `id NOT IN (list)` including its NULL behaviour: if list contains null, the result is always an empty array (because the comparison is never true). Then notExistsSafe(ids, list) mimics NOT EXISTS: ignore nulls in list and return the ids genuinely absent. Return { buggy, safe } from compareNotIn(ids, list).',
        type: 'coding',
        entryFn: 'compareNotIn',
        starterCode: `function notInBuggy(ids, list) {
  // If list contains null -> return [] (SQL's NOT IN returns no rows)
  // Otherwise -> ids not present in list
}

function notExistsSafe(ids, list) {
  // Ignore nulls; return ids genuinely absent from list
}

// Test driver (already complete — do not modify):
function compareNotIn(ids, list) {
  return { buggy: notInBuggy(ids, list), safe: notExistsSafe(ids, list) };
}`,
        solution: `function notInBuggy(ids, list) {
  if (list.includes(null)) return [];
  return ids.filter(id => !list.includes(id));
}

function notExistsSafe(ids, list) {
  const present = new Set(list.filter(v => v !== null));
  return ids.filter(id => !present.has(id));
}

function compareNotIn(ids, list) {
  return { buggy: notInBuggy(ids, list), safe: notExistsSafe(ids, list) };
}`,
        testCases: [
          {
            input: [[1, 2, 3], [2, null]],
            expected: { buggy: [], safe: [1, 3] },
            label: 'NULL in list destroys NOT IN',
          },
          {
            input: [[1, 2, 3], [2]],
            expected: { buggy: [1, 3], safe: [1, 3] },
            label: 'No NULL — both agree',
          },
          { input: [[1], []], expected: { buggy: [1], safe: [1] }, label: 'Empty list' },
        ],
        hints: [
          'notInBuggy: check list.includes(null) first and bail out with [].',
          'notExistsSafe: strip nulls, then use a Set for the lookup.',
          'This is why experienced engineers default to NOT EXISTS.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why can `WHERE id NOT IN (SELECT user_id FROM orders)` return zero rows unexpectedly?',
        options: [
          'NOT IN is not valid with subqueries',
          'If any user_id is NULL, the comparison evaluates to NULL rather than true, so no row qualifies',
          'NOT IN only works on indexed columns',
          'The subquery must use DISTINCT',
        ],
        correct: 1,
        explanation: '`id NOT IN (1, NULL)` expands to `id <> 1 AND id <> NULL`, and anything compared to NULL is NULL — never true. The whole predicate can never be satisfied. NOT EXISTS handles NULLs correctly and is the safe default.',
      },
      {
        question: 'What makes a subquery "correlated", and why does it matter for performance?',
        options: [
          'It uses a JOIN; it matters because joins are slow',
          'It references a column from the outer query, so it re-executes once per outer row',
          'It returns more than one column',
          'It appears in the FROM clause',
        ],
        correct: 1,
        explanation: 'A correlated subquery depends on the current outer row (e.g. `WHERE department = e.department`), so the engine cannot evaluate it once — it runs per row. Over a large table that is potentially millions of executions; rewriting as a join against a pre-aggregated CTE turns it into a single grouped scan.',
      },
      {
        type: 'fill_blank',
        question: 'A recursive CTE is written as WITH [BLANK] and needs two parts joined by UNION ALL: a [BLANK] case and a recursive step that joins back to the CTE.',
        blanks: ['RECURSIVE', 'base'],
        explanation: 'WITH RECURSIVE name AS (base case UNION ALL recursive step). The base case seeds the result; the recursive step repeatedly applies to newly added rows until none are produced. Always bound the depth so a cycle cannot loop forever.',
      },
    ],
  },

  // ── 5. TRANSACTIONS & CONCURRENCY ──────────────────────────────────────────
  {
    id: 'db-transactions-concurrency',
    title: 'Transactions, Isolation Levels & Concurrency',
    duration: '55 min',
    sections: [
      {
        type: 'text',
        content: 'A transaction groups statements so they either all succeed or all fail. That much is easy. The hard part — and what senior interviews actually probe — is what happens when transactions run *concurrently*: two people buying the last ticket, two transfers hitting the same account. Isolation levels are the dial that controls how much concurrency weirdness you are willing to tolerate in exchange for speed.',
      },
      {
        type: 'code',
        language: 'sql',
        title: 'ACID and the shape of a transaction',
        content: `BEGIN;
  UPDATE accounts SET balance = balance - 100 WHERE id = 1;
  UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;    -- both happen, or neither does
-- ROLLBACK; would undo everything since BEGIN

-- A = ATOMICITY   all statements succeed or all are undone. A crash between
--                 the two UPDATEs above cannot lose the 100.
-- C = CONSISTENCY the database moves from one valid state to another;
--                 constraints (FK, CHECK, UNIQUE) are never left violated.
-- I = ISOLATION   concurrent transactions do not see each other's
--                 half-finished work. This is the one with a dial.
-- D = DURABILITY  once COMMIT returns, the data survives a power cut
--                 (guaranteed by the write-ahead log, flushed to disk).

-- SAVEPOINT — partial rollback inside a transaction
BEGIN;
  INSERT INTO orders (user_id) VALUES (1);
  SAVEPOINT after_order;
  INSERT INTO order_items (order_id, sku) VALUES (currval('orders_id_seq'), 'BAD');
  ROLLBACK TO after_order;   -- undo just the item, keep the order
COMMIT;`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'The four read phenomena and the levels that prevent them',
        content: `DIRTY READ — you read another transaction's UNCOMMITTED change,
             which may then be rolled back. You acted on data that never existed.

NON-REPEATABLE READ — you read row 5 twice in one transaction and get
             different values, because someone committed an UPDATE in between.

PHANTOM READ — you run the same WHERE twice and the second run returns
             MORE ROWS, because someone committed an INSERT matching it.

LOST UPDATE — two transactions read 100, both compute 100+10, both write 110.
             One increment silently vanished.

ISOLATION LEVELS (weakest to strongest):

  Level              Dirty  Non-repeatable  Phantom   Cost
  ----------------------------------------------------------------
  READ UNCOMMITTED    yes        yes          yes     fastest
  READ COMMITTED       -         yes          yes     default in PostgreSQL
  REPEATABLE READ      -          -           yes*    default in MySQL InnoDB
  SERIALIZABLE         -          -            -      slowest, safest

  * PostgreSQL's REPEATABLE READ actually prevents phantoms too, thanks to
    snapshot isolation — stricter than the SQL standard requires.

SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;  -- per transaction

RULE OF THUMB: leave it at the default (READ COMMITTED) and use explicit
locking for the specific operations that need it. Reach for SERIALIZABLE
only when correctness genuinely demands it — and be ready to retry, because
it aborts transactions that would conflict.`,
      },
      {
        type: 'code',
        language: 'sql',
        title: 'Preventing lost updates — the pattern you will actually use',
        content: `-- ✗ BROKEN: read-modify-write in application code
--   Two concurrent buyers both read stock = 1, both write 0, both get a ticket.
--   SELECT stock FROM tickets WHERE id = 1;     -- both read 1
--   UPDATE tickets SET stock = 0 WHERE id = 1;  -- both succeed. Oversold!

-- ✓ FIX 1: do the arithmetic IN the database (atomic, no read needed)
UPDATE tickets
SET stock = stock - 1
WHERE id = 1 AND stock > 0;    -- the guard makes it safe
-- Check the affected row count: 0 means it was already sold out.

-- ✓ FIX 2: pessimistic lock — claim the row, make others wait
BEGIN;
  SELECT stock FROM tickets WHERE id = 1 FOR UPDATE;  -- blocks other writers
  -- ... application logic ...
  UPDATE tickets SET stock = stock - 1 WHERE id = 1;
COMMIT;                                                -- lock released

-- ✓ FIX 3: optimistic lock — no waiting, detect the conflict instead
UPDATE tickets
SET stock = 0, version = version + 1
WHERE id = 1 AND version = 7;   -- the version you originally read
-- 0 rows affected means someone else changed it first: re-read and retry.
-- Best when conflicts are RARE — no lock contention in the common case.

-- DEADLOCK: A locks row 1 then waits for row 2; B locks row 2 then waits
-- for row 1. The database detects the cycle and kills one transaction.
-- PREVENTION: always acquire locks in a consistent order (e.g. ascending id).`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'MVCC — how PostgreSQL avoids readers blocking writers',
        content: `Naive locking makes readers block writers and vice versa. MVCC
(Multi-Version Concurrency Control) avoids that by keeping OLD VERSIONS
of rows around.

  • Every transaction gets a monotonically increasing id (xid).
  • Every row version records xmin (the xid that created it) and
    xmax (the xid that deleted/superseded it).
  • A transaction sees a row version only if:
        xmin is committed AND xmin <= my snapshot
        AND (xmax is empty, or xmax > my snapshot, or xmax aborted)

  • An UPDATE does not overwrite: it writes a NEW version and stamps
    the old one's xmax. Readers on an older snapshot still see the old one.

Consequences worth knowing:
  • Readers never block writers; writers never block readers. Huge win.
  • Dead row versions accumulate -> PostgreSQL needs VACUUM to reclaim them.
  • Long-running transactions hold back the cleanup horizon, causing table
    bloat. "Why is my table 10x its data size?" is usually an idle-in-
    transaction connection somewhere.`,
      },
      {
        type: 'warning',
        title: 'Never do read-modify-write across a network round trip',
        content: 'SELECT the balance, add 10 in your app, then UPDATE — that is a lost update waiting to happen the moment two requests overlap. Either do the arithmetic in SQL (`SET balance = balance + 10`), take `FOR UPDATE`, or use a version column.',
      },
      {
        type: 'tip',
        title: 'The interview answer on isolation levels',
        content: '"READ COMMITTED, the default, stops dirty reads and is right for most work. If I need the same query to return the same rows twice within a transaction I go to REPEATABLE READ. SERIALIZABLE is the only level that fully prevents write skew, but it aborts conflicting transactions, so the application must retry."',
      },
      {
        type: 'keypoints',
        items: [
          'ACID: Atomicity (all or nothing), Consistency (constraints hold), Isolation (concurrency), Durability (survives crashes).',
          'Read phenomena: dirty read, non-repeatable read, phantom read, lost update.',
          'READ COMMITTED (PostgreSQL default) stops dirty reads; SERIALIZABLE stops everything but is slowest.',
          'Prevent lost updates with in-SQL arithmetic, SELECT ... FOR UPDATE, or an optimistic version column.',
          'Deadlocks are broken by the database killing one transaction; prevent them by locking in a consistent order.',
          'MVCC keeps old row versions so readers never block writers — at the cost of needing VACUUM.',
        ],
      },
    ],
    exercises: [
      {
        id: 'db-tx-ex1',
        title: 'Optimistic Locking with a Version Column',
        description: 'Implement optimistic concurrency control. applyUpdate(record, expectedVersion, newValue) takes a record { value, version }. If expectedVersion matches record.version, return { ok: true, record: { value: newValue, version: version + 1 } }. If it does not match, someone else wrote first: return { ok: false, record } with the record UNCHANGED. Never mutate the input.',
        type: 'coding',
        starterCode: `function applyUpdate(record, expectedVersion, newValue) {
  // Version matches -> apply the change and bump the version
  // Version differs  -> reject, leave the record untouched
}`,
        solution: `function applyUpdate(record, expectedVersion, newValue) {
  if (record.version !== expectedVersion) {
    return { ok: false, record: { ...record } };
  }
  return { ok: true, record: { value: newValue, version: record.version + 1 } };
}`,
        testCases: [
          {
            input: [{ value: 'a', version: 7 }, 7, 'b'],
            expected: { ok: true, record: { value: 'b', version: 8 } },
            label: 'Version matches — update applied',
          },
          {
            input: [{ value: 'a', version: 8 }, 7, 'b'],
            expected: { ok: false, record: { value: 'a', version: 8 } },
            label: 'Stale version — rejected, record unchanged',
          },
          {
            input: [{ value: 'x', version: 0 }, 0, 'y'],
            expected: { ok: true, record: { value: 'y', version: 1 } },
            label: 'Version 0 is valid',
          },
        ],
        hints: [
          'Compare record.version with expectedVersion first.',
          'On success return a NEW object with version + 1.',
          'On failure return a copy of the record so the caller can re-read and retry.',
        ],
      },
      {
        id: 'db-tx-ex2',
        title: 'Detect a Deadlock Cycle',
        description: 'A deadlock is a cycle in the wait-for graph. hasDeadlock(waits) takes an array of [waiter, holder] pairs meaning "transaction waiter is blocked by transaction holder". Return true if any cycle exists. Example: [["A","B"],["B","A"]] is a deadlock; [["A","B"],["B","C"]] is not.',
        type: 'coding',
        starterCode: `function hasDeadlock(waits) {
  // Build a graph waiter -> [holders], then detect a cycle
  // (DFS with a "currently on the stack" set is the classic approach)
}`,
        solution: `function hasDeadlock(waits) {
  const graph = new Map();
  for (const [waiter, holder] of waits) {
    if (!graph.has(waiter)) graph.set(waiter, []);
    graph.get(waiter).push(holder);
  }

  const visited = new Set();
  const onStack = new Set();

  function dfs(node) {
    if (onStack.has(node)) return true;   // back edge -> cycle
    if (visited.has(node)) return false;
    visited.add(node);
    onStack.add(node);
    for (const next of graph.get(node) ?? []) {
      if (dfs(next)) return true;
    }
    onStack.delete(node);
    return false;
  }

  for (const node of graph.keys()) {
    if (dfs(node)) return true;
  }
  return false;
}`,
        testCases: [
          { input: [[['A', 'B'], ['B', 'A']]], expected: true, label: 'Two-transaction deadlock' },
          { input: [[['A', 'B'], ['B', 'C']]], expected: false, label: 'A chain, not a cycle' },
          { input: [[['A', 'B'], ['B', 'C'], ['C', 'A']]], expected: true, label: 'Three-way cycle' },
          { input: [[]], expected: false, label: 'No waits at all' },
        ],
        hints: [
          'Build an adjacency map from the [waiter, holder] pairs.',
          'A cycle exists if DFS reaches a node already on the current recursion stack.',
          'Track visited separately from onStack, or you will report false cycles.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Two transactions both read stock = 1 and both write stock = 0. Which phenomenon is this?',
        options: ['Dirty read', 'Phantom read', 'Lost update', 'Non-repeatable read'],
        correct: 2,
        explanation: 'Both transactions based their write on the same stale read, so one update silently overwrote the other — a lost update. Fix it with in-SQL arithmetic and a guard (`SET stock = stock - 1 WHERE stock > 0`), a `FOR UPDATE` lock, or an optimistic version column.',
      },
      {
        question: 'What does MVCC give you that simple read/write locking does not?',
        options: [
          'Smaller database files',
          'Readers never block writers and writers never block readers, because old row versions remain visible to older snapshots',
          'Automatic deadlock prevention',
          'Guaranteed SERIALIZABLE isolation with no cost',
        ],
        correct: 1,
        explanation: 'MVCC keeps multiple versions of each row stamped with the transaction ids that created and superseded them, so a reader can use a consistent older snapshot while a writer creates a new version. The trade-off is dead versions accumulating, which is why PostgreSQL needs VACUUM.',
      },
      {
        type: 'fill_blank',
        question: '`SELECT ... FOR [BLANK]` takes a pessimistic row lock so other writers wait. A version column instead implements [BLANK] locking, which detects the conflict rather than preventing it.',
        blanks: ['UPDATE', 'optimistic'],
        explanation: 'FOR UPDATE locks the selected rows until the transaction ends — good when conflicts are likely. Optimistic locking adds `AND version = ?` to the UPDATE and checks the affected row count, which avoids lock contention when conflicts are rare.',
      },
      {
        type: 'debug',
        question: 'This transfer function occasionally loses money under load. What is the flaw?',
        code: `async function transfer(fromId, toId, amount) {
  const from = await db.query('SELECT balance FROM accounts WHERE id = $1', [fromId]);
  if (from.balance < amount) throw new Error('Insufficient funds');
  await db.query('UPDATE accounts SET balance = $1 WHERE id = $2',
                 [from.balance - amount, fromId]);
  await db.query('UPDATE accounts SET balance = balance + $1 WHERE id = $2',
                 [amount, toId]);
}`,
        options: [
          'The two UPDATEs should be combined into one statement',
          'It reads the balance, computes the new value in JS, then writes it — a lost update; and the statements are not wrapped in a transaction, so a crash between them loses money',
          'It should use SELECT * instead of SELECT balance',
          'The parameters are in the wrong order',
        ],
        correct: 1,
        explanation: 'Two problems. (1) Read-modify-write in application code: two concurrent transfers both read the same balance and the second overwrites the first. (2) No BEGIN/COMMIT: a crash after the debit but before the credit destroys money. Wrap in a transaction and write `SET balance = balance - $1 WHERE id = $2 AND balance >= $1`.',
      },
    ],
  },

  // ── 6. CONSTRAINTS & MIGRATIONS ────────────────────────────────────────────
  {
    id: 'db-constraints-migrations',
    title: 'Constraints, Data Integrity & Migrations',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Constraints are rules the database enforces for you, no matter what code writes to it. Application validation can be bypassed by a buggy service, a manual fix, or a script — a database constraint cannot. Migrations are how you change a schema safely while an application is running against it, which is a genuinely dangerous operation that gets systems taken offline.',
      },
      {
        type: 'code',
        language: 'sql',
        title: 'Every constraint type',
        content: `CREATE TABLE orders (
  id          SERIAL PRIMARY KEY,           -- unique + NOT NULL + indexed

  user_id     INT NOT NULL
              REFERENCES users(id)          -- FOREIGN KEY: must exist in users
              ON DELETE CASCADE             -- delete the user -> delete their orders
              ON UPDATE CASCADE,

  email       TEXT UNIQUE,                  -- no two rows share a value
                                            -- (NULLs are exempt: many allowed)

  status      TEXT NOT NULL DEFAULT 'pending'
              CHECK (status IN ('pending', 'paid', 'shipped', 'cancelled')),

  total_cents INT NOT NULL CHECK (total_cents >= 0),

  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),

  -- Table-level CHECK: can reference several columns
  CONSTRAINT shipped_needs_payment
    CHECK (status <> 'shipped' OR paid_at IS NOT NULL)
);

-- ON DELETE options, in order of how destructive they are:
--   CASCADE      delete the children too
--   RESTRICT     refuse the delete while children exist (safest default)
--   SET NULL     orphan the children by nulling the FK
--   NO ACTION    like RESTRICT, but checked at end of transaction

-- Composite UNIQUE: this pair must be unique, individually they need not be
ALTER TABLE enrollments ADD CONSTRAINT uq_student_course
  UNIQUE (student_id, course_id);

-- Partial unique index: only one ACTIVE subscription per user
CREATE UNIQUE INDEX one_active_sub ON subscriptions(user_id)
  WHERE status = 'active';`,
      },
      {
        type: 'code',
        language: 'sql',
        title: 'Migrations — the dangerous operations',
        content: `-- A migration is a versioned, ordered schema change, checked into git
-- alongside the code that depends on it.

-- ✓ SAFE (fast, no long lock):
ALTER TABLE users ADD COLUMN nickname TEXT;                 -- nullable, no default
CREATE INDEX CONCURRENTLY idx_users_email ON users(email);  -- no write lock
ALTER TABLE users DROP CONSTRAINT some_check;

-- ⚠ DANGEROUS on a large table:
ALTER TABLE users ADD COLUMN plan TEXT NOT NULL DEFAULT 'free';
  -- On older PostgreSQL (<11) and many MySQL versions this REWRITES every row
  -- while holding an exclusive lock. On a 50M-row table that is minutes of
  -- downtime. Modern PostgreSQL stores the default in the catalog instead.

CREATE INDEX idx_users_email ON users(email);
  -- Without CONCURRENTLY this blocks ALL writes for the duration of the build.

ALTER TABLE users ALTER COLUMN age TYPE BIGINT;
  -- Type changes usually rewrite the whole table.

-- THE EXPAND / CONTRACT PATTERN — rename a column with zero downtime.
-- Never do it in one step: old code and new code run simultaneously
-- during a rolling deploy.
--
--   1. EXPAND   add the new column, keep the old one
--                 ALTER TABLE users ADD COLUMN full_name TEXT;
--   2. BACKFILL copy data in batches (avoid one giant locking UPDATE)
--                 UPDATE users SET full_name = name
--                 WHERE full_name IS NULL AND id BETWEEN $1 AND $2;
--   3. DUAL WRITE deploy code that writes BOTH columns, reads the new one
--   4. VERIFY    confirm the columns agree for every row
--   5. CONTRACT  deploy code that only uses the new column,
--                then ALTER TABLE users DROP COLUMN name;
--
-- Each step is independently reversible. That is the whole point.

-- ALWAYS write the down migration:
-- up:   ALTER TABLE users ADD COLUMN nickname TEXT;
-- down: ALTER TABLE users DROP COLUMN nickname;`,
      },
      {
        type: 'warning',
        title: 'A migration runs while the old code is still live',
        content: 'During a rolling deploy, old and new application versions run at the same time against one database. Any migration that the old code cannot tolerate — dropping a column it still selects, adding a NOT NULL column it does not populate — causes errors until the deploy finishes. Expand/contract exists precisely to avoid that window.',
      },
      {
        type: 'tip',
        title: 'Put the constraint in the database, not just the app',
        content: 'Application validation is a nice error message; a database constraint is a guarantee. Data outlives code — it will be touched by scripts, admin tools, other services, and manual fixes. If the rule genuinely must always hold, the database must be the one enforcing it.',
      },
      {
        type: 'keypoints',
        items: [
          'PRIMARY KEY = unique + NOT NULL + indexed. UNIQUE allows multiple NULLs.',
          'FOREIGN KEY guarantees the referenced row exists; choose ON DELETE deliberately (RESTRICT is the safe default).',
          'CHECK enforces value rules; a table-level CHECK can span several columns.',
          'CREATE INDEX CONCURRENTLY avoids blocking writes on a live table.',
          'Adding a NOT NULL column with a default, or changing a column type, can rewrite the whole table.',
          'Rename columns with expand/contract: add, backfill, dual-write, verify, drop — each step reversible.',
          'Always write the down migration.',
        ],
      },
    ],
    exercises: [
      {
        id: 'db-constraints-ex1',
        title: 'Enforce Constraints Before Insert',
        description: 'Implement a mini constraint checker. validateRow(row, existingRows, schema) returns an array of violation strings (empty if the row is valid), checking in this order: for each column in schema.notNull, "<col> cannot be NULL" if the value is null or undefined; for each column in schema.unique, "<col> must be unique" if any existing row has the same non-null value; for each [col, allowed] in schema.oneOf, "<col> must be one of: a, b" if the value is not in the allowed list. Return violations in that order (notNull, then unique, then oneOf), following the column order given.',
        type: 'coding',
        starterCode: `function validateRow(row, existingRows, schema) {
  const errors = [];
  // schema = { notNull: ['a'], unique: ['b'], oneOf: [['status', ['x','y']]] }
  return errors;
}`,
        solution: `function validateRow(row, existingRows, schema) {
  const errors = [];

  for (const col of schema.notNull ?? []) {
    if (row[col] === null || row[col] === undefined) {
      errors.push(\`\${col} cannot be NULL\`);
    }
  }

  for (const col of schema.unique ?? []) {
    const v = row[col];
    if (v === null || v === undefined) continue;   // NULLs are exempt from UNIQUE
    if (existingRows.some(r => r[col] === v)) {
      errors.push(\`\${col} must be unique\`);
    }
  }

  for (const [col, allowed] of schema.oneOf ?? []) {
    if (!allowed.includes(row[col])) {
      errors.push(\`\${col} must be one of: \${allowed.join(', ')}\`);
    }
  }

  return errors;
}`,
        testCases: [
          {
            input: [
              { email: 'a@b.com', status: 'pending' },
              [],
              { notNull: ['email'], unique: ['email'], oneOf: [['status', ['pending', 'paid']]] },
            ],
            expected: [],
            label: 'Valid row',
          },
          {
            input: [
              { email: null, status: 'bogus' },
              [],
              { notNull: ['email'], unique: ['email'], oneOf: [['status', ['pending', 'paid']]] },
            ],
            expected: ['email cannot be NULL', 'status must be one of: pending, paid'],
            label: 'NULL and bad enum',
          },
          {
            input: [
              { email: 'a@b.com' },
              [{ email: 'a@b.com' }],
              { notNull: [], unique: ['email'], oneOf: [] },
            ],
            expected: ['email must be unique'],
            label: 'Duplicate value',
          },
          {
            input: [
              { email: null },
              [{ email: null }],
              { notNull: [], unique: ['email'], oneOf: [] },
            ],
            expected: [],
            label: 'NULLs are exempt from UNIQUE',
          },
        ],
        hints: [
          'Check the three constraint kinds in the stated order.',
          'Skip NULL values when checking UNIQUE — SQL allows many NULLs in a unique column.',
          'Use template strings to build the exact messages.',
        ],
      },
      {
        id: 'db-constraints-ex2',
        title: 'Order Migrations Safely',
        description: 'Migrations must run in dependency order. orderMigrations(migrations) takes items { id, dependsOn } (dependsOn is an array of ids) and returns the ids in a valid execution order — every dependency before the migration that needs it. Among migrations that are ready at the same time, prefer the one appearing earliest in the input. Return null if a circular dependency makes ordering impossible.',
        type: 'coding',
        starterCode: `function orderMigrations(migrations) {
  // Topological sort. Repeatedly take the first migration whose
  // dependencies have all run. If none qualify but some remain -> cycle.
}`,
        solution: `function orderMigrations(migrations) {
  const remaining = [...migrations];
  const done = new Set();
  const order = [];

  while (remaining.length > 0) {
    const idx = remaining.findIndex(m =>
      (m.dependsOn ?? []).every(d => done.has(d))
    );
    if (idx === -1) return null;   // nothing runnable -> circular dependency
    const [next] = remaining.splice(idx, 1);
    done.add(next.id);
    order.push(next.id);
  }
  return order;
}`,
        testCases: [
          {
            input: [[
              { id: 'c', dependsOn: ['b'] },
              { id: 'a', dependsOn: [] },
              { id: 'b', dependsOn: ['a'] },
            ]],
            expected: ['a', 'b', 'c'],
            label: 'Chain resolved into order',
          },
          {
            input: [[
              { id: 'a', dependsOn: [] },
              { id: 'b', dependsOn: [] },
            ]],
            expected: ['a', 'b'],
            label: 'Independent migrations keep input order',
          },
          {
            input: [[
              { id: 'a', dependsOn: ['b'] },
              { id: 'b', dependsOn: ['a'] },
            ]],
            expected: null,
            label: 'Circular dependency detected',
          },
          { input: [[]], expected: [], label: 'Nothing to run' },
        ],
        hints: [
          'findIndex gives you the FIRST runnable migration, preserving input order.',
          'splice removes it from the remaining list and returns it.',
          'If findIndex returns -1 while items remain, there is a cycle.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why add a CHECK constraint in the database when the application already validates the value?',
        options: [
          'Database constraints are faster than application validation',
          'The database is the last line of defence — scripts, other services, and manual fixes bypass application code, and data outlives any one application',
          'CHECK constraints automatically create indexes',
          'It is required for the column to be indexed',
        ],
        correct: 1,
        explanation: 'Application validation produces friendly errors but can always be bypassed — by a migration script, an admin tool, a second service, or a bug. A constraint is enforced by the database for every writer, forever. Do both: validate in the app for UX, constrain in the database for correctness.',
      },
      {
        question: 'On a large live PostgreSQL table, which is safest?',
        options: [
          'CREATE INDEX idx ON users(email);',
          'CREATE INDEX CONCURRENTLY idx ON users(email);',
          'ALTER TABLE users ALTER COLUMN id TYPE BIGINT;',
          'DROP INDEX then CREATE INDEX',
        ],
        correct: 1,
        explanation: 'CREATE INDEX CONCURRENTLY builds the index without taking a write lock, so the table stays writable. A plain CREATE INDEX blocks all writes for the build duration, and a column type change typically rewrites the entire table under an exclusive lock.',
      },
      {
        type: 'fill_blank',
        question: 'To rename a column with zero downtime, use the [BLANK] / contract pattern: add the new column, [BLANK] the data in batches, dual-write, verify, then drop the old column.',
        blanks: ['expand', 'backfill'],
        explanation: 'During a rolling deploy old and new code run simultaneously, so the schema must satisfy both. Expand adds without removing; contract removes only once nothing references the old column.',
      },
      {
        question: 'A users row is deleted. With `ON DELETE RESTRICT` on orders.user_id, what happens?',
        options: [
          'The orders are deleted too',
          'orders.user_id is set to NULL',
          'The delete is refused while any order references that user',
          'The orders are orphaned with an invalid user_id',
        ],
        correct: 2,
        explanation: 'RESTRICT refuses the delete while children exist, forcing you to deal with them explicitly — the safest default. CASCADE would delete the orders, and SET NULL would orphan them. Silently leaving an invalid FK is impossible; that is what the constraint prevents.',
      },
    ],
  },

  // ── 7. SCALING ─────────────────────────────────────────────────────────────
  {
    id: 'db-scaling',
    title: 'Scaling Databases — Replication, Sharding & Caching',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'A single well-indexed PostgreSQL instance handles far more than most people expect — often tens of thousands of queries per second. But when one machine is no longer enough, you have a ladder of options, and taking them in the wrong order adds enormous complexity for nothing. This material is the backbone of system design interviews.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The scaling ladder — take these in order',
        content: `1. FIX YOUR QUERIES FIRST                      (free, biggest win)
   EXPLAIN ANALYZE the slow ones. Add the missing index. Kill the N+1.
   A single missing index routinely causes a 1000x slowdown. Most
   "we need to shard" conversations end here once someone runs EXPLAIN.

2. CONNECTION POOLING                          (cheap, huge)
   Every PostgreSQL connection is an OS process using ~10MB. 10,000 app
   connections will kill the server. PgBouncer multiplexes thousands of
   client connections onto a few dozen real ones.

3. CACHING                                     (cheap, huge for read-heavy)
   Redis in front of expensive reads. Cache-aside is the standard pattern.

4. VERTICAL SCALING                            (easy, has a ceiling)
   Bigger machine. Boring, effective, and buys years. Do not be too proud
   for this — it is almost always cheaper than engineering time.

5. READ REPLICAS                               (moderate complexity)
   Replicate to N followers, send reads there, writes to the primary.
   Solves read-heavy load. Does NOT help write load.

6. PARTITIONING                                (moderate)
   Split one big table into chunks by range (usually time) within ONE
   database. Queries touching one partition skip the rest, and dropping
   old data becomes an instant DROP PARTITION instead of a slow DELETE.

7. SHARDING                                    (last resort — very hard)
   Split data ACROSS machines by a shard key. Only when writes exceed
   what one primary can take. Cross-shard joins and transactions largely
   stop being possible. Do not start here.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Replication and its one big catch',
        content: `PRIMARY (writes) ---> REPLICA 1 (reads)
                 |---> REPLICA 2 (reads)
                 \\---> REPLICA 3 (reads)

ASYNCHRONOUS (the default): the primary commits and returns immediately;
replicas apply the change milliseconds later.
  + Fast writes, no coupling to replica health
  - REPLICATION LAG, and a failover can lose recently committed writes

SYNCHRONOUS: the primary waits for a replica to confirm before committing.
  + No data loss on failover
  - Every write pays the round trip; a slow replica slows all writes

⚠ THE READ-AFTER-WRITE PROBLEM — the bug everyone hits:

   user updates their profile      -> written to PRIMARY
   page reloads, reads profile     -> served by a REPLICA, 50ms behind
   user sees their OLD profile and assumes the save failed

 Fixes:
   • Read from the primary for a short window after a user's own write
   • Route a user's reads to the primary for the rest of their session
   • Pass the write's log position and require the replica to have caught up
   • Optimistically render the value the client just submitted`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Sharding and cache patterns',
        content: `SHARD KEY CHOICE decides everything.

  by user_id      ✓ most queries filter by user -> single-shard, fast
                  ✗ one enormous customer creates a hot shard
  by geography    ✓ data locality, easy compliance boundaries
                  ✗ uneven population = uneven load
  by hash(id)     ✓ even distribution
                  ✗ range queries must hit EVERY shard

  Naive: shard = hash(key) % N.  Adding a shard changes N and remaps
  nearly every key -> a full data reshuffle.
  CONSISTENT HASHING places shards on a hash ring so adding one only
  moves the keys between two adjacent points (~1/N of the data).

WHAT YOU LOSE BY SHARDING:
  • Cross-shard JOINs (you now join in application code)
  • Cross-shard transactions (need two-phase commit or sagas)
  • Global AUTO_INCREMENT (use UUIDs or a snowflake id generator)
  • Simple aggregates (COUNT(*) becomes scatter-gather)

CACHE-ASIDE (the standard pattern):
    value = cache.get(key)
    if value is None:
        value = db.query(...)
        cache.set(key, value, ttl=300)
    return value

  On write: UPDATE the database, then DELETE the cache key.
  Delete, do not update — updating races with concurrent readers and can
  leave a stale value cached permanently.

  Watch for: thundering herd (many misses at once on a hot key when a TTL
  expires — mitigate with a short lock or staggered TTLs).`,
      },
      {
        type: 'warning',
        title: 'Sharding is the last resort, not the first move',
        content: 'Sharding permanently costs you joins, transactions, and operational simplicity. Almost every team that shards early discovers the real problem was a missing index or an N+1 query. Exhaust query tuning, pooling, caching, a bigger machine, and read replicas first — in that order.',
      },
      {
        type: 'tip',
        title: 'Answering "how would you scale this?"',
        content: 'Start with "first I would measure — is this read-heavy or write-heavy, and what do the slow query logs say?" Then walk the ladder: indexes, pooling, cache, bigger box, read replicas, partitioning, sharding. Naming the order and the trade-off at each rung is what the interviewer is listening for, not jumping straight to "shard it".',
      },
      {
        type: 'keypoints',
        items: [
          'Fix queries and add indexes first — most scaling problems are one missing index.',
          'Connection pooling (PgBouncer) prevents thousands of app connections from exhausting the server.',
          'Read replicas scale READS only; writes still bottleneck on the single primary.',
          'Async replication causes lag and the read-after-write problem; route a user to the primary after their own writes.',
          'Partitioning splits a table within one database; sharding splits data across machines.',
          'Sharding costs cross-shard joins, transactions, and global ids — treat it as a last resort.',
          'Cache-aside: read through the cache, and on write update the DB then DELETE (never update) the key.',
        ],
      },
    ],
    exercises: [
      {
        id: 'db-scaling-ex1',
        title: 'Consistent Hashing Ring',
        description: 'Implement shard lookup on a hash ring. pickShard(ringPositions, keyHash) takes a sorted-ascending array of { shard, position } and a keyHash number. Return the shard of the FIRST position >= keyHash. If keyHash is greater than every position, wrap around to the first entry (the ring is circular). Return null for an empty ring.',
        type: 'coding',
        starterCode: `function pickShard(ringPositions, keyHash) {
  // Walk clockwise to the first position >= keyHash; wrap around at the end.
}`,
        solution: `function pickShard(ringPositions, keyHash) {
  if (ringPositions.length === 0) return null;
  for (const entry of ringPositions) {
    if (entry.position >= keyHash) return entry.shard;
  }
  return ringPositions[0].shard;   // wrapped past the end of the ring
}`,
        testCases: [
          {
            input: [[{ shard: 'A', position: 100 }, { shard: 'B', position: 200 }, { shard: 'C', position: 300 }], 150],
            expected: 'B',
            label: 'First position >= 150',
          },
          {
            input: [[{ shard: 'A', position: 100 }, { shard: 'B', position: 200 }], 350],
            expected: 'A',
            label: 'Wraps around the ring',
          },
          {
            input: [[{ shard: 'A', position: 100 }], 100],
            expected: 'A',
            label: 'Exact match on the boundary',
          },
          { input: [[], 50], expected: null, label: 'Empty ring' },
        ],
        hints: [
          'The array is already sorted — a simple scan is enough.',
          '">=" matters: a key landing exactly on a position belongs to that shard.',
          'Falling off the end means wrapping to index 0.',
        ],
      },
      {
        id: 'db-scaling-ex2',
        title: 'Cache-Aside with TTL',
        description: 'Implement cache-aside. cacheAside(ops, ttl) processes operations against a cache and a fake database, returning an array describing each read. Ops: ["read", key, now] and ["write", key, value, now]. On read: if the key is cached and (now - storedAt) < ttl, push { key, value, source: "cache" }; otherwise read the db value, store it with storedAt = now, and push { key, value, source: "db" }. On write: set the db value AND delete the cache key. The db starts as { a: "A", b: "B" } and unknown keys read as null.',
        type: 'coding',
        starterCode: `function cacheAside(ops, ttl) {
  const db = { a: 'A', b: 'B' };
  const cache = new Map();   // key -> { value, storedAt }
  const results = [];
  // ... process ops ...
  return results;
}`,
        solution: `function cacheAside(ops, ttl) {
  const db = { a: 'A', b: 'B' };
  const cache = new Map();
  const results = [];

  for (const [op, key, a, b] of ops) {
    if (op === 'write') {
      const value = a;
      db[key] = value;
      cache.delete(key);          // delete, never update
    } else {
      const now = a;
      const hit = cache.get(key);
      if (hit && now - hit.storedAt < ttl) {
        results.push({ key, value: hit.value, source: 'cache' });
      } else {
        const value = key in db ? db[key] : null;
        cache.set(key, { value, storedAt: now });
        results.push({ key, value, source: 'db' });
      }
    }
  }
  return results;
}`,
        testCases: [
          {
            input: [[['read', 'a', 0], ['read', 'a', 10]], 100],
            expected: [
              { key: 'a', value: 'A', source: 'db' },
              { key: 'a', value: 'A', source: 'cache' },
            ],
            label: 'Miss then hit',
          },
          {
            input: [[['read', 'a', 0], ['read', 'a', 500]], 100],
            expected: [
              { key: 'a', value: 'A', source: 'db' },
              { key: 'a', value: 'A', source: 'db' },
            ],
            label: 'TTL expired — back to the db',
          },
          {
            input: [[['read', 'a', 0], ['write', 'a', 'NEW', 1], ['read', 'a', 2]], 100],
            expected: [
              { key: 'a', value: 'A', source: 'db' },
              { key: 'a', value: 'NEW', source: 'db' },
            ],
            label: 'Write invalidates the cache',
          },
          {
            input: [[['read', 'zz', 0]], 100],
            expected: [{ key: 'zz', value: null, source: 'db' }],
            label: 'Unknown key reads as null',
          },
        ],
        hints: [
          'A write produces no result entry — only reads do.',
          'Cache entries need a timestamp so you can compare against the TTL.',
          'On write: set db, then cache.delete(key) — never cache.set.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Your app is read-heavy and the database is at capacity. Which step should you take FIRST?',
        options: [
          'Shard the database across 8 machines',
          'Run EXPLAIN on the slow queries and add missing indexes',
          'Rewrite it on a NoSQL database',
          'Add 20 read replicas',
        ],
        correct: 1,
        explanation: 'Query tuning is free, fast, and routinely produces 100–1000x improvements. Sharding is enormously complex and permanently costs you joins and transactions. Most "we need to scale" problems are a missing index or an N+1 query, and every other option is far more expensive than checking that first.',
      },
      {
        question: 'A user saves their profile and immediately sees the old values. What is the cause?',
        options: [
          'The write failed silently',
          'Replication lag — the write went to the primary but the read was served by a replica that has not caught up',
          'The cache TTL is too long',
          'A deadlock rolled the write back',
        ],
        correct: 1,
        explanation: 'This is the read-after-write consistency problem with asynchronous replication. Fix it by routing a user\'s reads to the primary for a short window after their own write, or by requiring the replica to have reached the write\'s log position.',
      },
      {
        type: 'fill_blank',
        question: 'Read replicas scale [BLANK] but not writes. With cache-aside, a write should update the database and then [BLANK] the cache key rather than overwriting it.',
        blanks: ['reads', 'delete'],
        explanation: 'All writes still funnel through the single primary, so replicas do nothing for write load. Deleting rather than updating the cache key avoids a race where two concurrent writers interleave and leave a stale value cached indefinitely — the next read simply repopulates it.',
      },
      {
        question: 'Why is `shard = hash(key) % N` a poor scheme when you need to add a shard?',
        options: [
          'The modulo operation is too slow',
          'Changing N changes the result for almost every key, forcing a near-complete data reshuffle',
          'Hash functions cannot be used for sharding',
          'It only works for numeric keys',
        ],
        correct: 1,
        explanation: 'Going from N=4 to N=5 changes hash(key) % N for roughly 80% of keys, so nearly all data must move — usually while the system is live. Consistent hashing places shards on a ring so adding one only moves the keys between two adjacent points, about 1/N of the data.',
      },
    ],
  },
];
