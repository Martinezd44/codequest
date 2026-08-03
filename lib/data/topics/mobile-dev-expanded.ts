import type { Lesson } from '../../types';

/**
 * Additional Mobile Development lessons, spread into mobileDevelopmentTopic.
 * Existing lessons cover Flutter/Dart, React Native, Android/Kotlin, and
 * iOS/SwiftUI — one per platform. These cover the concerns that apply
 * whichever framework you pick, which is where most real mobile difficulty
 * actually lives.
 */
export const mobileDevExtraLessons: Lesson[] = [
  // ── 1. LIFECYCLE & STATE ───────────────────────────────────────────────────
  {
    id: 'mobile-5',
    title: 'App Lifecycle & State Restoration',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'A mobile app is not in control of its own life. The operating system suspends it, may kill it without warning to reclaim memory, and expects it to reappear exactly as the user left it. Almost every "it lost my data" complaint traces back to a misunderstanding in this lesson.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The states, and what actually happens',
        content: `THE COMMON MODEL (names differ per platform, behaviour does not)

  NOT RUNNING   never launched, or terminated
  ACTIVE        on screen and receiving input
  INACTIVE      visible but not receiving input — an incoming call,
                the app switcher, a system alert overlay
  BACKGROUND    off screen, briefly still executing
  SUSPENDED     in memory but frozen; no code runs at all
  TERMINATED    removed from memory, WITHOUT NOTICE

  Android:  onCreate / onStart / onResume / onPause / onStop / onDestroy
  iOS:      willResignActive / didEnterBackground / willEnterForeground
  Flutter:  AppLifecycleState.resumed / inactive / paused / detached
  RN:       AppState 'active' | 'background' | 'inactive'

⚠ THE RULE THAT MATTERS MOST
  You get a callback when you are BACKGROUNDED. You usually get NOTHING
  when you are killed. The system reclaims memory from suspended apps
  silently, so the last moment you are guaranteed to run code is when
  you go to the background.

  Therefore: SAVE STATE WHEN BACKGROUNDING, not when closing.
  There is no reliable "on close".

WHAT TO SAVE
  ✓ unsent form input and drafts
  ✓ scroll position and the current screen in the navigation stack
  ✓ anything the user typed but has not submitted
  ✗ not derived data you can recompute
  ✗ not secrets in plain storage — use the platform keystore/keychain

CONFIGURATION CHANGES (a genuine Android trap)
  Rotating the device, changing the language, or resizing in split
  screen DESTROYS AND RECREATES the activity by default. An app that
  loses its state on rotation has usually just not handled this — the
  fix is a ViewModel or saved instance state, not blocking rotation.

BACKGROUND EXECUTION IS TIGHTLY LIMITED
  You get seconds, not minutes, after backgrounding. Long work must be
  handed to the platform's scheduler (WorkManager on Android,
  BGTaskScheduler on iOS), which decides when to run it — usually when
  charging and on wi-fi. Assume it may be delayed for hours, and design
  the feature so that is acceptable.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Getting restoration right',
        content: `THE TEST YOU SHOULD RUN CONSTANTLY
  1. Open the app and navigate somewhere with unsaved input.
  2. Background it.
  3. FORCE the system to kill it:
       Android: adb shell am kill <package>
                or enable "Don't keep activities" in developer options
       iOS:     stop the process from Xcode while backgrounded
  4. Reopen it. Are you where you were, with your input intact?

  ⚠ Swiping the app away in the switcher is NOT the same as a system
    kill — the OS treats a user-initiated dismissal differently. Test
    the real path, or you will ship a bug the simulator never shows.

  "Don't keep activities" in Android developer options recreates the
  activity every time you leave it, which surfaces this whole class of
  bug in minutes. Turn it on for a day.

A WORKABLE PATTERN
  • persist draft state on the background callback, keyed by screen
  • restore it on the next launch and offer it rather than forcing it:
    "You have an unsaved draft — restore it?"
  • save NAVIGATION state so a deep screen reopens, not the home screen
  • keep it small: this storage is for restoring a session, not a cache

DEEP LINKS AND COLD START
  Opening from a notification or a URL can start the app from NOTHING.
  Your handler must work when no screen, no session, and no cached data
  exists yet — and if the link needs authentication, remember where the
  user was going, sign them in, then continue there rather than
  dropping them on the home screen.

PERMISSIONS CAN CHANGE WHILE YOU ARE SUSPENDED
  A user can revoke camera or location access from system settings
  while your app is in the background. On resume, re-check anything you
  depend on rather than trusting a value you cached at launch.`,
      },
      {
        type: 'warning',
        title: 'There is no reliable "app is closing" callback',
        content: 'The OS terminates suspended apps to reclaim memory and gives no notification when it does. Any state you only persist on a close event will be lost, and it will look intermittent because it depends on memory pressure. Save when you background, which is the last point you are guaranteed to execute.',
      },
      {
        type: 'tip',
        title: 'Turn on "Don\'t keep activities" for a day',
        content: 'This Android developer option destroys every activity the moment you leave it, which reproduces the low-memory kill path constantly instead of occasionally. A day of using your own app that way surfaces state-restoration bugs that would otherwise reach users and be almost impossible to reproduce from a report.',
      },
      {
        type: 'keypoints',
        items: [
          'The OS controls your lifecycle and can terminate a suspended app without notice.',
          'Save state when backgrounding — there is no reliable close callback.',
          'Android recreates activities on rotation and configuration change by default.',
          'Background execution is seconds; hand long work to WorkManager or BGTaskScheduler and expect delay.',
          'Swiping an app away is not the same as a system kill — test the real path.',
          'Deep links and notifications can cold-start the app with no session at all.',
          'Permissions can be revoked while you are suspended; re-check on resume.',
        ],
      },
    ],
    exercises: [
      {
        id: 'mobile-5-ex1',
        title: 'Decide When to Persist State',
        description: 'Implement the save rule. shouldPersist(transition) takes { from, to, hasUnsavedInput } and returns true when state must be written to storage: any transition where `to` is "background", or where `to` is "inactive" AND hasUnsavedInput is true (a call could become a termination). Every other transition returns false.',
        type: 'coding',
        starterCode: `function shouldPersist(transition) {
  // always on background; on inactive only when there is unsaved input
}`,
        solution: `function shouldPersist(transition) {
  if (transition.to === 'background') return true;
  if (transition.to === 'inactive' && transition.hasUnsavedInput) return true;
  return false;
}`,
        testCases: [
          {
            input: [{ from: 'active', to: 'background', hasUnsavedInput: false }],
            expected: true,
            label: 'Backgrounding is the last guaranteed moment',
          },
          {
            input: [{ from: 'active', to: 'inactive', hasUnsavedInput: true }],
            expected: true,
            label: 'An incoming call with a half-typed form',
          },
          {
            input: [{ from: 'active', to: 'inactive', hasUnsavedInput: false }],
            expected: false,
            label: 'Nothing at risk',
          },
          {
            input: [{ from: 'background', to: 'active', hasUnsavedInput: true }],
            expected: false,
            label: 'Returning to the foreground is a restore, not a save',
          },
        ],
        hints: [
          'Backgrounding always saves, regardless of input state.',
          'Inactive is a warning sign only when something would be lost.',
          'Resuming is when you READ the saved state, not write it.',
        ],
      },
      {
        id: 'mobile-5-ex2',
        title: 'Restore a Navigation Stack Safely',
        description: 'Restore where the user was, without breaking. restoreStack(savedStack, validRoutes, isAuthenticated) returns the stack to restore: drop any route not present in validRoutes (the app may have changed since), and drop any route whose name starts with "auth:" when isAuthenticated is false. If nothing survives, return ["home"].',
        type: 'coding',
        starterCode: `function restoreStack(savedStack, validRoutes, isAuthenticated) {
  // filter unknown routes and gated routes; fall back to ["home"]
}`,
        solution: `function restoreStack(savedStack, validRoutes, isAuthenticated) {
  const valid = new Set(validRoutes);
  const restored = savedStack.filter(route => {
    if (!valid.has(route)) return false;
    if (!isAuthenticated && route.startsWith('auth:')) return false;
    return true;
  });
  return restored.length > 0 ? restored : ['home'];
}`,
        testCases: [
          {
            input: [['home', 'settings'], ['home', 'settings', 'profile'], true],
            expected: ['home', 'settings'],
            label: 'Both routes still exist',
          },
          {
            input: [['home', 'removed-screen'], ['home'], true],
            expected: ['home'],
            label: 'A screen deleted in an app update is dropped',
          },
          {
            input: [['home', 'auth:billing'], ['home', 'auth:billing'], false],
            expected: ['home'],
            label: 'Signed out — gated route removed',
          },
          {
            input: [['gone'], ['home'], true],
            expected: ['home'],
            label: 'Nothing survives, so fall back',
          },
        ],
        hints: [
          'An app update can remove routes that a saved stack still references.',
          'Check validity before the auth rule.',
          'Never restore to an empty stack — the app would have nothing to show.',
        ],
      },
    ],
    quiz: [
      {
        question: 'When should a mobile app persist unsaved user input?',
        options: [
          'When the app is about to close',
          'When it moves to the background — the OS can terminate a suspended app with no notification, so backgrounding is the last guaranteed chance to run code',
          'Every few seconds while typing',
          'Only when the user taps save',
        ],
        correct: 1,
        explanation: 'There is no dependable close callback: the system reclaims memory from suspended apps silently. Persisting on the background transition is the only reliable point, which is why every platform exposes that specific callback.',
      },
      {
        question: 'An Android app loses its state when the device is rotated. What is the cause?',
        options: [
          'A memory leak',
          'Rotation is a configuration change that destroys and recreates the activity by default — state must be held in a ViewModel or saved instance state',
          'The layout file is malformed',
          'Rotation should be disabled',
        ],
        correct: 1,
        explanation: 'Configuration changes tear down and rebuild the activity so it can pick up new resources. Anything held only in activity fields is lost. Locking orientation hides the symptom but the same recreation happens on language change and split-screen resize.',
      },
        {
        type: 'fill_blank',
        question: 'Enabling "Don\'t keep [BLANK]" in Android developer options reproduces the low-memory kill path on every screen change. Long-running work must be handed to a platform [BLANK] such as WorkManager, which may delay it for hours.',
        blanks: ['activities', 'scheduler'],
        explanation: 'That option turns an intermittent, hard-to-reproduce class of bug into something that happens every time you leave a screen. Background execution windows are seconds long, so deferred work is scheduled by the OS according to battery and network conditions rather than your timing.',
      },
      {
        question: 'Why is swiping an app away in the switcher not a valid test of state restoration?',
        options: [
          'It is identical to a system kill',
          'The OS treats a user-initiated dismissal differently from reclaiming memory, so it does not exercise the code path that actually loses data in production',
          'It only works on iOS',
          'It clears app storage as well',
        ],
        correct: 1,
        explanation: 'A deliberate dismissal is often interpreted as the user wanting a fresh start, and some restoration behaviour is deliberately skipped. The real failure mode is the system quietly terminating a suspended app, which you must force explicitly to test.',
      },
    ],
  },

  // ── 2. OFFLINE & SYNC ──────────────────────────────────────────────────────
  {
    id: 'mobile-6',
    title: 'Offline-First & Data Synchronisation',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Mobile networks drop in lifts, tunnels, and rural areas, and an app that shows a spinner whenever connectivity wavers feels broken. Offline-first inverts the usual assumption: the local database is the source of truth for the UI, and the network is a background synchroniser.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The architecture',
        content: `❌ NETWORK-FIRST (what most apps do first)
   UI -> API -> render
   Every screen depends on connectivity. Poor signal means spinners,
   timeouts, and an app that feels unreliable.

✅ OFFLINE-FIRST
   UI  <->  LOCAL DATABASE  <->  sync engine  <->  API

   The UI only ever reads and writes locally, so it is instant and
   always works. A separate process reconciles with the server when a
   connection exists.

   Local store options: SQLite (via Room, Core Data, Drift, or
   WatermelonDB), Realm, or a key-value store for small data.

THE OUTBOX PATTERN — the core of it
  Every local mutation also appends an intent to a queue:
    { id, type: 'CREATE_NOTE', payload, createdAt, attempts, status }
  The sync engine drains that queue when online, marking each entry
  sent or failed. If the app is killed mid-sync, the queue survives and
  resumes — which is the whole point.

  ⚠ EVERY QUEUED OPERATION NEEDS A CLIENT-GENERATED ID, and the server
    must treat it as an idempotency key. Retrying a create without one
    produces duplicates, and on a flaky connection retries are constant.

DETECTING CONNECTIVITY, honestly
  The OS tells you whether an interface is up. It does NOT tell you
  whether the internet works — captive portals in hotels and airports
  report a perfectly good wi-fi connection and then intercept every
  request.
  Treat connectivity signals as a hint. The real test is whether a
  request succeeded, so keep the retry logic and do not gate features
  purely on a reported flag.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Conflicts, and what to show the user',
        content: `CONFLICTS ARE UNAVOIDABLE once edits can happen offline on more than
one device. Choose a strategy DELIBERATELY:

  LAST WRITE WINS      simplest; silently discards someone's work.
                       Acceptable for a single-user preference, rarely
                       for shared content.
  SERVER WINS          predictable, but the user's offline edit vanishes
                       — which feels like a bug even when documented.
  FIELD-LEVEL MERGE    two people editing different fields of the same
                       record both succeed. Covers most real cases.
  PROMPT THE USER      correct when the data matters and merging is
                       genuinely ambiguous. Show both versions.
  CRDTs                automatic convergent merging without a server
                       arbiter. Powerful for collaborative text, and
                       significant complexity to adopt.

  ⚠ Whichever you choose, be able to explain what happens when two
    devices edit the same record offline. "We had not thought about it"
    is where data loss comes from.

VERSIONING detects the conflict in the first place: store a version or
updatedAt with each record, send it with the update, and let the server
reject a stale write rather than blindly overwriting.

WHAT THE USER SHOULD SEE
  ✓ content immediately, from the local store
  ✓ a quiet, honest indicator of sync state — pending, synced, failed
  ✓ optimistic results for their own actions, with a clear rollback if
    the server ultimately rejects it
  ✗ not a blocking spinner over cached content that is already there
  ✗ not a silent failure — an edit that never reached the server and
    was never mentioned is the worst outcome of all

DELTA SYNC keeps it affordable: request only what changed since a
stored cursor or timestamp rather than refetching everything. On a
metered connection that difference is the user's money.

BATTERY AND DATA ARE PART OF THE DESIGN
  Batch requests rather than firing one per change, back off when
  failing, respect the user's data-saver setting, and prefer syncing
  large payloads on wi-fi. A background sync that wakes the radio every
  minute will show up in the OS battery report with your app's name
  next to it.`,
      },
      {
        type: 'warning',
        title: 'Connectivity APIs do not mean the internet works',
        content: 'A device connected to a captive portal reports a healthy wi-fi connection while every request is intercepted and redirected. Treat the platform signal as a hint for UI copy, never as a precondition for attempting a request — the authoritative answer is whether a real call succeeded.',
      },
      {
        type: 'tip',
        title: 'Develop with the network off',
        content: 'Spend a day using your own app in airplane mode, then with a throttled and lossy connection. Every simulator and browser devtool can simulate this. It surfaces the missing empty states, the infinite spinners, and the silently lost writes far faster than any amount of reasoning about them.',
      },
      {
        type: 'keypoints',
        items: [
          'Offline-first makes the local database the source of truth and the network a background synchroniser.',
          'The outbox pattern queues mutations so they survive an app kill and resume later.',
          'Every queued operation needs a client-generated idempotency key or retries create duplicates.',
          'Connectivity APIs report the interface, not the internet — captive portals defeat them.',
          'Pick a conflict strategy deliberately; version records so stale writes can be rejected.',
          'Show cached content immediately with an honest sync indicator, and never fail silently.',
          'Delta sync, batching, and backoff protect the user\'s battery and data allowance.',
        ],
      },
    ],
    exercises: [
      {
        id: 'mobile-6-ex1',
        title: 'Drain a Sync Outbox',
        description: 'Implement the queue processor. drainOutbox(queue, isOnline, maxAttempts) returns { sent, failed, remaining } — ids successfully sent, ids that hit maxAttempts, and ids still pending. Each entry is { id, attempts, willSucceed }. If isOnline is false nothing is attempted and everything remains. Otherwise each entry is tried: willSucceed true means sent; otherwise attempts increases by one and the entry fails permanently once attempts reaches maxAttempts, else it remains.',
        type: 'coding',
        starterCode: `function drainOutbox(queue, isOnline, maxAttempts) {
  // offline -> everything remains
  // online  -> send, or increment attempts and fail at the limit
}`,
        solution: `function drainOutbox(queue, isOnline, maxAttempts) {
  if (!isOnline) {
    return { sent: [], failed: [], remaining: queue.map(e => e.id) };
  }

  const sent = [];
  const failed = [];
  const remaining = [];

  for (const entry of queue) {
    if (entry.willSucceed) {
      sent.push(entry.id);
      continue;
    }
    const attempts = entry.attempts + 1;
    if (attempts >= maxAttempts) failed.push(entry.id);
    else remaining.push(entry.id);
  }
  return { sent, failed, remaining };
}`,
        testCases: [
          {
            input: [[{ id: 'a', attempts: 0, willSucceed: true }], true, 3],
            expected: { sent: ['a'], failed: [], remaining: [] },
            label: 'Successful send',
          },
          {
            input: [[{ id: 'a', attempts: 0, willSucceed: true }], false, 3],
            expected: { sent: [], failed: [], remaining: ['a'] },
            label: 'Offline — the queue survives untouched',
          },
          {
            input: [[{ id: 'a', attempts: 2, willSucceed: false }], true, 3],
            expected: { sent: [], failed: ['a'], remaining: [] },
            label: 'Third attempt exhausts the limit',
          },
          {
            input: [[{ id: 'a', attempts: 0, willSucceed: false }], true, 3],
            expected: { sent: [], failed: [], remaining: ['a'] },
            label: 'Failed but retriable',
          },
        ],
        hints: [
          'Handle the offline case first and return everything as remaining.',
          'Increment attempts before comparing against the limit.',
          'A permanently failed entry should be surfaced to the user, not silently dropped.',
        ],
      },
      {
        id: 'mobile-6-ex2',
        title: 'Resolve an Edit Conflict',
        description: 'Implement field-level merge with version checking. resolveConflict(local, remote, strategy) takes records of { version, fields } and returns the merged { version, fields }. For "server-wins" return remote unchanged. For "last-write-wins" return whichever has the higher version (remote on a tie). For "field-merge" start from remote and apply any local field that remote does not have, setting version to the higher of the two plus 1.',
        type: 'coding',
        starterCode: `function resolveConflict(local, remote, strategy) {
  // server-wins | last-write-wins | field-merge
}`,
        solution: `function resolveConflict(local, remote, strategy) {
  if (strategy === 'server-wins') return remote;

  if (strategy === 'last-write-wins') {
    return local.version > remote.version ? local : remote;
  }

  // field-merge
  const fields = { ...remote.fields };
  for (const [key, value] of Object.entries(local.fields)) {
    if (!(key in remote.fields)) fields[key] = value;
  }
  return { version: Math.max(local.version, remote.version) + 1, fields };
}`,
        testCases: [
          {
            input: [
              { version: 2, fields: { title: 'local' } },
              { version: 3, fields: { title: 'remote' } },
              'server-wins',
            ],
            expected: { version: 3, fields: { title: 'remote' } },
            label: 'Server always wins',
          },
          {
            input: [
              { version: 5, fields: { title: 'local' } },
              { version: 3, fields: { title: 'remote' } },
              'last-write-wins',
            ],
            expected: { version: 5, fields: { title: 'local' } },
            label: 'Higher version wins',
          },
          {
            input: [
              { version: 2, fields: { note: 'mine' } },
              { version: 3, fields: { title: 'theirs' } },
              'field-merge',
            ],
            expected: { version: 4, fields: { title: 'theirs', note: 'mine' } },
            label: 'Different fields — both edits survive',
          },
          {
            input: [
              { version: 2, fields: { title: 'mine' } },
              { version: 2, fields: { title: 'theirs' } },
              'last-write-wins',
            ],
            expected: { version: 2, fields: { title: 'theirs' } },
            label: 'Tie goes to remote',
          },
        ],
        hints: [
          'Handle each strategy separately and return early.',
          'Field merge only adds local keys the remote does not already have.',
          'Bumping the version marks the merged result as newer than both inputs.',
        ],
      },
    ],
    quiz: [
      {
        question: 'What is the defining characteristic of an offline-first app?',
        options: [
          'It caches API responses aggressively',
          'The UI reads and writes only to a local database, and a separate sync process reconciles with the server — so the app is instant and works with no connection',
          'It refuses to run without connectivity',
          'It stores data in localStorage',
        ],
        correct: 1,
        explanation: 'Caching still leaves the network on the critical path for writes and cold reads. Offline-first makes the local store authoritative for the interface, so every interaction succeeds immediately and synchronisation becomes a background concern rather than a blocking one.',
      },
      {
        question: 'Why must every queued offline mutation carry a client-generated id?',
        options: [
          'To sort the queue',
          'So the server can treat it as an idempotency key — on a flaky connection a request may be retried after it already succeeded, and without one you create duplicates',
          'To encrypt the payload',
          'To compress the request',
        ],
        correct: 1,
        explanation: 'A timeout does not tell you whether the server processed the request. Retrying is necessary, so the server must be able to recognise a repeat and return the original result. Generating the id on the client is what makes that possible for creates.',
      },
      {
        type: 'fill_blank',
        question: 'Queuing local mutations so they survive an app kill and replay later is the [BLANK] pattern. A [BLANK] portal makes the OS report a working connection while intercepting every request, which is why connectivity flags are only a hint.',
        blanks: ['outbox', 'captive'],
        explanation: 'The outbox persists intent rather than relying on an in-memory retry, so a termination mid-sync loses nothing. Hotel and airport wi-fi routinely presents a healthy interface and redirects all traffic, so the only authoritative connectivity test is a request that actually succeeded.',
      },
      {
        question: 'Two devices edit the same record offline, changing different fields. Which strategy preserves both edits?',
        options: [
          'Last write wins',
          'Field-level merge — non-overlapping changes are combined, so neither user loses work',
          'Server wins',
          'Reject both and prompt',
        ],
        correct: 1,
        explanation: 'Last-write-wins and server-wins both discard one side entirely even when the changes did not actually conflict. Field-level merge handles the common case where two people touched different parts of the same record, and only genuinely overlapping fields need a prompt or a CRDT.',
      },
    ],
  },

  // ── 3. PERFORMANCE ─────────────────────────────────────────────────────────
  {
    id: 'mobile-7',
    title: 'Mobile Performance & Battery',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Phones have a fraction of a laptop\'s power and a battery the user notices. Mobile performance is dominated by three things — keeping the main thread free, not allocating memory you do not need, and not waking the radio — and users are unusually unforgiving about all three.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Rendering: the frame budget',
        content: `A 60Hz display gives you 16.7 MILLISECONDS per frame. At 120Hz it is
8.3ms. Exceed it and a frame is dropped, which the user perceives as
stutter — and people notice jank far more than they notice a slightly
slower load.

WHAT BLOWS THE BUDGET
  • work on the main/UI thread: parsing, image decoding, encryption,
    JSON handling, database queries
  • rebuilding more of the view tree than changed
  • deep view hierarchies with expensive layout passes
  • decoding a full-resolution image into a small thumbnail
  • unbounded lists that build every row up front

  ⚠ Anything blocking the main thread freezes the interface, including
    scrolling and touch. Move it to a background thread or an async
    boundary. This is the single most common cause of a janky app.

LISTS ARE WHERE MOST APPS FAIL
  ✓ recycle views (RecyclerView, LazyColumn, FlatList, ListView.builder)
    so memory is proportional to what is visible, not the dataset
  ✓ give rows a stable key or id so the framework can reuse them
  ✓ keep row layouts shallow — every nested container costs layout time
  ✓ paginate rather than loading ten thousand rows
  ✗ never render a large dataset with a plain loop or Column

IMAGES ARE THE LARGEST MEMORY COST IN MOST APPS
  A 4000x3000 photo decoded at full size is roughly 48MB in memory
  (width x height x 4 bytes) regardless of the file being 2MB on disk.
  A handful of those will terminate your app.
  ✓ decode at the size you will actually display
  ✓ use a library that handles caching and downsampling (Glide, Coil,
    SDWebImage, cached_network_image)
  ✓ request appropriately sized images from the server

STARTUP TIME is the first impression and it is measured by the stores
  ✓ do the minimum before the first frame; defer everything else
  ✓ avoid heavy work in application initialisation
  ✓ show real content or a skeleton, not an indefinite spinner`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Memory, battery, and measuring',
        content: `MEMORY: mobile apps are killed for using too much, not warned.
  Common leaks, all the same shape — something long-lived holds
  something short-lived:
    • a listener or observer registered and never removed
    • a static or singleton reference to a screen or context
    • a closure capturing a view controller (iOS retain cycles — use
      [weak self])
    • an unbounded in-memory cache
  Fix: unregister in the matching teardown callback, use weak
  references for back-pointers, and bound every cache.

BATTERY: the expensive things are not what people assume
  radio (cellular especially)  the single biggest cost
  GPS                          very expensive; request coarse location
                               and the lowest accuracy that works
  wake locks                   preventing sleep drains a battery fast
  screen                       mostly outside your control
  CPU                          usually less than the radio

  ⚠ WAKING THE RADIO IS THE COST, NOT THE BYTES. The cellular radio
    stays in a high-power state for seconds after a transfer, so twenty
    small requests spread over a minute cost far more than one batched
    request of the same total size. Batch, back off, and let the OS
    schedule deferrable work.

MEASURE, DO NOT GUESS
  Android: Android Studio Profiler (CPU, memory, energy), Systrace,
           StrictMode to catch main-thread disk and network access
  iOS:     Instruments — Time Profiler, Allocations, Leaks, Energy Log
  Flutter: DevTools timeline, and always profile in PROFILE mode
  RN:      Flipper, Hermes profiler

  ⚠ ALWAYS PROFILE A RELEASE BUILD ON A REAL, MID-RANGE DEVICE.
    Debug builds are dramatically slower, simulators use your laptop's
    CPU and memory, and your flagship phone is not what most users
    have. Testing only on the newest device is how apps ship that are
    unusable on a three-year-old handset.`,
      },
      {
        type: 'warning',
        title: 'Never test performance only on a simulator or a flagship',
        content: 'A simulator runs on desktop hardware and tells you almost nothing about a real device, and a current flagship hides problems that make the app unusable on the mid-range phones most people actually own. Keep an older mid-range device for testing — it will change what you consider acceptable.',
      },
      {
        type: 'tip',
        title: 'Batch network requests deliberately',
        content: 'Because the radio stays powered for seconds after each transfer, request frequency matters far more than payload size. Collecting analytics events and flushing them periodically, rather than sending each one immediately, can measurably reduce battery drain without changing a single byte of what you send.',
      },
      {
        type: 'keypoints',
        items: [
          'You have 16.7ms per frame at 60Hz — anything blocking the main thread causes visible jank.',
          'Use recycling list components with stable keys; never render large datasets with a plain loop.',
          'Images dominate memory: decode at display size, since dimensions not file size determine cost.',
          'Mobile apps are killed for excess memory rather than warned; unregister listeners and bound caches.',
          'The radio is the largest battery cost, and waking it matters more than the bytes sent.',
          'Batch requests and let the OS schedule deferrable work.',
          'Profile release builds on a real mid-range device, never a simulator or only a flagship.',
        ],
      },
    ],
    exercises: [
      {
        id: 'mobile-7-ex1',
        title: 'Calculate Decoded Image Memory',
        description: 'Understand why images kill apps. imageMemoryMb(width, height, displayWidth, displayHeight) returns { fullMb, scaledMb } — the memory in megabytes for decoding at full size versus at display size, each rounded to 1 decimal. Memory is width × height × 4 bytes, and a megabyte is 1,048,576 bytes. Return zeros if any dimension is 0 or negative.',
        type: 'coding',
        starterCode: `function imageMemoryMb(width, height, displayWidth, displayHeight) {
  // bytes = w * h * 4 ; MB = bytes / 1048576, rounded to 1dp
}`,
        solution: `function imageMemoryMb(width, height, displayWidth, displayHeight) {
  if (width <= 0 || height <= 0 || displayWidth <= 0 || displayHeight <= 0) {
    return { fullMb: 0, scaledMb: 0 };
  }
  const mb = (w, h) => Math.round(((w * h * 4) / 1048576) * 10) / 10;
  return { fullMb: mb(width, height), scaledMb: mb(displayWidth, displayHeight) };
}`,
        testCases: [
          {
            input: [4000, 3000, 400, 300],
            expected: { fullMb: 45.8, scaledMb: 0.5 },
            label: 'A photo decoded full size costs ~90x more',
          },
          {
            input: [1000, 1000, 1000, 1000],
            expected: { fullMb: 3.8, scaledMb: 3.8 },
            label: 'Displayed at full size',
          },
          {
            input: [0, 100, 10, 10],
            expected: { fullMb: 0, scaledMb: 0 },
            label: 'Invalid dimensions',
          },
        ],
        hints: [
          'Four bytes per pixel for 32-bit colour.',
          'A megabyte here is 1024 * 1024 bytes.',
          'The ratio in test 1 is why thumbnail decoding matters so much.',
        ],
      },
      {
        id: 'mobile-7-ex2',
        title: 'Batch Requests to Save the Radio',
        description: 'Model radio wake cost. radioWakeups(events, batchWindowMs) takes event timestamps in ascending order and returns how many times the radio must wake if events within batchWindowMs of the FIRST event in the current batch are sent together. A new batch starts at the first event outside the current window. Return 0 for no events.',
        type: 'coding',
        starterCode: `function radioWakeups(events, batchWindowMs) {
  // start a batch at the first event; anything within the window joins it
}`,
        solution: `function radioWakeups(events, batchWindowMs) {
  if (events.length === 0) return 0;

  let wakeups = 1;
  let batchStart = events[0];
  for (const t of events) {
    if (t - batchStart > batchWindowMs) {
      wakeups++;
      batchStart = t;
    }
  }
  return wakeups;
}`,
        testCases: [
          {
            input: [[0, 100, 200, 300], 1000],
            expected: 1,
            label: 'Four events, one radio wake',
          },
          {
            input: [[0, 2000, 4000], 1000],
            expected: 3,
            label: 'Spread out — three separate wakes',
          },
          {
            input: [[0, 500, 1500, 1800], 1000],
            expected: 2,
            label: 'Second batch starts at 1500',
          },
          { input: [[], 1000], expected: 0, label: 'No events' },
        ],
        hints: [
          'The window is measured from the first event of the batch, not the previous event.',
          'The first event always causes one wake.',
          'Compare tests 1 and 2 — identical event counts, three times the radio cost.',
        ],
      },
    ],
    quiz: [
      {
        question: 'How long do you have to render a frame on a 60Hz display?',
        options: ['100ms', '16.7ms', '1 second', '5ms'],
        correct: 1,
        explanation: 'One second divided by 60 frames is about 16.7 milliseconds for everything — layout, drawing, and any work on the main thread. Exceeding it drops the frame, which users perceive as stutter and notice far more readily than a slightly slower initial load.',
      },
      {
        question: 'A 2MB JPEG is 4000x3000 pixels. Roughly how much memory does decoding it at full size use?',
        options: [
          'About 2MB, the same as the file',
          'About 46MB — memory is width times height times 4 bytes, and has nothing to do with the compressed file size',
          'About 8MB',
          'It depends on the device',
        ],
        correct: 1,
        explanation: 'Compression only affects storage and transfer. Once decoded, every pixel occupies four bytes in memory. This is why decoding at display size matters so much, and why a gallery screen that loads full-resolution images is a reliable way to get your app terminated.',
      },
      {
        type: 'fill_blank',
        question: 'Blocking the [BLANK] thread freezes the entire interface including scrolling, so parsing and database work belong elsewhere. Waking the cellular [BLANK] is the dominant battery cost, which is why batching requests matters more than payload size.',
        blanks: ['main', 'radio'],
        explanation: 'The UI thread renders every frame, so any synchronous work on it directly consumes the frame budget. The cellular radio remains in a high-power state for several seconds after each transfer, so twenty small requests cost far more than one batched request carrying the same data.',
      },
      {
        question: 'Where should you profile mobile performance?',
        options: [
          'In a simulator, for convenience',
          'On a real mid-range device using a release build — simulators use desktop hardware and debug builds are dramatically slower than what users run',
          'On the newest flagship device',
          'In a browser',
        ],
        correct: 1,
        explanation: 'Simulators borrow your laptop\'s CPU and memory, so their numbers are meaningless. Debug builds disable optimisations and add instrumentation. And a current flagship masks problems that make the app unusable on the older mid-range phones most people actually carry.',
      },
    ],
  },

  // ── 4. NAVIGATION & ARCHITECTURE ───────────────────────────────────────────
  {
    id: 'mobile-8',
    title: 'Navigation & App Architecture',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Navigation on mobile is a stack the user can manipulate with a hardware back button, a swipe gesture, a notification, or a link from another app. Getting the structure right early matters, because navigation is one of the hardest things to retrofit once screens have accumulated.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The navigation model',
        content: `A NAVIGATION STACK, with the current screen on top:
    [ Home ] -> [ List ] -> [ Detail ]  <- you are here
  Back pops one entry. Android also has a system back gesture and, on
  older devices, a hardware button — so back is not optional and not
  yours to define away.

THE OPERATIONS THAT MATTER
  push      add a screen                      Home > List > Detail
  pop       remove the top one                back to List
  replace   swap the top screen               no back entry left behind
  reset     clear and start fresh             after login or logout

  ⚠ AFTER LOGIN, RESET RATHER THAN PUSH. Pushing Home on top of the
    login screen means back returns the user to a login form they have
    already completed. Same after logout in the other direction.

TAB NAVIGATION usually keeps a SEPARATE STACK PER TAB, so switching
  tabs and returning preserves where you were. Users expect this
  strongly, and losing tab state feels broken.

MODALS present over the current screen and are dismissed rather than
  popped. Use them for a self-contained task; do not build a deep
  navigation flow inside one.

DEEP LINKS make any screen an entry point
  myapp://orders/4821  or  https://example.com/orders/4821
  ⚠ A deep-linked screen must handle being the FIRST screen: no back
    stack, no session, no cached data. And a synthetic back stack is
    usually the right behaviour — pressing back from a deep-linked
    detail screen should go somewhere sensible rather than exiting the
    app entirely.
  If the target needs authentication, remember the destination, sign
  the user in, then continue there.

PASSING DATA BETWEEN SCREENS
  ✓ pass an ID and let the destination load what it needs
  ✗ do not pass large objects through navigation arguments — some
    platforms cap the size, and the data may be stale by the time the
    screen restores after a process death`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Architecture that survives a growing app',
        content: `THE LAYERS, whatever the framework calls them:

  UI            screens and widgets. Renders state, emits events.
                Contains no business rules and no networking.
  PRESENTATION  ViewModel / Bloc / store / hook. Holds screen state,
                handles events, survives configuration changes.
  DOMAIN        the rules, in plain code with no framework imports.
                Testable without a device.
  DATA          repositories, API clients, local database, caching.

  Dependencies point INWARD. The UI knows about the presentation layer,
  which knows about the domain. The domain knows about none of them.

THE REPOSITORY PATTERN is what makes offline-first tractable:
  the ViewModel asks a repository for data; the repository decides
  whether that comes from the local database, the network, or both.
  The screen never knows, so switching to offline-first later does not
  touch the UI.

MODEL SCREEN STATE AS ONE VALUE, not several loose booleans:
  ✗ isLoading, error, data, isEmpty as four independent fields
    — which allows impossible combinations like loading AND error
  ✓ a single sealed state: Loading | Error(message) | Empty | Data(items)
    The UI switches on it, and unrepresentable states cannot occur.

STATE MANAGEMENT, per platform
  Android   ViewModel + StateFlow/Compose state
  iOS       ObservableObject, @State, @Observable
  Flutter   Provider, Riverpod, or Bloc
  RN        Context, Zustand, Redux Toolkit, TanStack Query

  They differ in syntax far more than in concept: something outside the
  view holds state, the view observes it, and events flow back.

⚠ WHAT TO AVOID
  • business logic inside a widget or view controller — it cannot be
    tested without a device and cannot be reused
  • a single global store for everything, which makes every change
    re-render half the app
  • passing state down through many layers when the framework provides
    scoped access
  • ignoring the back button until late; retrofitting correct back
    behaviour into a deep app is genuinely painful`,
      },
      {
        type: 'warning',
        title: 'Never leave the login screen in the back stack',
        content: 'Pushing the home screen on top of login means the back gesture returns an authenticated user to a login form, which is confusing and can leave the app in an inconsistent state. Reset the stack on both login and logout so the previous session is genuinely gone.',
      },
      {
        type: 'tip',
        title: 'Test every screen as a deep-link entry point',
        content: 'Launch directly into your detail screens with the app fully closed. Missing back stacks, null sessions, and screens assuming data was passed from the previous view surface immediately — and these are exactly the paths users hit when opening a notification, which is a large share of real sessions.',
      },
      {
        type: 'keypoints',
        items: [
          'Navigation is a stack the user manipulates with back gestures and hardware buttons — back is not optional.',
          'Reset the stack after login and logout rather than pushing.',
          'Tabs keep separate stacks so returning to a tab preserves position.',
          'A deep-linked screen must work as the first screen, with no stack or session.',
          'Pass ids between screens, never large objects.',
          'Layer the app so the domain has no framework imports and can be tested without a device.',
          'Model screen state as one sealed value so impossible combinations cannot exist.',
        ],
      },
    ],
    exercises: [
      {
        id: 'mobile-8-ex1',
        title: 'Implement Navigation Stack Operations',
        description: 'Model the navigator. navigate(stack, action) takes the current stack (array of route names, last is on top) and an action of { type, route }. "push" appends; "pop" removes the last entry but never empties the stack; "replace" swaps the last entry (or pushes if empty); "reset" returns a stack containing only the given route. Return the new stack without mutating the input.',
        type: 'coding',
        starterCode: `function navigate(stack, action) {
  // push | pop | replace | reset — never return an empty stack
}`,
        solution: `function navigate(stack, action) {
  if (action.type === 'push') return [...stack, action.route];
  if (action.type === 'pop') {
    return stack.length > 1 ? stack.slice(0, -1) : [...stack];
  }
  if (action.type === 'replace') {
    return stack.length === 0 ? [action.route] : [...stack.slice(0, -1), action.route];
  }
  if (action.type === 'reset') return [action.route];
  return [...stack];
}`,
        testCases: [
          {
            input: [['home', 'list'], { type: 'push', route: 'detail' }],
            expected: ['home', 'list', 'detail'],
            label: 'Push a screen',
          },
          {
            input: [['home', 'list'], { type: 'pop' }],
            expected: ['home'],
            label: 'Back',
          },
          {
            input: [['home'], { type: 'pop' }],
            expected: ['home'],
            label: 'Cannot pop the last screen',
          },
          {
            input: [['login'], { type: 'reset', route: 'home' }],
            expected: ['home'],
            label: 'Login resets so back cannot return to the form',
          },
          {
            input: [['home', 'old'], { type: 'replace', route: 'new' }],
            expected: ['home', 'new'],
            label: 'Replace leaves no back entry',
          },
        ],
        hints: [
          'Always return a new array — navigation state should be immutable.',
          'Popping the final screen would leave nothing to render.',
          'Reset is what login and logout should use.',
        ],
      },
      {
        id: 'mobile-8-ex2',
        title: 'Model Screen State as One Value',
        description: 'Prevent impossible states. deriveState(input) takes { loading, error, items } and returns exactly one of "loading", "error", "empty", or "data", checked in that order: loading if loading is true; error if error is a non-empty string; empty if items is an empty array; otherwise data. This is why a sealed state beats four independent booleans.',
        type: 'coding',
        starterCode: `function deriveState(input) {
  // loading -> error -> empty -> data
}`,
        solution: `function deriveState(input) {
  if (input.loading) return 'loading';
  if (typeof input.error === 'string' && input.error.length > 0) return 'error';
  if (Array.isArray(input.items) && input.items.length === 0) return 'empty';
  return 'data';
}`,
        testCases: [
          {
            input: [{ loading: true, error: '', items: [] }],
            expected: 'loading',
            label: 'Loading takes priority',
          },
          {
            input: [{ loading: false, error: 'Network failed', items: [] }],
            expected: 'error',
            label: 'Error before empty',
          },
          {
            input: [{ loading: false, error: '', items: [] }],
            expected: 'empty',
            label: 'Loaded successfully with no results',
          },
          {
            input: [{ loading: false, error: '', items: [1, 2] }],
            expected: 'data',
            label: 'Content to render',
          },
          {
            input: [{ loading: true, error: 'stale error', items: [1] }],
            expected: 'loading',
            label: 'A stale error must not show during a refresh',
          },
        ],
        hints: [
          'Return on the first match — the order is the whole design.',
          'Empty is distinct from error; users need different messages for each.',
          'Test 5 shows the bug that loose booleans produce.',
        ],
      },
    ],
    quiz: [
      {
        question: 'After a successful login you push the home screen onto the stack. What goes wrong?',
        options: [
          'Nothing — this is standard',
          'The back gesture returns an authenticated user to the login form, which is confusing and can leave the app inconsistent. Reset the stack instead',
          'The home screen loads twice',
          'Deep links stop working',
        ],
        correct: 1,
        explanation: 'Android in particular has an always-available back gesture, so anything left in the stack is reachable. Login and logout are both stack resets, not pushes — the previous session should not be navigable after the transition.',
      },
      {
        question: 'A user opens a notification that deep links to an order detail screen. What must that screen handle?',
        options: [
          'Nothing special',
          'Being the FIRST screen — no back stack, no session, and no data passed from a previous view. A synthetic back stack usually needs constructing',
          'Only the loading state',
          'Rendering in landscape',
        ],
        correct: 1,
        explanation: 'A deep link can cold-start the app, so any assumption that a previous screen loaded data or established a session fails. Back should also lead somewhere sensible rather than immediately exiting, which means building a plausible stack beneath the target.',
      },
      {
        type: 'fill_blank',
        question: 'Modelling screen state as one [BLANK] value rather than separate booleans makes impossible combinations unrepresentable. The [BLANK] pattern lets a ViewModel request data without knowing whether it comes from the network or the local database.',
        blanks: ['sealed', 'repository'],
        errorNote: '',
        explanation: 'Four independent flags allow loading and error to be true simultaneously, which produces confusing interfaces. A repository hides the data source, which is what allows an app to adopt offline-first later without touching a single screen.',
      },
      {
        question: 'Why should you pass an id rather than a full object between screens?',
        options: [
          'Ids are shorter to type',
          'Navigation arguments have size limits on some platforms, and the object may be stale when the screen is restored after the process was killed — the destination should load fresh data',
          'Objects cannot be serialised',
          'It is only a style preference',
        ],
        correct: 1,
        explanation: 'Saved navigation state is persisted and restored after process death, so an embedded object can be both oversized and out of date. Passing an identifier and re-reading from the repository keeps the screen correct however it was reached.',
      },
    ],
  },

  // ── 5. NATIVE INTEGRATION ──────────────────────────────────────────────────
  {
    id: 'mobile-9',
    title: 'Permissions, Notifications & Native Features',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'The features that make an app feel native — camera, location, notifications, biometrics — all sit behind permission prompts the user can refuse, revoke, or ignore. Handling those paths well is most of the difference between an app that feels trustworthy and one that feels pushy.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Permissions, and asking well',
        content: `THE STATES A PERMISSION CAN BE IN
  NOT DETERMINED   never asked
  GRANTED          allowed
  DENIED           refused, but you may ask again
  PERMANENTLY DENIED / "Don't ask again"
                   the OS will no longer show your prompt; the only
                   route is the system settings app
  RESTRICTED       blocked by policy or parental controls
  LIMITED          partial access (for example, selected photos only)

⚠ ASK IN CONTEXT, NOT AT LAUNCH
  A permission wall on first open is the most common reason people
  deny. Ask when the feature is used, having explained why:
    ✗ on launch: "Allow location access"
    ✓ when they tap "Find nearby stores": a short explanation, then the
      system prompt
  Denial rates differ enormously between those two approaches, and a
  permanent denial is very hard to recover from.

USE A PRE-PROMPT for anything sensitive. Explain in your own UI first,
  and only trigger the system dialog if they agree — because a system
  denial may be permanent, whereas declining your own explanation
  leaves you able to ask again later.

⚠ ALWAYS HANDLE THE DENIED PATH. The feature must degrade, not crash
  and not nag:
    location denied -> offer manual entry of a postcode
    camera denied   -> offer choosing from the photo library
    notifications denied -> the app must remain fully usable
  If they permanently denied, deep link to the settings page and
  explain what to change rather than showing the prompt again, which
  will not appear.

PERMISSIONS CAN BE REVOKED WHILE YOU ARE BACKGROUNDED, and both
platforms may auto-revoke permissions for unused apps. Re-check before
each use rather than caching the result from launch.

REQUEST THE LEAST YOU NEED
  coarse location rather than precise, if approximate is enough;
  a single photo rather than the whole library; foreground location
  rather than background, which triggers additional review and
  visible OS warnings.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Notifications, and the native bridge',
        content: `NOTIFICATION TYPES
  LOCAL    scheduled by your app — reminders, timers. No server needed.
  PUSH     sent from your server via APNs (Apple) or FCM (Android and
           cross-platform). Requires a device token you must register,
           store, and refresh — tokens change, so treat them as
           disposable and re-register on every launch.

  ⚠ Both platforms now require explicit user permission for
    notifications, and this is one people refuse readily. Ask when
    there is an obvious benefit ("notify me when this ships"), never
    on first launch.

DESIGNING NOTIFICATIONS THAT DO NOT GET DISABLED
  ✓ each one should be individually worth interrupting someone for
  ✓ deep link to the exact relevant screen, not the home screen
  ✓ let users choose categories rather than all-or-nothing
  ✓ respect quiet hours and time zones
  ✗ marketing dressed as a transactional alert — this is how an app
    gets its notifications turned off permanently, and that decision
    is rarely reversed

  Handle all three arrival states: app in foreground (you usually
  present it yourself), backgrounded, and not running at all.

THE NATIVE BRIDGE, in cross-platform frameworks
  Flutter uses platform channels; React Native uses native modules.
  You will need one when a capability has no plugin — a specific SDK, a
  hardware feature, or something platform-specific.
  ⚠ Crossing the bridge is not free. Serialise once and pass a batch
    rather than calling per item in a loop; a chatty bridge is a
    classic cross-platform performance problem.

BIOMETRICS (Face ID, fingerprint)
  ✓ authenticate a returning user or confirm a sensitive action
  ✗ never as the ONLY factor for something irreversible, and always
    provide a fallback — sensors fail, faces change, and gloves exist
  The credential lives in the platform keystore or keychain; your app
  receives a success signal, never the biometric data itself.

PLATFORM DIFFERENCES ARE REAL
  Back navigation, share sheets, date pickers, and permission wording
  all differ. Follow each platform's conventions rather than shipping
  one design to both — users notice an app that behaves like the other
  platform, and it reads as unfinished.`,
      },
      {
        type: 'warning',
        title: 'A permission wall on first launch is the fastest route to denial',
        content: 'Asking for location, camera, and notifications before the user has seen any value produces high refusal rates, and a permanent denial can only be reversed in system settings — which almost nobody does. Ask in context, at the moment the feature is used, with a one-line explanation of what they get.',
      },
      {
        type: 'tip',
        title: 'Design the denied path first',
        content: 'Decide what your app does when every permission is refused before you write the happy path. It forces genuinely usable fallbacks — manual entry instead of location, library instead of camera — and it means the app is never broken for a privacy-conscious user, which is a growing share of them.',
      },
      {
        type: 'keypoints',
        items: [
          'Permissions have several states, including a permanent denial only reversible in system settings.',
          'Ask in context when the feature is used, ideally after your own pre-prompt explanation.',
          'Always implement a usable denied path; the app must degrade rather than break.',
          'Permissions can be revoked while backgrounded and auto-revoked for unused apps — re-check before use.',
          'Push notifications need a device token that changes, so re-register on launch.',
          'Notifications must be individually worth an interruption and deep link to the right screen.',
          'Biometrics need a fallback and never expose the biometric data to your app.',
        ],
      },
    ],
    exercises: [
      {
        id: 'mobile-9-ex1',
        title: 'Handle Every Permission State',
        description: 'Route each permission state to the right action. permissionAction(state, featureInUse) returns: "proceed" when state is "granted"; "show rationale then request" when state is "notDetermined" and featureInUse is true; "wait" when state is "notDetermined" and featureInUse is false (do not ask before the feature is used); "request again" when state is "denied"; "deep link to settings" when state is "permanentlyDenied"; "use fallback" for "restricted".',
        type: 'coding',
        starterCode: `function permissionAction(state, featureInUse) {
  // granted | notDetermined (+ in use?) | denied | permanentlyDenied | restricted
}`,
        solution: `function permissionAction(state, featureInUse) {
  if (state === 'granted') return 'proceed';
  if (state === 'notDetermined') {
    return featureInUse ? 'show rationale then request' : 'wait';
  }
  if (state === 'denied') return 'request again';
  if (state === 'permanentlyDenied') return 'deep link to settings';
  if (state === 'restricted') return 'use fallback';
  return 'use fallback';
}`,
        testCases: [
          { input: ['granted', true], expected: 'proceed', label: 'Already allowed' },
          {
            input: ['notDetermined', true],
            expected: 'show rationale then request',
            label: 'Ask in context, with an explanation first',
          },
          {
            input: ['notDetermined', false],
            expected: 'wait',
            label: 'Do not ask on launch',
          },
          {
            input: ['permanentlyDenied', true],
            expected: 'deep link to settings',
            label: 'The prompt will never appear again',
          },
          { input: ['restricted', true], expected: 'use fallback', label: 'Blocked by policy' },
        ],
        hints: [
          'The notDetermined case depends on whether the feature is actually being used.',
          'A permanent denial means the system dialog no longer appears at all.',
          'Restricted cannot be changed by the user, so a fallback is the only option.',
        ],
      },
      {
        id: 'mobile-9-ex2',
        title: 'Decide Whether to Send a Notification',
        description: 'Respect the user. shouldNotify(notification, prefs, hourOfDay) returns true only when all hold: prefs.enabled is true; the notification\'s category is in prefs.allowedCategories; and either the notification is urgent, or hourOfDay is between prefs.quietStart (inclusive) and prefs.quietEnd (exclusive) is NOT the case. Quiet hours do not wrap past midnight in this model.',
        type: 'coding',
        starterCode: `function shouldNotify(notification, prefs, hourOfDay) {
  // enabled -> category allowed -> urgent, or outside quiet hours
}`,
        solution: `function shouldNotify(notification, prefs, hourOfDay) {
  if (!prefs.enabled) return false;
  if (!prefs.allowedCategories.includes(notification.category)) return false;
  if (notification.urgent) return true;

  const inQuietHours = hourOfDay >= prefs.quietStart && hourOfDay < prefs.quietEnd;
  return !inQuietHours;
}`,
        testCases: [
          {
            input: [
              { category: 'orders', urgent: false },
              { enabled: true, allowedCategories: ['orders'], quietStart: 22, quietEnd: 8 },
              14,
            ],
            expected: true,
            label: 'Allowed category during the day',
          },
          {
            input: [
              { category: 'marketing', urgent: false },
              { enabled: true, allowedCategories: ['orders'], quietStart: 22, quietEnd: 8 },
              14,
            ],
            expected: false,
            label: 'Category the user turned off',
          },
          {
            input: [
              { category: 'orders', urgent: false },
              { enabled: true, allowedCategories: ['orders'], quietStart: 6, quietEnd: 8 },
              7,
            ],
            expected: false,
            label: 'Inside quiet hours',
          },
          {
            input: [
              { category: 'security', urgent: true },
              { enabled: true, allowedCategories: ['security'], quietStart: 6, quietEnd: 8 },
              7,
            ],
            expected: true,
            label: 'Urgent overrides quiet hours',
          },
          {
            input: [
              { category: 'orders', urgent: true },
              { enabled: false, allowedCategories: ['orders'], quietStart: 22, quietEnd: 8 },
              14,
            ],
            expected: false,
            label: 'Notifications disabled entirely',
          },
        ],
        hints: [
          'The master switch is checked before anything else.',
          'Urgency overrides quiet hours but never the category or the master switch.',
          'Use >= start and < end so the boundary hours behave predictably.',
        ],
      },
    ],
    quiz: [
      {
        question: 'When should an app request location permission?',
        options: [
          'On first launch, to get it out of the way',
          'When the user takes an action needing it, after briefly explaining why — asking cold produces far higher denial rates, and a permanent denial is very hard to reverse',
          'During onboarding, alongside every other permission',
          'Never — infer it from the IP address',
        ],
        correct: 1,
        explanation: 'A prompt before any value has been demonstrated is usually refused, and on both platforms a refusal can become permanent, after which your dialog never appears again. Asking at the moment of use, with context, converts far better and leaves you able to ask again if declined.',
      },
      {
        question: 'A user has permanently denied camera access. What should the app do?',
        options: [
          'Show the system permission prompt again',
          'Explain what is needed and deep link to the app\'s settings page — the system dialog will no longer appear — while offering a fallback such as the photo library',
          'Disable the app',
          'Ask again on the next launch',
        ],
        correct: 1,
        explanation: 'Once permanently denied the OS suppresses your prompt entirely, so requesting again does nothing visible and looks broken. Linking to settings with a clear explanation is the only route back, and a fallback keeps the app usable for someone who never grants it.',
      },
      {
        type: 'fill_blank',
        question: 'Showing your own explanation before triggering the system dialog is called a [BLANK]-prompt, and it protects you from a permanent denial. Push notifications require a device [BLANK] that can change, so re-register it on every launch.',
        blanks: ['pre', 'token'],
        explanation: 'Declining your own explanation costs nothing and leaves the system prompt still available; declining the system prompt may be irreversible. Push tokens are rotated by the platform on reinstall, restore, and occasionally at random, so a stale token silently stops delivering.',
      },
      {
        question: 'Why is sending marketing messages through transactional notification channels a serious mistake?',
        options: [
          'It costs more to send',
          'Users disable notifications for the whole app, and that decision is rarely reversed — losing the genuinely useful alerts along with the marketing',
          'It is technically impossible',
          'It slows down delivery',
        ],
        correct: 1,
        explanation: 'Notification permission is effectively one-shot in practice: once someone turns an app off, they almost never turn it back on. Category-level preferences let people keep shipping updates while muting promotions, which preserves the channel that actually matters.',
      },
    ],
  },

  // ── 6. SHIPPING ────────────────────────────────────────────────────────────
  {
    id: 'mobile-10',
    title: 'Testing, Releasing & App Store Reality',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Shipping a mobile app is materially harder than shipping a website. There is a review process you do not control, users who never update, and no way to hotfix — a bad release stays on devices until people choose to upgrade. That constraint shapes how you test and how you roll out.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Testing what actually breaks',
        content: `THE PYRAMID, mobile edition
  UNIT           domain and presentation logic, with no device. Fast,
                 and where most of your tests should live — which is
                 why keeping business rules out of widgets matters.
  WIDGET/COMPONENT  render a screen and assert on what the user sees.
  INTEGRATION    several components plus a real local database.
  END-TO-END     the whole app on a device or emulator (Espresso, XCUITest,
                 Maestro, Detox). Slow and flaky — keep these few and
                 reserve them for critical journeys such as sign-up and
                 checkout.

WHAT MOBILE-SPECIFIC TESTS SHOULD COVER
  ✓ rotation and configuration changes
  ✓ process death and state restoration (the "don't keep activities" path)
  ✓ every permission denied
  ✓ offline, and a slow lossy connection
  ✓ the smallest supported screen and the largest system font size
  ✓ dark mode
  ✓ an OLD, low-memory device — where most real crashes happen

DEVICE FRAGMENTATION IS THE HARD PART, especially on Android: many
  manufacturers, OS versions, screen sizes, and vendor customisations.
  A device farm (Firebase Test Lab, BrowserStack) runs your suite
  across many real devices; keep two or three physical devices,
  including one old mid-range handset, for daily use.

ACCESSIBILITY IS NOT OPTIONAL
  Every interactive element needs a label for VoiceOver and TalkBack,
  a touch target of roughly 44-48dp, sufficient contrast, and a layout
  that survives the largest system font. Both stores surface
  accessibility problems, and both platforms ship a screen reader you
  can test with in a few minutes.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Release, and the constraints you cannot change',
        content: `THE RELEASE TRAIN
  internal build -> TestFlight / Play internal track -> beta group ->
  STAGED ROLLOUT (1%, 10%, 50%, 100%) -> full release

  ⚠ USE STAGED ROLLOUT ALWAYS. It is the only real safety net: watch
    crash-free rate and reviews at each step, and halt if they move.
    Google Play lets you halt a rollout; Apple offers phased release
    for automatic updates. Neither lets you un-install a bad build.

  ⚠ THERE IS NO ROLLBACK. You cannot recall a shipped version. The best
    you can do is halt the rollout and submit a fix, which then has to
    pass review and be downloaded. Plan as though a bad release lives
    for a week.

FEATURE FLAGS ARE ESSENTIAL ON MOBILE, more than on the web, precisely
  because you cannot roll back. Ship code disabled, enable it remotely,
  and disable it instantly if something breaks — no review, no
  download, no waiting for users to update.

FORCED UPGRADES: a large share of users run old versions indefinitely.
  Your API must support old clients, or you need a minimum-version
  check that blocks the app with a clear upgrade prompt. Decide which
  before you ship a breaking API change, not after.

REVIEW PROCESS
  Apple reviews every submission — typically a day or two, sometimes
  longer, and rejections are common on the first attempt. Google is
  usually faster but also reviews. Common rejection causes: broken
  functionality, missing privacy disclosures, misleading metadata,
  incomplete demo credentials, and permissions you do not justify.
  ✓ Provide working test credentials and clear reviewer notes.
  ✓ Build review time into every plan; a "quick fix" is never quick.

STORE LISTINGS ARE PART OF THE PRODUCT
  Screenshots, the first two lines of the description, and the icon
  determine installs far more than the feature list. Both stores now
  require accurate privacy disclosures about what you collect and
  share, and getting those wrong is both a rejection risk and a
  trust problem.

CRASH REPORTING AND ANALYTICS FROM DAY ONE
  Crashlytics or Sentry, with source maps or dSYMs uploaded so traces
  are readable. Track crash-free users as your headline health metric.
  Without it you learn about crashes from one-star reviews, which is
  both slower and far more expensive.`,
      },
      {
        type: 'warning',
        title: 'There is no rollback on mobile',
        content: 'Once a version is downloaded it stays on the device until the user updates, and many never do. Halting a rollout stops new installs but does nothing for people who already have the broken build. This is why staged rollouts and remote feature flags are not optional practices on mobile — they are the only controls you actually have.',
      },
      {
        type: 'tip',
        title: 'Keep one old cheap phone',
        content: 'A three-year-old mid-range Android device is the single most useful piece of test hardware you can own. It surfaces the memory pressure, slow storage, and janky scrolling that most of your users experience and that your development machine hides completely — and it changes what you consider acceptable performance.',
      },
      {
        type: 'keypoints',
        items: [
          'Keep business logic out of widgets so most testing needs no device.',
          'Test rotation, process death, denied permissions, offline, large fonts, and old devices.',
          'End-to-end tests are slow and flaky — reserve them for critical journeys.',
          'Always use a staged rollout and watch the crash-free rate at each step.',
          'There is no rollback; a bad build persists until users update.',
          'Feature flags matter more on mobile than on the web, because they are your only instant control.',
          'Build review time into plans and ship crash reporting from the first release.',
        ],
      },
    ],
    exercises: [
      {
        id: 'mobile-10-ex1',
        title: 'Gate a Staged Rollout',
        description: 'Decide whether to continue a rollout. rolloutDecision(metrics, baseline) takes { crashFreePercent, ratingAverage, rolloutPercent } and a baseline of { crashFreePercent, ratingAverage }, returning "halt" if crashFreePercent is more than 0.5 below the baseline, or ratingAverage is more than 0.3 below it; "hold" if rolloutPercent is at least 50 and either metric is below baseline at all; otherwise "continue".',
        type: 'coding',
        starterCode: `function rolloutDecision(metrics, baseline) {
  // significant regression -> halt; minor regression late -> hold; else continue
}`,
        solution: `function rolloutDecision(metrics, baseline) {
  const crashDrop = baseline.crashFreePercent - metrics.crashFreePercent;
  const ratingDrop = baseline.ratingAverage - metrics.ratingAverage;

  if (crashDrop > 0.5 || ratingDrop > 0.3) return 'halt';
  if (metrics.rolloutPercent >= 50 && (crashDrop > 0 || ratingDrop > 0)) return 'hold';
  return 'continue';
}`,
        testCases: [
          {
            input: [
              { crashFreePercent: 99.7, ratingAverage: 4.5, rolloutPercent: 10 },
              { crashFreePercent: 99.8, ratingAverage: 4.5 },
            ],
            expected: 'continue',
            label: 'Within tolerance early in the rollout',
          },
          {
            input: [
              { crashFreePercent: 98.9, ratingAverage: 4.5, rolloutPercent: 10 },
              { crashFreePercent: 99.8, ratingAverage: 4.5 },
            ],
            expected: 'halt',
            label: 'Crash rate regression — stop immediately',
          },
          {
            input: [
              { crashFreePercent: 99.7, ratingAverage: 4.5, rolloutPercent: 50 },
              { crashFreePercent: 99.8, ratingAverage: 4.5 },
            ],
            expected: 'hold',
            label: 'Minor regression at high exposure — wait and watch',
          },
          {
            input: [
              { crashFreePercent: 99.9, ratingAverage: 4.6, rolloutPercent: 50 },
              { crashFreePercent: 99.8, ratingAverage: 4.5 },
            ],
            expected: 'continue',
            label: 'Improving on both metrics',
          },
        ],
        hints: [
          'Compute both drops first — a positive drop means worse than baseline.',
          'The halt thresholds are checked before the hold rule.',
          'A tenth of a percent of crash-free users is thousands of people at scale.',
        ],
      },
      {
        id: 'mobile-10-ex2',
        title: 'Enforce a Minimum Supported Version',
        description: 'Handle users who never update. versionGate(clientVersion, minSupported, latest) compares dotted version strings numerically and returns "blocked" when clientVersion is below minSupported, "update available" when it is below latest but at or above minSupported, and "current" otherwise. Assume three numeric parts.',
        type: 'coding',
        starterCode: `function versionGate(clientVersion, minSupported, latest) {
  // compare major.minor.patch numerically, not as strings
}`,
        solution: `function versionGate(clientVersion, minSupported, latest) {
  const parse = (v) => v.split('.').map(Number);
  const compare = (a, b) => {
    const x = parse(a);
    const y = parse(b);
    for (let i = 0; i < 3; i++) {
      if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) - (y[i] ?? 0);
    }
    return 0;
  };

  if (compare(clientVersion, minSupported) < 0) return 'blocked';
  if (compare(clientVersion, latest) < 0) return 'update available';
  return 'current';
}`,
        testCases: [
          { input: ['1.2.0', '2.0.0', '2.4.0'], expected: 'blocked', label: 'Below the minimum supported' },
          { input: ['2.1.0', '2.0.0', '2.4.0'], expected: 'update available', label: 'Supported but behind' },
          { input: ['2.4.0', '2.0.0', '2.4.0'], expected: 'current', label: 'Up to date' },
          {
            input: ['2.10.0', '2.0.0', '2.9.0'],
            expected: 'current',
            label: 'Numeric comparison — 10 is above 9, which string sorting gets wrong',
          },
        ],
        hints: [
          'Split on dots and convert each part to a number.',
          'Compare part by part, returning at the first difference.',
          'Test 4 is why string comparison fails: "2.10.0" sorts below "2.9.0" as text.',
        ],
      },
    ],
    quiz: [
      {
        question: 'You ship a release and discover a serious bug an hour later. What can you actually do?',
        options: [
          'Roll back to the previous version',
          'Halt the rollout to stop new installs and submit a fix — but there is no rollback, so anyone who already updated keeps the broken build until they update again',
          'Force every device to downgrade',
          'Delete the release from the store, which uninstalls it',
        ],
        correct: 1,
        explanation: 'Mobile has no equivalent of reverting a deploy. Halting limits the blast radius for new installs, and the fix must still pass review and be downloaded. This asymmetry is exactly why staged rollouts and remote feature flags matter far more on mobile than on the web.',
      },
      {
        question: 'Why are feature flags more important on mobile than on the web?',
        options: [
          'They are easier to implement',
          'They are the only way to disable broken functionality instantly — without a flag you need a new build, a review, and users to download it',
          'They improve performance',
          'App stores require them',
        ],
        correct: 1,
        explanation: 'On the web a bad feature is one deploy away from being gone. On mobile the code is already on the device, so a remotely controlled flag is the sole mechanism for turning something off in minutes rather than days.',
      },
      {
        type: 'fill_blank',
        question: 'Releasing to 1%, then 10%, then 50% of users while watching metrics is a [BLANK] rollout. Track [BLANK]-free users as your headline health metric, with crash reporting in place from the first release.',
        blanks: ['staged', 'crash'],
        explanation: 'Staged rollout limits how many people a bad build reaches and gives you real-world signal before full exposure. Crash-free percentage is the standard health measure, and without reporting configured you find out about crashes from one-star reviews instead.',
      },
      {
        question: 'Which device is most valuable for catching real user problems?',
        options: [
          'The newest flagship phone',
          'An older mid-range device — it exposes the memory pressure, slow storage, and jank that most users experience and that a development machine hides entirely',
          'A tablet',
          'The simulator on your laptop',
        ],
        correct: 1,
        explanation: 'Most users are not on current flagships. An older mid-range handset makes memory limits, slow decoding, and dropped frames obvious immediately, and it recalibrates what you consider acceptable — which is the point.',
      },
    ],
  },
];
