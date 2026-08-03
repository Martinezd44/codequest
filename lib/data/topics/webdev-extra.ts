import type { Lesson } from '../../types';

/**
 * Additional Web Development lessons, spread into webdevTopic in other.ts.
 * Existing lessons cover how the web works, HTML, CSS, and the DOM.
 */
export const webdevExtraLessons: Lesson[] = [
  // ── 1. RESPONSIVE LAYOUT ───────────────────────────────────────────────────
  {
    id: 'web-5',
    title: 'Responsive Design & Modern CSS Layout',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Your users are on phones, laptops, tablets, and occasionally a 34-inch monitor. Modern CSS handles this with layout systems that adapt on their own rather than a pile of breakpoint overrides — and knowing which of Flexbox and Grid to reach for removes most of the fighting people do with CSS.',
      },
      {
        type: 'code',
        language: 'css',
        title: 'Flexbox vs Grid — the decision, then the properties',
        content: `/* THE RULE OF THUMB
   Flexbox = ONE dimension (a row OR a column), content-driven sizing.
   Grid    = TWO dimensions (rows AND columns), layout-driven placement.

   "Space these buttons in a row"        -> Flexbox
   "Put a header, sidebar, and main in
    a page-level arrangement"            -> Grid
   They compose freely: Grid for the page, Flexbox inside each cell. */

.toolbar {
  display: flex;
  justify-content: space-between;  /* MAIN axis (along flex-direction) */
  align-items: center;             /* CROSS axis (perpendicular)       */
  gap: 1rem;                       /* replaces margin hacks entirely   */
  flex-wrap: wrap;                 /* let items drop to the next line  */
}
.toolbar .spacer { flex: 1; }      /* grow to fill remaining space     */
/* flex: 1 is shorthand for grow:1 shrink:1 basis:0% */

.page {
  display: grid;
  grid-template-columns: 240px 1fr;   /* fixed sidebar, flexible main */
  grid-template-areas:
    "sidebar header"
    "sidebar main";
  gap: 1rem;
  min-height: 100vh;
}
.page > nav    { grid-area: sidebar; }
.page > header { grid-area: header; }
.page > main   { grid-area: main; }

/* THE RESPONSIVE GRID WITH NO MEDIA QUERIES AT ALL — this one line
   handles every screen width by itself: */
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
}
/* auto-fit packs as many 280px-minimum columns as fit, then shares the
   leftover space. One column on a phone, four on a desktop. */`,
      },
      {
        type: 'code',
        language: 'css',
        title: 'Mobile-first, units, and container queries',
        content: `/* MOBILE-FIRST: write the small-screen layout as the default, then ADD
   complexity at larger widths with min-width queries. Starting desktop
   and subtracting produces far more override churn. */
.card { padding: 1rem; }                      /* phones get this      */
@media (min-width: 768px)  { .card { padding: 2rem; } }
@media (min-width: 1280px) { .card { padding: 3rem; } }

/* Pick breakpoints where YOUR layout breaks, not from device names —
   device sizes change constantly and there are hundreds of them. */

/* UNITS THAT MATTER
   px    fixed. Fine for borders and small fixed details.
   rem   relative to the ROOT font size. Use for type and spacing —
         it respects the user's browser font-size setting, which px
         silently overrides. This is an accessibility issue, not taste.
   em    relative to the ELEMENT's font size; compounds when nested.
   %     relative to the parent.
   vw/vh viewport width/height.
   ⚠ 100vh on mobile includes the area under the browser chrome, so
     content gets cut off. Use 100dvh (dynamic viewport height). */

/* FLUID TYPE without breakpoints — clamp(min, preferred, max) */
h1 { font-size: clamp(1.5rem, 4vw + 1rem, 3rem); }

/* CONTAINER QUERIES — respond to the PARENT's width, not the screen.
   This is what media queries could never do: the same component can be
   narrow in a sidebar and wide in a main column on the SAME page. */
.card-container { container-type: inline-size; }
@container (min-width: 400px) {
  .card { display: grid; grid-template-columns: 120px 1fr; }
}

/* CUSTOM PROPERTIES cascade and can be changed at runtime */
:root { --space: 1rem; --brand: #06b6d4; }
.button { padding: var(--space); background: var(--brand); }
@media (prefers-color-scheme: dark) { :root { --brand: #22d3ee; } }

/* RESPECT USER PREFERENCES — not optional for some people */
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}`,
      },
      {
        type: 'warning',
        title: 'Never disable zoom',
        content: 'Adding user-scalable=no or maximum-scale=1 to the viewport meta tag stops people pinch-zooming. For anyone with low vision that can make a site unusable, and it fails WCAG. The correct viewport tag is simply width=device-width, initial-scale=1.',
      },
      {
        type: 'tip',
        title: 'Design from the smallest screen up',
        content: 'A phone forces you to decide what actually matters, because there is no room for anything else. Adding to that on wider screens is easy; removing from a dense desktop layout means fighting your own CSS with override after override.',
      },
      {
        type: 'keypoints',
        items: [
          'Flexbox is one-dimensional and content-driven; Grid is two-dimensional and layout-driven. Combine them.',
          'repeat(auto-fit, minmax(Xpx, 1fr)) gives a fully responsive grid with no media queries.',
          'Write mobile-first with min-width queries, and pick breakpoints where your layout breaks.',
          'Use rem for type and spacing so the user\'s font-size preference is respected.',
          'Use 100dvh rather than 100vh to avoid mobile browser chrome clipping content.',
          'Container queries let one component adapt to its parent, not the viewport.',
          'Honour prefers-reduced-motion and never disable pinch zoom.',
        ],
      },
    ],
    exercises: [
      {
        id: 'web-5-ex1',
        title: 'Compute Responsive Grid Columns',
        description: 'Model what auto-fit does. gridColumns(containerWidth, minColumnWidth, gap) returns how many columns fit. Each column needs at least minColumnWidth, and there is a gap between adjacent columns (n columns have n-1 gaps). Return at least 1 even if the container is narrower than one column, and 0 if containerWidth or minColumnWidth is 0 or negative.',
        type: 'coding',
        starterCode: `function gridColumns(containerWidth, minColumnWidth, gap) {
  // n columns need n*min + (n-1)*gap <= containerWidth
}`,
        solution: `function gridColumns(containerWidth, minColumnWidth, gap) {
  if (containerWidth <= 0 || minColumnWidth <= 0) return 0;
  let n = 1;
  while ((n + 1) * minColumnWidth + n * gap <= containerWidth) {
    n++;
  }
  return n;
}`,
        testCases: [
          { input: [1200, 280, 16], expected: 4, label: 'Desktop fits four cards' },
          { input: [375, 280, 16], expected: 1, label: 'Phone gets one column' },
          { input: [800, 280, 16], expected: 2, label: 'Tablet fits two' },
          { input: [100, 280, 16], expected: 1, label: 'Narrower than one column still returns 1' },
          { input: [0, 280, 16], expected: 0, label: 'No container' },
        ],
        hints: [
          'n columns have n-1 gaps between them.',
          'Start at 1 and grow while the next column would still fit.',
          'The minimum of 1 is what stops a layout collapsing entirely.',
        ],
      },
      {
        id: 'web-5-ex2',
        title: 'Pick the Active Breakpoint',
        description: 'Mobile-first means the largest matching min-width wins. activeBreakpoint(width, breakpoints) takes breakpoints as { name, minWidth } in any order and returns the name of the one with the largest minWidth that is less than or equal to width. Return "base" if none match or the list is empty.',
        type: 'coding',
        starterCode: `function activeBreakpoint(width, breakpoints) {
  // largest minWidth <= width wins; nothing matches -> "base"
}`,
        solution: `function activeBreakpoint(width, breakpoints) {
  let best = null;
  for (const bp of breakpoints) {
    if (bp.minWidth <= width && (best === null || bp.minWidth > best.minWidth)) {
      best = bp;
    }
  }
  return best ? best.name : 'base';
}`,
        testCases: [
          {
            input: [1400, [{ name: 'sm', minWidth: 640 }, { name: 'lg', minWidth: 1024 }, { name: 'xl', minWidth: 1280 }]],
            expected: 'xl',
            label: 'Largest match wins',
          },
          {
            input: [700, [{ name: 'sm', minWidth: 640 }, { name: 'lg', minWidth: 1024 }]],
            expected: 'sm',
            label: 'lg does not apply yet',
          },
          {
            input: [320, [{ name: 'sm', minWidth: 640 }]],
            expected: 'base',
            label: 'Below every breakpoint',
          },
          { input: [1000, []], expected: 'base', label: 'No breakpoints defined' },
        ],
        hints: [
          'Order in the array does not matter — compare minWidth values.',
          'Use <= so a width exactly at the breakpoint activates it.',
          '"base" is the mobile-first default that always applies.',
        ],
      },
    ],
    quiz: [
      {
        question: 'You need a card layout that shows one column on a phone and four on a desktop, with no media queries. What achieves this?',
        options: [
          'display: flex with flex-wrap',
          'grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))',
          'float: left with percentage widths',
          'position: absolute with calculated offsets',
        ],
        correct: 1,
        explanation: 'auto-fit packs in as many columns of at least 280px as will fit, then distributes the remaining space via 1fr. The column count changes with the container width automatically, so one declaration replaces every breakpoint you would otherwise write.',
      },
      {
        question: 'Why prefer rem over px for font sizes?',
        options: [
          'rem renders faster',
          'rem scales with the user\'s browser font-size setting, so people who have increased it for readability are respected; px silently overrides that preference',
          'px is deprecated',
          'rem produces sharper text',
        ],
        correct: 1,
        explanation: 'Users who set a larger default font size have usually done so because they need it. A px font size ignores that entirely. This is an accessibility requirement rather than a stylistic preference — and it is why rem is the default choice for type and spacing.',
      },
      {
        type: 'fill_blank',
        question: 'A [BLANK] query lets a component respond to its parent\'s width rather than the viewport, so the same card can be narrow in a sidebar and wide in a main column. Use 100[BLANK] instead of 100vh so mobile browser chrome does not clip content.',
        blanks: ['container', 'dvh'],
        explanation: 'Media queries only know about the viewport, so a reusable component could never adapt to the space it was actually placed in. dvh (dynamic viewport height) accounts for the collapsing address bar, which 100vh does not — a very common cause of cut-off mobile layouts.',
      },
      {
        question: 'Which viewport meta tag is correct?',
        options: [
          'width=device-width, initial-scale=1, user-scalable=no',
          'width=device-width, initial-scale=1',
          'width=1024, initial-scale=1',
          'width=device-width, maximum-scale=1',
        ],
        correct: 1,
        explanation: 'Disabling zoom via user-scalable=no or maximum-scale=1 prevents people with low vision from pinch-zooming, which makes some sites unusable and fails WCAG. The plain width=device-width with initial-scale=1 is all that is needed.',
      },
    ],
  },

  // ── 2. ACCESSIBILITY ───────────────────────────────────────────────────────
  {
    id: 'web-6',
    title: 'Web Accessibility',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Roughly one in six people worldwide lives with a significant disability. Accessible sites are also better for everyone: captions help in noisy rooms, keyboard navigation is faster for power users, and good contrast helps in sunlight. In many jurisdictions it is also a legal requirement, and it comes up in front-end interviews constantly.',
      },
      {
        type: 'code',
        language: 'html',
        title: 'Semantic HTML does most of the work',
        content: `<!-- ✗ DIV SOUP: no meaning, no keyboard support, no announcement -->
<div class="nav">
  <div class="link" onclick="go('/about')">About</div>
</div>
<div class="btn" onclick="save()">Save</div>

<!-- ✓ SEMANTIC: focusable, keyboard-operable, and announced correctly,
     all without a single line of extra code -->
<nav>
  <a href="/about">About</a>
</nav>
<button type="button" onclick="save()">Save</button>

<!-- A real <button> gives you: Tab focus, Enter and Space activation,
     a focus ring, the "button" role, and disabled-state semantics.
     Recreating all of that on a div takes tabindex, keydown handlers,
     role, and aria-disabled — and people usually get it wrong. -->

<!-- LANDMARKS let screen reader users jump straight to a region -->
<header>...</header>
<nav aria-label="Main">...</nav>
<main>...</main>            <!-- exactly one per page -->
<aside>...</aside>
<footer>...</footer>

<!-- HEADINGS ARE AN OUTLINE, NOT STYLING. Screen reader users navigate
     by heading. Never skip a level to get a smaller size — use CSS. -->
<h1>Page title</h1>          <!-- one per page -->
  <h2>Section</h2>
    <h3>Subsection</h3>

<!-- IMAGES: alt describes PURPOSE, not appearance -->
<img src="chart.png" alt="Revenue grew 40% between Q1 and Q3">
<img src="divider.png" alt="">     <!-- decorative: empty alt, so it is
                                        skipped rather than announced -->
<!-- Omitting alt entirely makes some screen readers read the filename. -->

<!-- FORMS: every control needs a real label -->
<label for="email">Email address</label>
<input id="email" type="email" autocomplete="email" required>`,
      },
      {
        type: 'code',
        language: 'html',
        title: 'Keyboard, ARIA, and contrast',
        content: `<!-- KEYBOARD: everything interactive must be reachable and operable -->
<!-- Tab order follows DOM order. Do not use positive tabindex values —
     tabindex="5" creates a confusing order that breaks as soon as
     anything moves. Only 0 (focusable) and -1 (programmatically
     focusable only) are useful. -->

<!-- ⚠ NEVER remove focus styles without a replacement -->
<style>
  :focus { outline: none; }                 /* ✗ keyboard users are lost */
  :focus-visible { outline: 2px solid #06b6d4; outline-offset: 2px; }  /* ✓ */
</style>
<!-- :focus-visible shows the ring for keyboard focus but not mouse
     clicks, which is the behaviour most people actually want. -->

<!-- Skip link so keyboard users can bypass a long nav -->
<a href="#main" class="skip-link">Skip to content</a>

<!-- ARIA: five rules that prevent most misuse -->
<!-- 1. Prefer a native element. No ARIA is better than bad ARIA. -->
<!-- 2. Do not change native semantics: <button role="heading"> is wrong -->
<!-- 3. All interactive ARIA controls must be keyboard operable -->
<!-- 4. Do not put role="presentation" or aria-hidden on a focusable
        element — it becomes focusable but unannounced -->
<!-- 5. Every interactive element needs an accessible name -->

<button aria-label="Close dialog">×</button>   <!-- icon-only needs a name -->
<input aria-invalid="true" aria-describedby="err">
<span id="err" role="alert">Password must be 8+ characters</span>

<!-- LIVE REGIONS announce dynamic changes -->
<div aria-live="polite">3 results found</div>   <!-- waits for a pause -->
<div aria-live="assertive">Session expiring</div> <!-- interrupts; use rarely -->

<!-- CONTRAST (WCAG AA): 4.5:1 for normal text, 3:1 for large text and
     UI components. And never use colour ALONE to convey meaning —
     pair it with text or an icon, or colourblind users lose it. -->`,
      },
      {
        type: 'warning',
        title: 'Automated checks catch only a fraction',
        content: 'Tools like axe and Lighthouse reliably find missing alt text, contrast failures, and unlabelled inputs — but they cannot judge whether alt text is meaningful, whether focus order makes sense, or whether a custom widget is usable. Studies consistently put automated coverage around a third of issues. Tab through the page yourself and try a screen reader.',
      },
      {
        type: 'tip',
        title: 'The two-minute audit',
        content: 'Unplug your mouse and Tab through the page: can you reach and operate everything, and can you always see where focus is? Then zoom to 200% and check nothing is cut off or overlapping. Those two checks find a large share of real problems before any tooling is involved.',
      },
      {
        type: 'keypoints',
        items: [
          'Semantic HTML provides focus, keyboard operation, and roles for free — a div recreates none of it.',
          'Headings form a navigable outline; never skip levels for visual size.',
          'alt describes purpose; decorative images take an empty alt, never a missing one.',
          'Use :focus-visible rather than removing outlines, and avoid positive tabindex.',
          'Prefer native elements over ARIA; no ARIA beats bad ARIA.',
          'WCAG AA needs 4.5:1 contrast for normal text, and colour must never be the only signal.',
          'Automated tools find roughly a third of issues — keyboard and zoom testing find the rest.',
        ],
      },
    ],
    exercises: [
      {
        id: 'web-6-ex1',
        title: 'Validate a Heading Outline',
        description: 'Screen reader users navigate by heading, so the outline must be sound. checkHeadings(levels) takes heading levels in document order and returns an array of problems in this order: "missing h1" if there is no level 1; "multiple h1" if there is more than one; "skipped level: h<n>" for each heading whose level exceeds the previous heading\'s level by more than 1, in document order. Return [] for an empty list.',
        type: 'coding',
        starterCode: `function checkHeadings(levels) {
  // missing h1 -> multiple h1 -> skipped levels in document order
}`,
        solution: `function checkHeadings(levels) {
  if (levels.length === 0) return [];
  const problems = [];
  const h1Count = levels.filter(l => l === 1).length;

  if (h1Count === 0) problems.push('missing h1');
  if (h1Count > 1) problems.push('multiple h1');

  for (let i = 1; i < levels.length; i++) {
    if (levels[i] - levels[i - 1] > 1) {
      problems.push(\`skipped level: h\${levels[i]}\`);
    }
  }
  return problems;
}`,
        testCases: [
          { input: [[1, 2, 3, 2]], expected: [], label: 'A sound outline' },
          { input: [[1, 3]], expected: ['skipped level: h3'], label: 'h2 was skipped' },
          { input: [[2, 3]], expected: ['missing h1'], label: 'No top-level heading' },
          { input: [[1, 2, 1]], expected: ['multiple h1'], label: 'Two h1 elements' },
          { input: [[]], expected: [], label: 'No headings' },
        ],
        hints: [
          'Count the h1 elements before walking the sequence.',
          'Going back UP levels is always fine — only jumping down by more than one is a skip.',
          'Report skips in document order.',
        ],
      },
      {
        id: 'web-6-ex2',
        title: 'Check Contrast Against WCAG AA',
        description: 'Implement the WCAG contrast test. meetsContrast(ratio, fontSizePx, isBold) returns true when the ratio meets AA: large text needs 3:1, normal text needs 4.5:1. Text counts as large when it is at least 24px, or at least 18.66px when bold. Return false for a ratio of 0 or below.',
        type: 'coding',
        starterCode: `function meetsContrast(ratio, fontSizePx, isBold) {
  // large text: >=24px, or >=18.66px when bold -> needs 3:1
  // otherwise -> needs 4.5:1
}`,
        solution: `function meetsContrast(ratio, fontSizePx, isBold) {
  if (ratio <= 0) return false;
  const isLarge = fontSizePx >= 24 || (isBold && fontSizePx >= 18.66);
  return ratio >= (isLarge ? 3 : 4.5);
}`,
        testCases: [
          { input: [4.5, 16, false], expected: true, label: 'Normal text exactly at the threshold' },
          { input: [4.4, 16, false], expected: false, label: 'Just below the threshold fails' },
          { input: [3, 24, false], expected: true, label: 'Large text has a lower requirement' },
          { input: [3, 19, true], expected: true, label: 'Bold 19px counts as large' },
          { input: [3, 19, false], expected: false, label: 'Non-bold 19px is normal text' },
          { input: [0, 16, false], expected: false, label: 'Invalid ratio' },
        ],
        hints: [
          'Determine whether the text is large first.',
          'Bold lowers the size threshold to 18.66px.',
          'Use >= so a value exactly at the threshold passes.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why use a <button> rather than a <div> with an onclick handler?',
        options: [
          'Buttons are easier to style',
          'A button is focusable, activates on Enter and Space, exposes the button role, and supports disabled state — a div provides none of that without substantial extra work',
          'Divs cannot have click handlers',
          'It only matters for form submission',
        ],
        correct: 1,
        explanation: 'Native elements carry behaviour and semantics that assistive technology depends on. Reproducing them on a div requires tabindex, keyboard handlers for both Enter and Space, a role, and disabled handling — and most implementations miss at least one.',
      },
      {
        question: 'An image is purely decorative. What should its alt attribute be?',
        options: [
          'Omit the alt attribute entirely',
          'alt="" — an empty alt tells assistive technology to skip it, whereas a missing alt may cause the filename to be read aloud',
          'alt="decorative image"',
          'alt="spacer"',
        ],
        correct: 1,
        explanation: 'An empty alt explicitly marks the image as presentational so it is ignored. Omitting the attribute leaves the software guessing, and several screen readers fall back to announcing the file name — which is worse than silence.',
      },
      {
        type: 'fill_blank',
        question: 'Use :focus-[BLANK] to show a focus ring for keyboard users without showing it on mouse clicks. WCAG AA requires a contrast ratio of [BLANK]:1 for normal-sized text.',
        blanks: ['visible', '4.5'],
        explanation: ':focus-visible applies the browser\'s heuristic for when a focus indicator is genuinely useful, which is why it replaced the common (and harmful) practice of removing outlines entirely. Large text drops to 3:1 because it is easier to read at lower contrast.',
      },
      {
        question: 'An automated accessibility scan reports zero issues. What can you conclude?',
        options: [
          'The site is fully accessible',
          'Only that the machine-checkable subset passed — automated tools catch roughly a third of issues and cannot judge alt text quality, focus order, or custom widget usability',
          'The scan was misconfigured',
          'Manual testing is unnecessary',
        ],
        correct: 1,
        explanation: 'Tools verify things with objective rules: contrast values, missing labels, invalid ARIA. They cannot tell whether alt text conveys the right meaning, whether tab order is logical, or whether a custom dropdown is operable. Keyboard and screen reader testing remain necessary.',
      },
    ],
  },

  // ── 3. BROWSER STORAGE ─────────────────────────────────────────────────────
  {
    id: 'web-7',
    title: 'Browser Storage & Caching',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Browsers offer at least five ways to persist data, each with different size limits, lifetimes, and security properties. Choosing wrongly leads to lost data, blown quotas, or an authentication token sitting somewhere any injected script can read it.',
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'The options, and what each is actually for',
        content: `// ── localStorage — persists until explicitly cleared ────────────
localStorage.setItem('theme', 'dark');
localStorage.getItem('theme');
// ~5-10MB, STRINGS ONLY, synchronous (so it blocks the main thread),
// shared across all tabs of the origin, survives browser restarts.
// For: user preferences, draft content, non-sensitive cached data.

// ── sessionStorage — same API, cleared when the TAB closes ──────
// Separate per tab, so two tabs of the same site do not share it.
// For: multi-step form state, "where was I in this flow".

// Objects must be serialised, and parsing needs a guard because the
// value may be absent or corrupted:
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;          // never let bad stored data crash boot
  }
}

// ── COOKIES — the only storage sent automatically to the server ─
// ~4KB each, attached to EVERY matching request (so they cost bandwidth).
// Set from the server for anything security-relevant:
//   Set-Cookie: session=abc; HttpOnly; Secure; SameSite=Lax; Max-Age=3600
//   HttpOnly  JavaScript cannot read it -> XSS cannot steal the session
//   Secure    HTTPS only
//   SameSite  CSRF protection

// ── IndexedDB — a real transactional database in the browser ────
// Hundreds of MB, ASYNCHRONOUS, stores structured objects (not just
// strings), supports indexes and transactions.
// For: offline data, large datasets, anything localStorage is too small
// or too synchronous for. The raw API is awkward; use idb or Dexie.

// ── CACHE API — request/response pairs, used by service workers ──
// For: offline assets and network response caching.

// ⚠ NEVER PUT AUTH TOKENS IN localStorage. Any XSS on your origin can
//   read every key and exfiltrate the token. An HttpOnly cookie is
//   unreadable from JavaScript, which is precisely the protection you
//   want for a credential.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'HTTP caching — the layer above all of this',
        content: `THE HEADERS THAT DECIDE EVERYTHING

  Cache-Control: max-age=31536000, immutable
    Cache for a year and never revalidate. Correct ONLY for
    content-hashed filenames (app.a3f2c1.js), where a change produces
    a different URL.

  Cache-Control: no-cache
    ⚠ Does NOT mean "do not cache". It means "cache it, but revalidate
      before every use". The one that means do not store anything is
      no-store — used for pages containing personal data.

  Cache-Control: private
    Browser may cache; shared caches and CDNs must not. Use for
    anything user-specific.

VALIDATION — avoid re-downloading what has not changed
  ETag: "abc123"           the server sends a content fingerprint
  If-None-Match: "abc123"  the browser sends it back next time
  -> 304 Not Modified      no body transferred, just headers

  Last-Modified / If-Modified-Since works the same way with dates and
  is less precise.

THE STANDARD STRATEGY
  index.html    no-cache — always revalidate, because it points at the
                hashed asset filenames
  /assets/*     max-age=31536000, immutable — the hash IS the version
  /api/*        no-store, or short max-age with private

  This gives instant repeat loads while making a deploy take effect
  immediately: the HTML is revalidated, and it references new filenames.

⚠ CACHING A DEPLOY MISTAKE IS EXPENSIVE. If you serve index.html with a
  long max-age, users can be stuck on a broken version for as long as
  the max-age lasts and there is no way to reach them. Get the HTML
  caching right before anything else.

CLEARING STORAGE — the browser evicts under pressure, and users clear
it deliberately. Anything you cannot afford to lose must live on the
server; treat all client storage as a cache, never as a source of truth.`,
      },
      {
        type: 'warning',
        title: 'localStorage is synchronous and blocks the main thread',
        content: 'Every read and write is blocking, so large values or frequent access during page load cause measurable jank. It is also string-only, meaning JSON serialisation costs on every access. For anything beyond small preferences, use IndexedDB — it is asynchronous and stores structured data directly.',
      },
      {
        type: 'tip',
        title: 'Always guard the parse',
        content: 'Stored JSON may be missing, truncated, or left over from an older version of your schema with a different shape. An unguarded JSON.parse throws during startup and can leave users with a permanently blank page that only clearing site data fixes. Wrap it, and return a sensible default.',
      },
      {
        type: 'keypoints',
        items: [
          'localStorage persists and is shared across tabs; sessionStorage is per-tab and cleared on close.',
          'Both are synchronous and string-only — serialise, and guard the parse.',
          'Cookies are the only storage sent automatically to the server; use HttpOnly, Secure, SameSite.',
          'Never store auth tokens in localStorage — XSS can read every key.',
          'IndexedDB is asynchronous, large, and stores structured data.',
          'no-cache means revalidate; no-store means do not persist at all.',
          'Hashed assets get immutable long caching; HTML must revalidate or a bad deploy becomes unreachable.',
        ],
      },
    ],
    exercises: [
      {
        id: 'web-7-ex1',
        title: 'Choose the Right Storage',
        description: 'Pick storage by requirement. chooseStorage(need) returns: "cookie" when need.sentToServer is true; "indexeddb" when need.sizeKb > 1000; "sessionstorage" when need.perTab is true; "localstorage" otherwise. Check in that order, since the earlier constraints are harder requirements.',
        type: 'coding',
        starterCode: `function chooseStorage(need) {
  // sentToServer -> cookie; large -> indexeddb; perTab -> sessionstorage;
  // otherwise localstorage
}`,
        solution: `function chooseStorage(need) {
  if (need.sentToServer) return 'cookie';
  if (need.sizeKb > 1000) return 'indexeddb';
  if (need.perTab) return 'sessionstorage';
  return 'localstorage';
}`,
        testCases: [
          {
            input: [{ sentToServer: true, sizeKb: 1, perTab: false }],
            expected: 'cookie',
            label: 'Server needs it on every request',
          },
          {
            input: [{ sentToServer: false, sizeKb: 50000, perTab: false }],
            expected: 'indexeddb',
            label: 'Too large for localStorage',
          },
          {
            input: [{ sentToServer: false, sizeKb: 2, perTab: true }],
            expected: 'sessionstorage',
            label: 'Multi-step flow scoped to one tab',
          },
          {
            input: [{ sentToServer: false, sizeKb: 2, perTab: false }],
            expected: 'localstorage',
            label: 'A simple persistent preference',
          },
        ],
        hints: [
          'Return on the first match — the order encodes priority.',
          'Only cookies are transmitted automatically.',
          'localStorage tops out around 5-10MB.',
        ],
      },
      {
        id: 'web-7-ex2',
        title: 'Decide Cache Headers by Asset Type',
        description: 'Get caching right per resource. cacheHeader(path) returns the Cache-Control value: a path containing a content hash (matching a dot followed by 6+ hex characters before the extension, e.g. app.a3f2c1.js) gets "public, max-age=31536000, immutable"; a path ending ".html" gets "no-cache"; a path starting "/api/" gets "no-store"; anything else gets "public, max-age=3600".',
        type: 'coding',
        starterCode: `function cacheHeader(path) {
  // hashed asset -> immutable; .html -> no-cache;
  // /api/ -> no-store; else 1 hour
}`,
        solution: `function cacheHeader(path) {
  if (/\\.[0-9a-f]{6,}\\.[a-z]+$/i.test(path)) {
    return 'public, max-age=31536000, immutable';
  }
  if (path.endsWith('.html')) return 'no-cache';
  if (path.startsWith('/api/')) return 'no-store';
  return 'public, max-age=3600';
}`,
        testCases: [
          {
            input: ['/assets/app.a3f2c1.js'],
            expected: 'public, max-age=31536000, immutable',
            label: 'Hashed asset can be cached forever',
          },
          { input: ['/index.html'], expected: 'no-cache', label: 'HTML must revalidate' },
          { input: ['/api/users'], expected: 'no-store', label: 'API responses are not stored' },
          { input: ['/logo.svg'], expected: 'public, max-age=3600', label: 'Unhashed asset gets a short cache' },
          {
            input: ['/assets/app.js'],
            expected: 'public, max-age=3600',
            label: 'No hash means no immutable caching',
          },
        ],
        hints: [
          'The hash pattern is a dot, 6+ hex characters, a dot, then the extension.',
          'Check the hash before the generic extension rules.',
          'Caching HTML aggressively is what makes a bad deploy unreachable.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why should an authentication token not be stored in localStorage?',
        options: [
          'localStorage is too small',
          'Any JavaScript on the origin can read it, so a single XSS vulnerability exfiltrates the token — an HttpOnly cookie is unreadable from JavaScript',
          'localStorage is cleared too often',
          'It cannot store strings long enough',
        ],
        correct: 1,
        explanation: 'localStorage has no protection against script access by design. An injected script can enumerate every key and send the contents anywhere. HttpOnly cookies are attached to requests by the browser but invisible to JavaScript, which is exactly the property a credential needs.',
      },
      {
        question: 'What does `Cache-Control: no-cache` actually mean?',
        options: [
          'Never store this response',
          'Store it, but revalidate with the server before each use — the directive that prevents storage entirely is no-store',
          'Cache for a very short time',
          'Cache only in the browser, not in a CDN',
        ],
        correct: 1,
        explanation: 'This naming trips up almost everyone. no-cache permits caching but requires revalidation (usually via ETag, yielding a cheap 304). no-store forbids writing the response to any cache, which is what you want for pages containing personal data.',
      },
      {
        type: 'fill_blank',
        question: 'A content-hashed asset filename can be served with max-age=31536000 and [BLANK], because a change produces a new URL. An [BLANK] is a content fingerprint the browser sends back so the server can reply 304 when nothing changed.',
        blanks: ['immutable', 'ETag'],
        explanation: 'immutable tells the browser not to revalidate at all, which is safe only when the URL changes with the content. ETags allow conditional requests: if the fingerprint matches, the server returns 304 with no body, saving the transfer while keeping correctness.',
      },
      {
        question: 'Which is the right storage for 50MB of offline data?',
        options: [
          'localStorage',
          'IndexedDB — it is asynchronous, holds hundreds of megabytes, and stores structured objects rather than strings',
          'Cookies',
          'sessionStorage',
        ],
        correct: 1,
        explanation: 'localStorage caps out around 5-10MB and is synchronous, so large data would both exceed the quota and block the main thread. Cookies are limited to about 4KB and are sent on every request. IndexedDB is the only option designed for this.',
      },
    ],
  },

  // ── 4. PERFORMANCE ─────────────────────────────────────────────────────────
  {
    id: 'web-8',
    title: 'Web Performance & Core Web Vitals',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Performance is a feature people feel before they can describe it. Google publishes Core Web Vitals as the standard measures, they affect search ranking, and — more to the point — study after study links slower pages to people leaving. The useful part is that the causes are a short, well-understood list.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The three Core Web Vitals and what causes each',
        content: `LCP — Largest Contentful Paint       good: under 2.5s
  When the biggest element in the viewport finishes rendering. It is a
  proxy for "the page looks ready".
  Usual causes of a bad LCP:
    • a slow server response (TTFB) — everything else waits on it
    • the hero image is huge, unoptimised, or lazy-loaded (never lazy-
      load the LCP element)
    • render-blocking CSS or synchronous JS in the head
    • web fonts delaying text paint
  Fixes: preload the LCP image, serve modern formats, compress, use a
  CDN, inline critical CSS, defer non-critical JS.

INP — Interaction to Next Paint        good: under 200ms
  How long from a user interaction until the UI visibly updates.
  Replaced FID in 2024 because FID only measured the FIRST input and
  only its delay, which flattered most sites.
  Usual causes: long tasks blocking the main thread — heavy JavaScript,
  expensive re-renders, large synchronous work in a handler.
  Fixes: break up long tasks, debounce, move work to a Web Worker,
  virtualize long lists, and yield to the browser between chunks.

CLS — Cumulative Layout Shift          good: under 0.1
  How much content jumps around unexpectedly. The reason you tap the
  wrong button because an ad loaded.
  Usual causes:
    • images and videos without width/height (or aspect-ratio)
    • ads, embeds, and iframes with no reserved space
    • fonts swapping and changing text metrics
    • content injected above existing content
  Fixes: always set dimensions, reserve space for dynamic content, use
  font-display: optional or size-adjust to reduce swap shift.

⚠ MEASURE FIELD DATA, NOT JUST LAB DATA. Lighthouse runs on your fast
  machine and connection. Real users are on older phones and worse
  networks, and the difference is routinely several-fold. Use the Chrome
  UX Report or your own RUM (web-vitals library) for what people
  actually experience — and look at p75, which is what Google scores.`,
      },
      {
        type: 'code',
        language: 'html',
        title: 'The fixes that move the numbers most',
        content: `<!-- IMAGES are usually the largest payload on a page -->
<img src="hero.avif" width="1200" height="600"      <!-- prevents CLS -->
     alt="..." fetchpriority="high">                 <!-- LCP: load first -->

<img src="below.jpg" width="800" height="400"
     alt="..." loading="lazy" decoding="async">      <!-- below the fold -->
<!-- ⚠ Never lazy-load the LCP image — it delays the metric you are
     trying to improve. -->

<!-- Modern formats: AVIF and WebP are typically 30-50% smaller than
     JPEG at equivalent quality. Serve responsive sizes so a phone does
     not download a 2000px image: -->
<img srcset="s.jpg 400w, m.jpg 800w, l.jpg 1600w"
     sizes="(max-width: 600px) 100vw, 50vw" src="m.jpg" alt="...">

<!-- SCRIPT LOADING
     <script>          blocks parsing — avoid in the head
     <script defer>    downloads in parallel, runs after parsing, in order
     <script async>    downloads in parallel, runs whenever ready
     defer is the right default for application code. -->
<script src="app.js" defer></script>

<!-- RESOURCE HINTS — use sparingly, they compete for bandwidth -->
<link rel="preconnect" href="https://api.example.com">   <!-- DNS+TLS early -->
<link rel="preload" href="/fonts/inter.woff2" as="font" crossorigin>

<!-- FONTS cause both invisible text and layout shift -->
<style>
  @font-face {
    font-family: Inter;
    src: url(/fonts/inter.woff2) format('woff2');
    font-display: swap;    /* show fallback text immediately, then swap */
  }
</style>
<!-- swap avoids invisible text but causes a shift; optional avoids the
     shift but may skip the custom font on a slow connection. Pairing a
     fallback with size-adjust minimises the visual jump. -->

<!-- THE BIGGEST WIN IS USUALLY SHIPPING LESS JAVASCRIPT.
     Code-split by route, tree shake, drop dependencies you barely use,
     and check the bundle in CI so it cannot silently grow. -->`,
      },
      {
        type: 'warning',
        title: 'Lighthouse scores are not what users experience',
        content: 'A 100 in Lighthouse on a developer laptop with fibre says little about a mid-range Android phone on a congested mobile network. Lab tools are for diagnosing causes; field data (CrUX or your own RUM at p75) is for knowing whether you have a problem. Optimising purely for the lab score is a common and expensive mistake.',
      },
      {
        type: 'tip',
        title: 'Set a performance budget and enforce it in CI',
        content: 'Agree limits — say 170KB of JavaScript on the critical path and LCP under 2.5s — and fail the build when a change exceeds them. Performance degrades one small addition at a time, and a budget is the only thing that reliably prevents the slow accumulation that nobody notices until it is a rewrite.',
      },
      {
        type: 'keypoints',
        items: [
          'LCP under 2.5s, INP under 200ms, CLS under 0.1 — measured at p75 of real users.',
          'INP replaced FID because FID measured only the first interaction\'s delay.',
          'Never lazy-load the LCP image; use fetchpriority="high" instead.',
          'Always set width and height (or aspect-ratio) on media to prevent layout shift.',
          'defer is the right default for application scripts; avoid blocking scripts in the head.',
          'font-display swap avoids invisible text; optional avoids the shift.',
          'Field data beats lab scores, and a CI performance budget prevents slow regression.',
        ],
      },
    ],
    exercises: [
      {
        id: 'web-8-ex1',
        title: 'Grade Core Web Vitals',
        description: 'Apply the official thresholds. gradeVitals(metrics) takes { lcp, inp, cls } (LCP and INP in milliseconds) and returns { lcp, inp, cls, overall } where each metric is "good", "needs-improvement", or "poor". LCP: good <= 2500, poor > 4000. INP: good <= 200, poor > 500. CLS: good <= 0.1, poor > 0.25. overall is the WORST of the three.',
        type: 'coding',
        starterCode: `function gradeVitals(metrics) {
  // grade each metric, then overall = the worst grade present
}`,
        solution: `function gradeVitals(metrics) {
  const grade = (value, goodMax, poorMin) => {
    if (value <= goodMax) return 'good';
    if (value > poorMin) return 'poor';
    return 'needs-improvement';
  };

  const lcp = grade(metrics.lcp, 2500, 4000);
  const inp = grade(metrics.inp, 200, 500);
  const cls = grade(metrics.cls, 0.1, 0.25);

  const RANK = { good: 0, 'needs-improvement': 1, poor: 2 };
  const overall = [lcp, inp, cls].reduce((worst, g) =>
    RANK[g] > RANK[worst] ? g : worst
  );

  return { lcp, inp, cls, overall };
}`,
        testCases: [
          {
            input: [{ lcp: 2000, inp: 150, cls: 0.05 }],
            expected: { lcp: 'good', inp: 'good', cls: 'good', overall: 'good' },
            label: 'All passing',
          },
          {
            input: [{ lcp: 5000, inp: 150, cls: 0.05 }],
            expected: { lcp: 'poor', inp: 'good', cls: 'good', overall: 'poor' },
            label: 'One poor metric drags the overall down',
          },
          {
            input: [{ lcp: 3000, inp: 300, cls: 0.15 }],
            expected: { lcp: 'needs-improvement', inp: 'needs-improvement', cls: 'needs-improvement', overall: 'needs-improvement' },
            label: 'All in the middle band',
          },
          {
            input: [{ lcp: 2500, inp: 200, cls: 0.1 }],
            expected: { lcp: 'good', inp: 'good', cls: 'good', overall: 'good' },
            label: 'Exactly at the good thresholds',
          },
        ],
        hints: [
          'A shared grading helper keeps the three cases consistent.',
          'The boundaries are inclusive for "good" and exclusive for "poor".',
          'Rank the grades numerically to find the worst.',
        ],
      },
      {
        id: 'web-8-ex2',
        title: 'Audit Images for LCP and CLS',
        description: 'Find the image problems that hurt vitals. auditImages(images) takes { src, width, height, loading, isLCP } and returns problem strings in this order per image: "<src>: missing dimensions" when width or height is missing/zero; "<src>: LCP image is lazy-loaded" when isLCP is true and loading is "lazy"; "<src>: below-fold image not lazy-loaded" when isLCP is false and loading is not "lazy". Return a flat array in input order.',
        type: 'coding',
        starterCode: `function auditImages(images) {
  // missing dimensions -> lazy LCP -> eager below-fold
}`,
        solution: `function auditImages(images) {
  const problems = [];
  for (const img of images) {
    if (!img.width || !img.height) {
      problems.push(\`\${img.src}: missing dimensions\`);
    }
    if (img.isLCP && img.loading === 'lazy') {
      problems.push(\`\${img.src}: LCP image is lazy-loaded\`);
    }
    if (!img.isLCP && img.loading !== 'lazy') {
      problems.push(\`\${img.src}: below-fold image not lazy-loaded\`);
    }
  }
  return problems;
}`,
        testCases: [
          {
            input: [[{ src: 'hero.jpg', width: 1200, height: 600, loading: 'eager', isLCP: true }]],
            expected: [],
            label: 'Correct hero image',
          },
          {
            input: [[{ src: 'hero.jpg', width: 1200, height: 600, loading: 'lazy', isLCP: true }]],
            expected: ['hero.jpg: LCP image is lazy-loaded'],
            label: 'Lazy-loading the LCP element delays the metric',
          },
          {
            input: [[{ src: 'x.jpg', width: 0, height: 0, loading: 'lazy', isLCP: false }]],
            expected: ['x.jpg: missing dimensions'],
            label: 'No dimensions causes layout shift',
          },
          {
            input: [[{ src: 'foot.jpg', width: 400, height: 200, loading: 'eager', isLCP: false }]],
            expected: ['foot.jpg: below-fold image not lazy-loaded'],
            label: 'Below-fold image should defer',
          },
        ],
        hints: [
          'A width or height of 0 counts as missing — !0 is true.',
          'The LCP and below-fold rules are mutually exclusive.',
          'Push in the order given so output is deterministic.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why did INP replace FID as a Core Web Vital?',
        options: [
          'FID was too difficult to measure',
          'FID only measured the delay before the FIRST interaction was processed, which flattered most sites; INP measures the full interaction-to-paint time across all interactions',
          'FID required JavaScript to collect',
          'INP is easier to optimise',
        ],
        correct: 1,
        explanation: 'FID captured only input delay, and only once — a page could score well while every subsequent interaction was sluggish. INP looks at the whole path from interaction to the next visual update, across the session, which reflects what people actually experience.',
      },
      {
        question: 'Your hero image has loading="lazy". What effect does that have on LCP?',
        options: [
          'It improves LCP by deferring the download',
          'It harms LCP — the browser delays fetching the very element the metric measures. Load it eagerly with fetchpriority="high"',
          'No effect; lazy loading only applies below the fold',
          'It improves CLS but not LCP',
        ],
        correct: 1,
        explanation: 'Lazy loading defers the request until the element approaches the viewport, but the LCP element is already in the viewport. Deferring it directly delays the paint being measured. Lazy loading is for below-the-fold content only.',
      },
      {
        type: 'fill_blank',
        question: 'Setting width and height on an image reserves space and prevents [BLANK], the metric that measures unexpected movement. Scripts marked [BLANK] download in parallel and execute after parsing, in document order.',
        blanks: ['CLS', 'defer'],
        explanation: 'Without dimensions the browser cannot reserve space, so everything below jumps when the image loads. defer is the sensible default for application code: it never blocks the parser and preserves execution order, unlike async.',
      },
      {
        question: 'Lighthouse gives your site 98. Field data shows LCP of 4.2s at p75. Which should you act on?',
        options: [
          'The Lighthouse score — it is the standardised measure',
          'The field data — it reflects real devices and networks, and p75 is what Google actually scores; use Lighthouse to diagnose the cause',
          'Average the two',
          'Neither; run the test again',
        ],
        correct: 1,
        explanation: 'Lab tools simulate one environment, usually a fast one. Field data aggregates real users on real hardware and connections. The lab is still valuable — it tells you WHY something is slow — but the field tells you WHETHER you have a problem.',
      },
    ],
  },

  // ── 5. PWA & SERVICE WORKERS ───────────────────────────────────────────────
  {
    id: 'web-9',
    title: 'Service Workers & Progressive Web Apps',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'A service worker is a script that sits between your page and the network, able to intercept every request. That makes genuine offline support possible — and makes it possible to break your site for returning visitors in a way a normal deploy cannot fix, so it is worth understanding properly before shipping one.',
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Lifecycle and caching strategies',
        content: `// Registration from the page
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js');
}

// ⚠ SCOPE: a worker at /sw.js controls the whole origin; one at
//   /app/sw.js controls only /app/. Place it at the root for site-wide
//   control. It also requires HTTPS (localhost excepted).

// ── LIFECYCLE ───────────────────────────────────────────────────
// install -> waiting -> activate -> controlling
// A NEW worker installs but WAITS until every tab using the old one is
// closed. A page refresh is not enough — this surprises people
// constantly during development.

const CACHE = 'v3';                    // bump to invalidate everything

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(c => c.addAll(['/', '/offline.html', '/app.css']))
  );
  // self.skipWaiting();   // activate immediately — see the warning below
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )   // delete old caches or storage grows without bound
  );
});

// ── STRATEGIES — pick per request type ──────────────────────────
self.addEventListener('fetch', event => {
  const { request } = event;

  // Never cache non-GET; a cached POST is meaningless and dangerous.
  if (request.method !== 'GET') return;

  // CACHE FIRST — hashed static assets. Instant, and safe because the
  // filename changes when the content does.
  if (request.url.includes('/assets/')) {
    event.respondWith(
      caches.match(request).then(hit => hit ?? fetch(request))
    );
    return;
  }

  // NETWORK FIRST with cache fallback — HTML and API data. Fresh when
  // online, still works offline.
  event.respondWith(
    fetch(request)
      .then(res => {
        const copy = res.clone();      // a response body can be read ONCE
        caches.open(CACHE).then(c => c.put(request, copy));
        return res;
      })
      .catch(() => caches.match(request).then(hit => hit ?? caches.match('/offline.html')))
  );
});

// STALE-WHILE-REVALIDATE: serve the cached copy immediately, fetch a
// fresh one in the background for next time. Best perceived speed;
// the user sees slightly stale content once.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Making it installable, and what PWAs can and cannot do',
        content: `THE MANIFEST — required for installation
  {
    "name": "CodeQuest",
    "short_name": "CodeQuest",
    "start_url": "/",
    "display": "standalone",        // no browser chrome, feels like an app
    "background_color": "#09090b",
    "theme_color": "#06b6d4",
    "icons": [
      { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
      { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png",
        "purpose": "maskable" }     // fills the platform icon shape properly
    ]
  }
  <link rel="manifest" href="/manifest.json">

INSTALLABILITY needs: HTTPS, a manifest with name/icons/start_url, and
a registered service worker with a fetch handler.

WHAT A PWA GETS YOU
  ✓ works offline, launches from the home screen, no app store review,
    one codebase, instant updates, and a far smaller download
  ✓ push notifications, background sync, share target, file handling
    (support varies by platform)

WHAT IT DOES NOT
  ✗ deep OS integration and some hardware APIs
  ✗ app store presence, if discovery there matters to you
  ✗ iOS has historically been more restrictive than Android — check
    current support for anything you depend on rather than assuming

BACKGROUND SYNC — queue an action while offline and let the browser
retry it when connectivity returns:
  navigator.serviceWorker.ready.then(reg => reg.sync.register('send-queue'));
  // in sw.js:
  self.addEventListener('sync', e => {
    if (e.tag === 'send-queue') e.waitUntil(flushQueue());
  });

DEBUGGING: DevTools > Application > Service Workers.
  "Update on reload" and "Bypass for network" during development, and
  "Unregister" when the cache has you stuck. Without these you will
  waste time on a stale worker serving old code.`,
      },
      {
        type: 'warning',
        title: 'A bad service worker can persist after you fix it',
        content: 'A worker that caches index.html indefinitely keeps serving the broken version to returning visitors even after you deploy a fix — because the request never reaches your server. Always ship a working update path: version your cache, clean up old caches on activate, and keep a tested unregister route. This is the one deploy mistake that users cannot fix by refreshing.',
      },
      {
        type: 'tip',
        title: 'Use a library rather than hand-rolling',
        content: 'Workbox handles precaching, versioned cache cleanup, routing, and update flows correctly, including edge cases that are easy to get wrong by hand. Write a service worker from scratch once to understand the lifecycle, then use the library for anything you actually ship.',
      },
      {
        type: 'keypoints',
        items: [
          'A service worker intercepts requests; scope is determined by its location, and HTTPS is required.',
          'A new worker waits until all tabs using the old one are closed — a refresh does not activate it.',
          'Delete old caches on activate or storage grows without bound.',
          'Cache-first for hashed assets; network-first for HTML and API data; stale-while-revalidate for speed.',
          'Never cache non-GET requests.',
          'Installation needs HTTPS, a manifest with icons and start_url, and a fetch handler.',
          'Always ship a working update path — a bad worker survives the fix that would repair it.',
        ],
      },
    ],
    exercises: [
      {
        id: 'web-9-ex1',
        title: 'Route Requests to a Caching Strategy',
        description: 'Choose a strategy per request. chooseStrategy(request) takes { method, url } and returns: "network-only" for any method other than GET; "cache-first" when the url contains "/assets/"; "network-first" when the url contains "/api/"; "stale-while-revalidate" when the url ends with ".html" or equals "/"; otherwise "network-first". Check in that order.',
        type: 'coding',
        starterCode: `function chooseStrategy(request) {
  // non-GET -> assets -> api -> html -> default
}`,
        solution: `function chooseStrategy(request) {
  if (request.method !== 'GET') return 'network-only';
  if (request.url.includes('/assets/')) return 'cache-first';
  if (request.url.includes('/api/')) return 'network-first';
  if (request.url.endsWith('.html') || request.url === '/') {
    return 'stale-while-revalidate';
  }
  return 'network-first';
}`,
        testCases: [
          {
            input: [{ method: 'POST', url: '/api/orders' }],
            expected: 'network-only',
            label: 'Never cache a mutation',
          },
          {
            input: [{ method: 'GET', url: '/assets/app.a3f2.js' }],
            expected: 'cache-first',
            label: 'Hashed asset is safe to serve from cache',
          },
          {
            input: [{ method: 'GET', url: '/api/users' }],
            expected: 'network-first',
            label: 'API data should be fresh when possible',
          },
          {
            input: [{ method: 'GET', url: '/' }],
            expected: 'stale-while-revalidate',
            label: 'Root document',
          },
          {
            input: [{ method: 'GET', url: '/logo.svg' }],
            expected: 'network-first',
            label: 'Unmatched GET falls through to the default',
          },
        ],
        hints: [
          'The method check comes first and short-circuits everything.',
          'Assets are checked before api so a hashed file under /assets wins.',
          'Return on the first match.',
        ],
      },
      {
        id: 'web-9-ex2',
        title: 'Clean Up Stale Caches',
        description: 'Old caches must be deleted or storage grows forever. cachesToDelete(existing, currentVersion) takes cache names like "app-v1" and the current version name, returning the names to delete: every cache sharing the same prefix (everything before the final "-v") as currentVersion but not equal to it. Caches with a different prefix belong to another app and must be left alone.',
        type: 'coding',
        starterCode: `function cachesToDelete(existing, currentVersion) {
  // same prefix, different name -> delete; other prefixes -> keep
}`,
        solution: `function cachesToDelete(existing, currentVersion) {
  const prefixOf = (name) => {
    const i = name.lastIndexOf('-v');
    return i === -1 ? name : name.slice(0, i);
  };
  const currentPrefix = prefixOf(currentVersion);

  return existing.filter(
    name => name !== currentVersion && prefixOf(name) === currentPrefix
  );
}`,
        testCases: [
          {
            input: [['app-v1', 'app-v2', 'app-v3'], 'app-v3'],
            expected: ['app-v1', 'app-v2'],
            label: 'Older versions removed',
          },
          {
            input: [['app-v1', 'images-v1'], 'app-v1'],
            expected: [],
            label: 'Different prefix left alone',
          },
          {
            input: [['app-v1', 'app-v2', 'images-v1'], 'app-v2'],
            expected: ['app-v1'],
            label: 'Only the matching prefix is cleaned',
          },
          { input: [[], 'app-v1'], expected: [], label: 'Nothing cached yet' },
        ],
        hints: [
          'lastIndexOf("-v") splits the name from its version.',
          'Never delete the current cache.',
          'Another app on the same origin may have its own caches.',
        ],
      },
    ],
    quiz: [
      {
        question: 'You deploy a new service worker but users keep getting the old one. Why?',
        options: [
          'The deploy failed',
          'A new worker installs but stays in "waiting" until every tab controlled by the old one is closed — refreshing is not enough',
          'Service workers cache themselves permanently',
          'HTTPS is required for updates',
        ],
        correct: 1,
        explanation: 'The lifecycle deliberately avoids swapping the controller out from under a running page. Closing all tabs (or calling skipWaiting, with the risk that a page then talks to a different version than it loaded with) is what activates the new worker.',
      },
      {
        question: 'Which strategy suits content-hashed static assets?',
        options: [
          'Network-first',
          'Cache-first — the filename changes when the content does, so a cached copy can never be stale',
          'Network-only',
          'Stale-while-revalidate',
        ],
        correct: 1,
        explanation: 'A hashed filename is effectively immutable: different content produces a different URL. Serving it from cache without a network check is both safe and instant. HTML is the opposite — it must be fresh because it references those filenames.',
      },
      {
        type: 'fill_blank',
        question: 'A service worker registered at /sw.js controls the entire origin, which is called its [BLANK]. Old caches must be deleted in the [BLANK] event or storage grows without bound.',
        blanks: ['scope', 'activate'],
        explanation: 'Scope is derived from the worker\'s location, so a worker in a subdirectory can only control that subdirectory. The activate event fires when the new worker takes control, which is the safe moment to remove caches the previous version created.',
      },
      {
        question: 'Why is a buggy service worker more dangerous than an ordinary deploy bug?',
        options: [
          'It cannot be debugged',
          'It can serve cached content without contacting your server, so returning visitors keep getting the broken version even after you deploy a fix',
          'It breaks HTTPS',
          'It cannot be unregistered',
        ],
        correct: 1,
        explanation: 'The worker intercepts requests before they leave the browser, so a fix on your server may never be reached. This is the one failure mode users cannot resolve by refreshing, which is why versioned caches, activate-time cleanup, and a tested update path matter before you ship one.',
      },
    ],
  },

  // ── 6. BROWSER SECURITY MODEL ──────────────────────────────────────────────
  {
    id: 'web-10',
    title: 'The Browser Security Model — Origins, CORS & CSP',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Browsers run untrusted code from strangers on the same machine that holds your bank session. The same-origin policy is the boundary that makes that survivable, and CORS is the controlled way to relax it. Understanding both turns "why am I getting a CORS error?" from a daily frustration into a two-second diagnosis.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Same-origin policy and CORS',
        content: `AN ORIGIN IS scheme + host + port. All three must match.

  https://app.example.com          the origin
  https://app.example.com/other    SAME    (path is irrelevant)
  http://app.example.com           DIFFERENT (scheme)
  https://api.example.com          DIFFERENT (host — subdomains count)
  https://app.example.com:8443     DIFFERENT (port)

THE SAME-ORIGIN POLICY stops a page on evil.com reading responses from
bank.com, even though your cookies are attached. Without it, any site
you visit could read your email.

⚠ IT BLOCKS READING, NOT SENDING. The request often still reaches the
  server and has its effect — the browser just refuses to hand the
  response back. That is exactly why CSRF exists as a separate problem
  and needs its own defence.

CORS is the SERVER granting permission for another origin to read a
response. It is enforced by the browser and configured on the server.

  SIMPLE REQUEST — sent directly, then the response is checked
    GET/HEAD/POST, with only "safe" headers and a content type of
    text/plain, multipart/form-data, or
    application/x-www-form-urlencoded.

  PREFLIGHTED REQUEST — anything else triggers an OPTIONS first
    Sending application/json, or a custom header like Authorization,
    means the browser asks permission BEFORE sending the real request:

      OPTIONS /api/data
      Origin: https://app.example.com
      Access-Control-Request-Method: POST
      Access-Control-Request-Headers: content-type, authorization

    The server must answer:
      Access-Control-Allow-Origin: https://app.example.com
      Access-Control-Allow-Methods: POST
      Access-Control-Allow-Headers: content-type, authorization
      Access-Control-Max-Age: 86400        (cache the preflight)

  WITH CREDENTIALS (cookies, or Authorization sent automatically):
      fetch(url, { credentials: 'include' })
    The server must send Access-Control-Allow-Credentials: true AND a
    SPECIFIC origin. A wildcard is rejected with credentials — this is
    deliberate, and it is the single most common CORS confusion.

⚠ REFLECTING THE ORIGIN HEADER BACK plus allow-credentials is
  effectively no protection at all: every origin is allowed. Use an
  explicit allowlist.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'CSP and the other headers worth setting',
        content: `CONTENT SECURITY POLICY limits what the page may load and execute.
It is defence in depth: if an XSS bug exists, CSP can stop the injected
script from running or from exfiltrating anything.

  Content-Security-Policy:
    default-src 'self';
    script-src 'self' 'nonce-r4nd0m';
    style-src 'self';
    img-src 'self' data: https:;
    connect-src 'self' https://api.example.com;
    frame-ancestors 'none';
    base-uri 'self';
    object-src 'none'

  ⚠ 'unsafe-inline' in script-src removes most of the protection —
    inline script is exactly what injection produces. Use a per-request
    NONCE or a hash instead:
      <script nonce="r4nd0m">...</script>

  ROLL IT OUT SAFELY: start with Content-Security-Policy-Report-Only
  plus a report-uri, watch what would have broken, then enforce.
  Deploying a strict CSP straight to production reliably breaks
  analytics, embeds, and third-party widgets.

OTHER HEADERS, briefly
  Strict-Transport-Security: max-age=31536000; includeSubDomains
      HTTPS only, from now on. ⚠ Hard to undo — browsers honour it for
      the full max-age. Start with a short one.
  X-Content-Type-Options: nosniff
      stop the browser guessing a content type, which can turn an
      uploaded file into executable script
  Referrer-Policy: strict-origin-when-cross-origin
      stop leaking full URLs (which may contain tokens) to other sites
  Permissions-Policy: camera=(), microphone=(), geolocation=()
      disable powerful features you do not use
  frame-ancestors 'none'  (in CSP)
      the modern replacement for X-Frame-Options; prevents clickjacking

COOKIE FLAGS, since they are the other half of browser security
  HttpOnly   unreadable from JavaScript — protects the session from XSS
  Secure     HTTPS only
  SameSite   Lax is a sensible default; Strict for the most sensitive;
             None requires Secure and re-enables cross-site sending`,
      },
      {
        type: 'warning',
        title: 'CORS is not a security control for your API',
        content: 'CORS only restricts what a BROWSER will let one origin read from another. curl, a script, or any non-browser client ignores it entirely. A permissive CORS policy does not expose an otherwise-secure API, and a restrictive one does not protect an insecure one — your API still needs authentication and authorization on every request.',
      },
      {
        type: 'tip',
        title: 'Reading a CORS error quickly',
        content: 'The message names the missing header. "No Access-Control-Allow-Origin" means the server sent none. "Wildcard not allowed when credentials mode is include" means you need a specific origin. "Method not allowed by Access-Control-Allow-Methods" means the preflight response was incomplete. It is nearly always server configuration, not your fetch call — and the fix belongs on the server.',
      },
      {
        type: 'keypoints',
        items: [
          'An origin is scheme + host + port; all three must match.',
          'The same-origin policy blocks READING a cross-origin response, not sending the request.',
          'CORS is the server granting read permission, enforced by the browser.',
          'Custom headers or a JSON content type trigger a preflight OPTIONS request.',
          'With credentials, the allowed origin must be specific — a wildcard is rejected.',
          'CSP is defence in depth against XSS; avoid unsafe-inline and roll out in report-only mode first.',
          'CORS protects browsers, not APIs — authentication and authorization are still required.',
        ],
      },
    ],
    exercises: [
      {
        id: 'web-10-ex1',
        title: 'Determine Whether Two URLs Share an Origin',
        description: 'Implement the same-origin check. sameOrigin(a, b) returns true only if scheme, host, and port all match. Treat a missing port as the default for the scheme: 80 for http and 443 for https. Input is given as objects { scheme, host, port } where port may be undefined.',
        type: 'coding',
        starterCode: `function sameOrigin(a, b) {
  // scheme, host, and effective port must all match
}`,
        solution: `function sameOrigin(a, b) {
  const effectivePort = (u) => {
    if (u.port !== undefined && u.port !== null) return u.port;
    if (u.scheme === 'https') return 443;
    if (u.scheme === 'http') return 80;
    return null;
  };
  return (
    a.scheme === b.scheme &&
    a.host === b.host &&
    effectivePort(a) === effectivePort(b)
  );
}`,
        testCases: [
          {
            input: [{ scheme: 'https', host: 'app.example.com' }, { scheme: 'https', host: 'app.example.com' }],
            expected: true,
            label: 'Identical origins',
          },
          {
            input: [{ scheme: 'https', host: 'app.example.com' }, { scheme: 'http', host: 'app.example.com' }],
            expected: false,
            label: 'Scheme differs',
          },
          {
            input: [{ scheme: 'https', host: 'app.example.com' }, { scheme: 'https', host: 'api.example.com' }],
            expected: false,
            label: 'Subdomains are different origins',
          },
          {
            input: [{ scheme: 'https', host: 'a.com', port: 443 }, { scheme: 'https', host: 'a.com' }],
            expected: true,
            label: 'Explicit default port matches an omitted one',
          },
          {
            input: [{ scheme: 'https', host: 'a.com', port: 8443 }, { scheme: 'https', host: 'a.com' }],
            expected: false,
            label: 'Non-default port differs',
          },
        ],
        hints: [
          'Normalise the port before comparing.',
          'https defaults to 443, http to 80.',
          'A subdomain is a different host, and therefore a different origin.',
        ],
      },
      {
        id: 'web-10-ex2',
        title: 'Decide Whether a Request Needs a Preflight',
        description: 'Implement the CORS simple-request rules. needsPreflight(request) takes { method, headers, contentType } and returns true when a preflight OPTIONS is required: the method is not GET, HEAD, or POST; OR headers contains any name other than "accept", "accept-language", or "content-language" (compare lowercase); OR contentType is not one of "text/plain", "multipart/form-data", or "application/x-www-form-urlencoded".',
        type: 'coding',
        starterCode: `function needsPreflight(request) {
  // non-simple method, non-safe header, or non-simple content type
}`,
        solution: `function needsPreflight(request) {
  const SIMPLE_METHODS = ['GET', 'HEAD', 'POST'];
  const SAFE_HEADERS = ['accept', 'accept-language', 'content-language'];
  const SIMPLE_TYPES = ['text/plain', 'multipart/form-data', 'application/x-www-form-urlencoded'];

  if (!SIMPLE_METHODS.includes(request.method)) return true;
  if ((request.headers ?? []).some(h => !SAFE_HEADERS.includes(h.toLowerCase()))) return true;
  if (!SIMPLE_TYPES.includes(request.contentType)) return true;
  return false;
}`,
        testCases: [
          {
            input: [{ method: 'GET', headers: [], contentType: 'text/plain' }],
            expected: false,
            label: 'A simple request goes straight out',
          },
          {
            input: [{ method: 'POST', headers: [], contentType: 'application/json' }],
            expected: true,
            label: 'JSON content type triggers a preflight',
          },
          {
            input: [{ method: 'DELETE', headers: [], contentType: 'text/plain' }],
            expected: true,
            label: 'DELETE is not a simple method',
          },
          {
            input: [{ method: 'GET', headers: ['Authorization'], contentType: 'text/plain' }],
            expected: true,
            label: 'A custom header triggers a preflight',
          },
          {
            input: [{ method: 'POST', headers: ['Accept'], contentType: 'multipart/form-data' }],
            expected: false,
            label: 'Accept is a safe header',
          },
        ],
        hints: [
          'Any one of the three conditions is enough.',
          'Compare header names case-insensitively.',
          'application/json being non-simple is why almost every API call preflights.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Does the same-origin policy prevent a cross-origin request from reaching your server?',
        options: [
          'Yes, the browser blocks it entirely',
          'No — the request is usually sent and takes effect; the browser only blocks the page from READING the response. That is why CSRF needs separate defences',
          'Only for POST requests',
          'Only when cookies are attached',
        ],
        correct: 1,
        explanation: 'This distinction matters a great deal. A cross-origin form submission or image request still hits your endpoint with the user\'s cookies attached, and the side effect happens. The policy prevents the attacking page from reading what came back, not from causing the action — hence SameSite cookies and CSRF tokens.',
      },
      {
        question: 'Your fetch with credentials: "include" fails despite the server sending Access-Control-Allow-Origin: *. Why?',
        options: [
          'The wildcard is deprecated',
          'A wildcard origin is rejected when credentials are included — the server must echo a specific allowed origin and also send Access-Control-Allow-Credentials: true',
          'Credentials require HTTP/2',
          'You must use XMLHttpRequest instead',
        ],
        correct: 1,
        explanation: 'Allowing any origin to make credentialed requests would let every site read authenticated responses, so the specification forbids the combination. The server must name the origin explicitly — ideally from an allowlist, not by reflecting whatever Origin header arrives.',
      },
      {
        type: 'fill_blank',
        question: 'Sending a JSON content type or a custom header triggers a [BLANK] OPTIONS request before the real one. Adding [BLANK] to script-src largely defeats the purpose of a CSP, since injected script is inline by nature.',
        blanks: ['preflight', "'unsafe-inline'"],
        explanation: 'Only a narrow set of methods, headers, and content types qualify as "simple"; anything else asks the server for permission first. unsafe-inline permits exactly the kind of script an XSS injects, so a nonce or hash is required for CSP to provide meaningful protection.',
      },
      {
        question: 'Is a permissive CORS policy a vulnerability in your API?',
        options: [
          'Yes, it exposes the API to anyone',
          'Not by itself — CORS governs what browsers let one origin read. Any non-browser client ignores it, so the API still needs its own authentication and authorization',
          'Only if the API uses cookies',
          'Yes, it disables authentication',
        ],
        correct: 1,
        explanation: 'CORS is a browser-enforced mechanism protecting users from cross-origin reads, not a server-side access control. curl and every backend client ignore it entirely. A permissive policy may expose data to malicious web pages, but it never replaces authenticating and authorizing the request.',
      },
    ],
  },
];
