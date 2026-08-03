import type { Lesson } from '../../types';

/**
 * Additional Advanced Cybersecurity lessons, spread into
 * cybersecurityAdvancedTopic. Existing lessons cover cryptography
 * fundamentals, public-key crypto/TLS, and reverse engineering.
 *
 * All content is defensive: recognising, reproducing in a lab, and fixing
 * vulnerability classes. Exercises implement detection and hardening logic.
 */
export const cybersecurityAdvancedExtraLessons: Lesson[] = [
  // ── 1. WEB EXPLOITATION ────────────────────────────────────────────────────
  {
    id: 'cyb-adv-web-exploitation',
    title: 'Web Exploitation — The OWASP Classes',
    duration: '55 min',
    sections: [
      {
        type: 'text',
        content: 'Web vulnerabilities almost all reduce to one idea: data supplied by a user is treated as instructions. Injection, XSS, SSRF, and deserialization are the same mistake in different contexts. Learning to see that pattern means you can recognise a vulnerability class you have never encountered before.',
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Injection — SQL and command',
        content: `// ✗ VULNERABLE: input becomes part of the query text
const q = "SELECT * FROM users WHERE email = '" + email + "'";
// email = "' OR '1'='1" produces:
//   SELECT * FROM users WHERE email = '' OR '1'='1'
// ...which matches every row.

// ✓ PARAMETERIZED: the driver sends SQL and values separately, so the
//   value can never be parsed as syntax. This is the fix, not escaping.
db.query('SELECT * FROM users WHERE email = $1', [email]);

// ⚠ An ORM is not automatic protection — raw fragments reintroduce it:
User.findAll({ where: sequelize.literal(\`email = '\${email}'\`) });  // ✗

// IDENTIFIERS cannot be parameterized (table and column names).
// Use an allowlist, never interpolation:
const SORTABLE = { name: 'name', created: 'created_at' };
const col = SORTABLE[req.query.sort] ?? 'created_at';   // ✓

// COMMAND INJECTION — the same bug against a shell
exec(\`convert \${filename} out.png\`);          // ✗ filename="x; rm -rf /"
execFile('convert', [filename, 'out.png']);    // ✓ no shell, args are data

// BLIND INJECTION: no output is returned, but behaviour differs.
//   boolean-based  "' AND 1=1--" vs "' AND 1=2--" -> different responses
//   time-based     "'; SELECT pg_sleep(5)--"      -> measurable delay
// Absence of an error message is not absence of a vulnerability.`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'XSS, CSRF and SSRF',
        content: `// ── XSS: attacker JavaScript runs in another user's browser ──────
// STORED     saved in the database, served to every viewer (worst)
// REFLECTED  echoed back from a request parameter
// DOM-BASED  client-side code writes untrusted data into the page

element.innerHTML = userComment;        // ✗
element.textContent = userComment;      // ✓ inert text

// React escapes by default — this is the documented escape hatch:
<div dangerouslySetInnerHTML={{ __html: userHtml }} />   // ✗ unless sanitized
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(userHtml) }} />

// Defence in depth:
//   Content-Security-Policy: default-src 'self'; script-src 'self'
//     blocks inline and third-party script even if injection succeeds
//   HttpOnly cookies      script cannot read the session token
//   Escape per CONTEXT — HTML body, attribute, URL, and JS contexts
//     each need different encoding. A single escape() is not enough.

// ── CSRF: the victim's browser is tricked into an authenticated request
// Their cookie is attached automatically, so the server sees a valid user.
//   <img src="https://bank.com/transfer?to=attacker&amount=1000">
// Defences: SameSite=Lax|Strict cookies (largely fixes it), anti-CSRF
// tokens, and checking Origin/Referer for state-changing requests.
// ⚠ GET must never change state — that is what makes the img tag work.

// ── SSRF: the server is made to fetch a URL the attacker chooses ──
app.get('/preview', async (req, res) => {
  const html = await fetch(req.query.url);     // ✗
  res.send(html);
});
// url=http://169.254.169.254/latest/meta-data/  -> cloud instance
// credentials. This is how several large breaches began.
// Defences: allowlist destinations, resolve DNS and block private
// ranges (10/8, 172.16/12, 192.168/16, 127/8, 169.254/16), disable
// redirects, and require IMDSv2 on AWS.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Access control and the rest of the top ten',
        content: `BROKEN ACCESS CONTROL — consistently the #1 category.

  IDOR (Insecure Direct Object Reference)
    GET /api/orders/1042        works
    GET /api/orders/1043        returns SOMEONE ELSE'S order
  The endpoint authenticates ("who are you?") but never authorizes
  ("may you see THIS record?").

  ✓ Every query must be scoped to the caller:
      SELECT * FROM orders WHERE id = $1 AND user_id = $2
  Guessable sequential ids make discovery trivial; UUIDs raise the cost
  but are NOT an access control — the check is what protects you.

  Also check: function-level access (can a normal user call the admin
  endpoint directly?) and mass assignment (can they POST
  {"role":"admin"} and have it bind to the model?).

THE REST, briefly
  SECURITY MISCONFIGURATION  default credentials, directory listing,
    verbose errors leaking stack traces, debug mode on, permissive CORS
    (Access-Control-Allow-Origin reflecting the Origin header with
    credentials is effectively no protection at all).
  VULNERABLE COMPONENTS       an outdated dependency with a public CVE.
    Unglamorous and extremely common — scan and patch.
  IDENTIFICATION FAILURES     credential stuffing, no rate limiting, weak
    reset flows, session ids not rotated after login (session fixation).
  SOFTWARE/DATA INTEGRITY     unsigned updates, untrusted deserialization
    (a serialized object can carry executable state — never deserialize
    untrusted input with a format that supports arbitrary types).
  LOGGING FAILURES            no record of authentication events or
    access-control denials, so an intrusion is invisible afterwards.

THE UNIVERSAL PATTERN: validate input against an ALLOWLIST, encode
output for its specific context, and authorize every single request.`,
      },
      {
        type: 'warning',
        title: 'Escaping is not a substitute for parameterization',
        content: 'Hand-written escaping fails on character sets, nested contexts, and encodings you did not anticipate — and one missed path is enough. Parameterized queries make injection structurally impossible because values never enter the parser. Treat manual escaping of SQL as a red flag in review, not as a valid alternative.',
      },
      {
        type: 'tip',
        title: 'Practise legally',
        content: 'Use deliberately vulnerable targets: PortSwigger Web Security Academy, OWASP Juice Shop, DVWA, HackTheBox, and picoCTF. Testing systems you do not own or have written permission to test is a criminal offence in most jurisdictions, regardless of intent.',
      },
      {
        type: 'keypoints',
        items: [
          'Nearly every web vulnerability is user data being treated as instructions.',
          'Parameterized queries are the fix for injection; escaping is not equivalent.',
          'Identifiers cannot be parameterized — use an allowlist.',
          'Use textContent over innerHTML, and add CSP plus HttpOnly cookies as defence in depth.',
          'SameSite cookies largely address CSRF; GET must never change state.',
          'SSRF targets internal services and cloud metadata — allowlist destinations and block private ranges.',
          'Broken access control is the most common category: authorize every request against the caller.',
        ],
      },
    ],
    exercises: [
      {
        id: 'cyb-adv-web-ex1',
        title: 'Block SSRF Destinations',
        description: 'Implement an SSRF guard. isBlockedHost(ip) returns true for addresses that must never be fetched server-side: loopback (starts "127."), link-local/cloud metadata (starts "169.254."), private class A ("10."), private class C ("192.168."), and private class B (172.16 through 172.31 inclusive). Everything else returns false.',
        type: 'coding',
        starterCode: `function isBlockedHost(ip) {
  // 127.x, 169.254.x, 10.x, 192.168.x, and 172.16-172.31.x are blocked
}`,
        solution: `function isBlockedHost(ip) {
  if (ip.startsWith('127.')) return true;
  if (ip.startsWith('169.254.')) return true;
  if (ip.startsWith('10.')) return true;
  if (ip.startsWith('192.168.')) return true;

  const parts = ip.split('.');
  if (parts[0] === '172') {
    const second = parseInt(parts[1], 10);
    if (second >= 16 && second <= 31) return true;
  }
  return false;
}`,
        testCases: [
          { input: ['169.254.169.254'], expected: true, label: 'Cloud metadata — the classic SSRF target' },
          { input: ['127.0.0.1'], expected: true, label: 'Loopback' },
          { input: ['10.0.5.20'], expected: true, label: 'Private class A' },
          { input: ['172.16.0.1'], expected: true, label: 'Private class B lower bound' },
          { input: ['172.31.255.254'], expected: true, label: 'Private class B upper bound' },
          { input: ['172.32.0.1'], expected: false, label: 'Just outside the private range' },
          { input: ['93.184.216.34'], expected: false, label: 'Ordinary public address' },
        ],
        hints: [
          'Most ranges are a simple prefix check.',
          '172 needs the second octet parsed and range-checked: 16-31.',
          '172.32.x is public — an off-by-one here is a real vulnerability.',
        ],
      },
      {
        id: 'cyb-adv-web-ex2',
        title: 'Enforce Object-Level Authorization',
        description: 'Stop IDOR. canAccess(user, resource) returns true only if the user may read the resource: an admin (user.role === "admin") may read anything; otherwise the resource must belong to them (resource.ownerId === user.id) AND not be soft-deleted (resource.deleted must not be true). Anything else returns false.',
        type: 'coding',
        starterCode: `function canAccess(user, resource) {
  // admin -> anything; otherwise must own it and it must not be deleted
}`,
        solution: `function canAccess(user, resource) {
  if (user.role === 'admin') return true;
  if (resource.ownerId !== user.id) return false;
  return resource.deleted !== true;
}`,
        testCases: [
          {
            input: [{ id: 'u1', role: 'user' }, { ownerId: 'u1', deleted: false }],
            expected: true,
            label: 'Owner may read their own record',
          },
          {
            input: [{ id: 'u1', role: 'user' }, { ownerId: 'u2', deleted: false }],
            expected: false,
            label: 'IDOR blocked — not the owner',
          },
          {
            input: [{ id: 'u1', role: 'admin' }, { ownerId: 'u2', deleted: true }],
            expected: true,
            label: 'Admin override',
          },
          {
            input: [{ id: 'u1', role: 'user' }, { ownerId: 'u1', deleted: true }],
            expected: false,
            label: 'Soft-deleted record hidden from its owner',
          },
        ],
        hints: [
          'Check the admin case first and return early.',
          'Ownership before deletion state.',
          'In real code this check belongs in the QUERY, not after fetching the row.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why are parameterized queries better than escaping user input?',
        options: [
          'They are faster to execute',
          'Values are transmitted separately from the SQL text, so input can never be parsed as syntax — escaping depends on covering every character set and context correctly',
          'They automatically encrypt the data',
          'They work with any database identifier including table names',
        ],
        correct: 1,
        explanation: 'Parameterization changes the structure of the problem: the query is parsed before values are bound, so a value cannot alter the statement. Escaping is a filter, and filters fail on encodings and contexts the author did not anticipate. Note that identifiers still cannot be parameterized — use an allowlist there.',
      },
      {
        question: 'An endpoint returns order 1043 when a user requests it, even though it belongs to someone else. What class of vulnerability is this?',
        options: [
          'Cross-site scripting',
          'Broken access control (IDOR) — the request is authenticated but never authorized against the specific object',
          'SQL injection',
          'Server-side request forgery',
        ],
        correct: 1,
        explanation: 'The server confirmed who the caller is but never asked whether they may access that particular record. The fix is to scope the query itself — `WHERE id = $1 AND user_id = $2` — rather than fetching first and checking afterwards. Switching to UUIDs raises the cost of discovery but is not an access control.',
      },
      {
        type: 'fill_blank',
        question: 'Setting cookies to Same[BLANK]=Lax largely mitigates CSRF by not sending them on cross-site requests. [BLANK] tricks the server into fetching an attacker-chosen URL, often the cloud metadata endpoint at 169.254.169.254.',
        blanks: ['Site', 'SSRF'],
        explanation: 'CSRF works because browsers attach cookies automatically to cross-site requests; SameSite stops that for the dangerous cases. SSRF turns your server into the attacker\'s HTTP client, and the metadata service is the highest-value target because it hands out cloud credentials.',
      },
      {
        type: 'debug',
        question: 'This sort feature is vulnerable despite using a parameterized query. Why?',
        code: `const sort = req.query.sort;
const rows = await db.query(
  \`SELECT * FROM products ORDER BY \${sort}\`,
  []
);`,
        options: [
          'The empty parameter array is invalid',
          'Column names cannot be parameterized, so `sort` is interpolated directly into the SQL — use an allowlist mapping request values to known column names',
          'ORDER BY should come before SELECT',
          'The query needs a LIMIT clause',
        ],
        correct: 1,
        explanation: 'Parameterization only applies to values, not identifiers, so this is ordinary string interpolation into SQL. An attacker controls part of the statement. The fix is a lookup object mapping permitted request values to hardcoded column names, with a safe default.',
      },
    ],
  },

  // ── 2. NETWORK & INFRASTRUCTURE ────────────────────────────────────────────
  {
    id: 'cyb-adv-network-security',
    title: 'Network Attacks & Defence',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Applications are attacked through the network they sit on. Understanding how traffic can be observed, redirected, or forged explains why TLS is designed the way it is, why flat internal networks are dangerous, and why "it is behind the firewall" stopped being a security argument decades ago.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Interception and spoofing',
        content: `MAN-IN-THE-MIDDLE — the attacker sits between two parties.

  ARP SPOOFING (same LAN)
    ARP has no authentication. The attacker broadcasts "the gateway's
    IP is at MY MAC address"; traffic is delivered to them instead.
    Defence: dynamic ARP inspection on switches, static ARP for
    critical hosts, and — most importantly — TLS, which makes
    interception useless.

  DNS SPOOFING / CACHE POISONING
    Forge a DNS response so a name resolves to the attacker's address.
    Defence: DNSSEC (signed responses), DNS over HTTPS/TLS (encrypted
    queries), and certificate validation, which catches the redirect
    because the attacker cannot present a valid certificate.

  ROGUE ACCESS POINT / EVIL TWIN
    A Wi-Fi network named "Airport_Free_WiFi" that the attacker runs.
    Everything unencrypted is readable. This is the honest reason to
    care about HTTPS on public networks.

⚠ THE COMMON THREAD: TLS with proper certificate validation defeats
  all of these for confidentiality and integrity. What they still
  reveal is METADATA — which hosts you contacted, when, and roughly
  how much data (SNI leaks the hostname unless Encrypted Client Hello
  is in use).

DENIAL OF SERVICE
  VOLUMETRIC     saturate the link with traffic
  PROTOCOL       exhaust connection state (SYN flood — half-open
                 connections consume the backlog; defence is SYN cookies)
  APPLICATION    few requests, expensive responses — an unindexed search,
                 a huge export, a password hash on every login attempt
  AMPLIFICATION  send a small spoofed request to a service that replies
                 with something much larger (DNS, NTP, memcached), with
                 the victim's address as the source

  Defences: rate limiting per identity, upstream scrubbing/CDN, SYN
  cookies, connection and body-size limits, and making expensive
  endpoints require authentication.

  ⚠ Application-layer DoS is the one developers cause themselves: an
    endpoint that runs an O(n²) query on unauthenticated input needs no
    botnet to take a service down.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Segmentation, scanning, and detection',
        content: `NETWORK SEGMENTATION — assume a breach and limit its blast radius.

  FLAT NETWORK: one compromised laptop can reach the database, the
  build server, and the backups. Lateral movement is trivial, and this
  is how a phishing email becomes a company-wide ransomware event.

  SEGMENTED: public tier -> app tier -> data tier, each permitted to
  talk only to the next. A compromised web server cannot reach the
  domain controller.

  ZERO TRUST goes further: no implicit trust from network position.
  Every request is authenticated and authorized regardless of origin,
  because "inside the firewall" no longer means anything once VPNs,
  contractors, cloud, and laptops exist.

RECONNAISSANCE (what an attacker does first, and what you should
run against your own estate)

  nmap -sV -p- target        service and version discovery
  nmap -sn 10.0.0.0/24       host discovery
  Passive: certificate transparency logs, DNS records, Shodan, and
  job postings — all reveal infrastructure without touching it.

  ⚠ Scan only systems you own or have WRITTEN authorization to test.
    Unauthorized scanning is unlawful in many jurisdictions.

DETECTION AND RESPONSE
  IDS  detects and alerts (Snort, Suricata, Zeek)
  IPS  detects and blocks inline
  SIEM aggregates logs and correlates across sources (Splunk, ELK)
  EDR  endpoint behaviour monitoring

  Signature-based detection catches known attacks and misses novel ones.
  Anomaly-based detection catches novelty and produces false positives.
  Real programmes use both, and the hard part is tuning — an alert
  stream nobody can triage is equivalent to no detection at all.

  LOG WHAT MATTERS: authentication successes and failures,
  authorization denials, privilege changes, configuration changes, and
  data exports. Ship logs OFF the host — an attacker's first action is
  usually to clear local logs.`,
      },
      {
        type: 'warning',
        title: '"It is on the internal network" is not a control',
        content: 'Internal networks are routinely reached through phishing, a compromised contractor laptop, a vulnerable IoT device, or an SSRF bug in a public service. Any service that assumes its callers are trustworthy because they are internal is one hop away from being fully exposed. Authenticate internal traffic too.',
      },
      {
        type: 'tip',
        title: 'Defence in depth, stated concretely',
        content: 'Assume every individual control will eventually fail. TLS may be misconfigured, a dependency may be vulnerable, someone will click the link. Layers — segmentation, least privilege, MFA, monitoring, encrypted backups — mean no single failure is catastrophic. Security is measured by what happens after something goes wrong.',
      },
      {
        type: 'keypoints',
        items: [
          'ARP and DNS have no built-in authentication, which is what makes local interception possible.',
          'Properly validated TLS defeats interception for confidentiality and integrity, but leaks metadata.',
          'DoS comes in volumetric, protocol, application, and amplification forms — the application layer is self-inflicted.',
          'Segmentation limits lateral movement; zero trust removes trust based on network position.',
          'Only scan systems you own or have written authorization to test.',
          'Signature detection misses novel attacks; anomaly detection creates noise — use both and tune.',
          'Ship logs off-host, because clearing local logs is a standard attacker action.',
        ],
      },
    ],
    exercises: [
      {
        id: 'cyb-adv-net-ex1',
        title: 'Rate Limit With a Sliding Window',
        description: 'Implement brute-force protection. rateLimit(requests, windowMs, maxRequests) processes { key, time } in chronological order and returns the indexes of requests that should be REJECTED. A request is rejected if the same key already has maxRequests ACCEPTED requests within the preceding windowMs (a request at exactly time - windowMs is outside the window). Rejected requests do not count toward the limit.',
        type: 'coding',
        starterCode: `function rateLimit(requests, windowMs, maxRequests) {
  // per key, keep accepted timestamps inside the window; reject over the cap
}`,
        solution: `function rateLimit(requests, windowMs, maxRequests) {
  const accepted = new Map();
  const rejected = [];

  requests.forEach((req, i) => {
    const history = accepted.get(req.key) ?? [];
    const inWindow = history.filter(t => t > req.time - windowMs);
    if (inWindow.length >= maxRequests) {
      rejected.push(i);
    } else {
      inWindow.push(req.time);
    }
    accepted.set(req.key, inWindow);
  });
  return rejected;
}`,
        testCases: [
          {
            input: [[
              { key: 'ip1', time: 0 },
              { key: 'ip1', time: 100 },
              { key: 'ip1', time: 200 },
            ], 1000, 2],
            expected: [2],
            label: 'Third request in the window is rejected',
          },
          {
            input: [[
              { key: 'ip1', time: 0 },
              { key: 'ip2', time: 100 },
              { key: 'ip1', time: 200 },
            ], 1000, 2],
            expected: [],
            label: 'Limits are per key',
          },
          {
            input: [[
              { key: 'ip1', time: 0 },
              { key: 'ip1', time: 100 },
              { key: 'ip1', time: 2000 },
            ], 1000, 2],
            expected: [],
            label: 'Old entries fall out of the window',
          },
          { input: [[], 1000, 2], expected: [], label: 'No requests' },
        ],
        hints: [
          'Track accepted timestamps per key in a Map.',
          'Filter to those strictly greater than time - windowMs.',
          'A rejected request must not be recorded, or one burst locks the key out forever.',
        ],
      },
      {
        id: 'cyb-adv-net-ex2',
        title: 'Enforce Network Segmentation',
        description: 'Validate a segmentation policy. isAllowedFlow(from, to, policy) takes zone names and a policy object mapping a zone to the array of zones it may initiate connections to. Return true only if policy[from] exists and includes the target zone. A zone may always talk to itself, even if the policy omits it. Unknown source zones return false.',
        type: 'coding',
        starterCode: `function isAllowedFlow(from, to, policy) {
  // same zone -> allowed; otherwise policy[from] must include the target
}`,
        solution: `function isAllowedFlow(from, to, policy) {
  if (from === to) return true;
  const allowed = policy[from];
  if (!Array.isArray(allowed)) return false;
  return allowed.includes(to);
}`,
        testCases: [
          {
            input: ['web', 'app', { web: ['app'], app: ['data'] }],
            expected: true,
            label: 'Permitted tier-to-tier flow',
          },
          {
            input: ['web', 'data', { web: ['app'], app: ['data'] }],
            expected: false,
            label: 'Web cannot reach the database directly',
          },
          {
            input: ['app', 'app', { web: ['app'] }],
            expected: true,
            label: 'Same zone always allowed',
          },
          {
            input: ['guest', 'app', { web: ['app'] }],
            expected: false,
            label: 'Unknown zone denied by default',
          },
        ],
        hints: [
          'Handle the same-zone case before consulting the policy.',
          'Guard that policy[from] is actually an array.',
          'Default deny is the whole point of segmentation.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why does ARP spoofing work at all?',
        options: [
          'ARP uses weak encryption',
          'ARP has no authentication — any host can claim any IP address maps to its MAC address, and others accept it',
          'It exploits a bug in modern switches',
          'It requires administrator access on the target',
        ],
        correct: 1,
        explanation: 'ARP was designed for trusted networks and includes no way to verify a claim. Any host on the segment can assert ownership of the gateway\'s address. Switch-level protections help, but the durable defence is TLS: intercepted traffic the attacker cannot read or modify is of limited value.',
      },
      {
        question: 'Which denial-of-service type do developers most often introduce themselves?',
        options: [
          'Volumetric flooding',
          'Application-layer — an unauthenticated endpoint that triggers expensive work, so a handful of requests can exhaust the service',
          'DNS amplification',
          'SYN flooding',
        ],
        correct: 1,
        explanation: 'Volumetric and amplification attacks need attacker infrastructure. An unauthenticated search that runs an unindexed query, or an export endpoint that materialises a huge result, can be taken down from a laptop. Require authentication for expensive operations, paginate, and enforce timeouts.',
      },
      {
        type: 'fill_blank',
        question: 'Splitting a network into tiers that may only talk to the next one is called [BLANK], and it limits lateral movement after a breach. A [BLANK] trust model removes any implicit trust based on network position.',
        blanks: ['segmentation', 'zero'],
        explanation: 'On a flat network one compromised endpoint can reach everything, which is how a single phishing click becomes an organisation-wide incident. Zero trust authenticates and authorizes every request regardless of origin, which reflects the reality of cloud, remote work, and contractors.',
      },
      {
        question: 'Why should logs be shipped to a separate system rather than kept only on the host?',
        options: [
          'To save disk space',
          'Clearing local logs is a standard attacker action — off-host copies preserve the evidence needed to detect and investigate an intrusion',
          'Because local logs are unencrypted',
          'To improve application performance',
        ],
        correct: 1,
        explanation: 'An attacker with host access will remove traces of their activity. Centralised, append-only log storage means the record survives compromise of the machine that produced it — without it, you may be unable to determine what happened or what was accessed.',
      },
    ],
  },

  // ── 3. MEMORY SAFETY ───────────────────────────────────────────────────────
  {
    id: 'cyb-adv-memory-safety',
    title: 'Memory Safety & Binary Exploitation',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Memory-safety bugs have caused roughly two-thirds of the severe vulnerabilities in large C and C++ codebases for decades, according to published analyses from Microsoft and Google. Understanding how they arise — and why an entire industry is moving to memory-safe languages — is core security knowledge even if you never write C.',
      },
      {
        type: 'code',
        language: 'c',
        title: 'The bug classes',
        content: `// BUFFER OVERFLOW — write past the end of an allocation
void vulnerable(char *input) {
    char buffer[64];
    strcpy(buffer, input);        // ✗ no bound. 100 bytes overwrites
}                                 //   saved registers and the return address

// ✓ bounded, and always terminate
void safe(const char *input) {
    char buffer[64];
    strncpy(buffer, input, sizeof(buffer) - 1);
    buffer[sizeof(buffer) - 1] = '\\0';
}

// USE-AFTER-FREE — the pointer outlives the allocation
free(ptr);
ptr->field = 5;                   // ✗ that memory may now hold something else
free(ptr); ptr = NULL;            // ✓ nulling prevents accidental reuse
                                  //   and makes double-free a no-op

// INTEGER OVERFLOW leading to an undersized allocation
int size = count * sizeof(item);  // ✗ count = 2^30 wraps to a small value
char *buf = malloc(size);         //   tiny buffer, then a large write
// ✓ check for overflow before multiplying, or use calloc(count, size)

// OFF-BY-ONE
for (int i = 0; i <= len; i++)    // ✗ writes one past the end
    buffer[i] = data[i];

// FORMAT STRING
printf(user_input);               // ✗ "%x%x%n" can read AND write memory
printf("%s", user_input);         // ✓ input is data, not a format

// ⚠ THE PATTERN: C does not track how large an allocation is or whether
//   it is still valid. Every bound and lifetime is the programmer's
//   responsibility, enforced by nothing.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Exploitation, mitigations, and the arms race',
        content: `HOW A STACK OVERFLOW BECOMES CODE EXECUTION

  A stack frame holds, roughly:
    [ local buffer ][ saved frame pointer ][ RETURN ADDRESS ]
  Overflowing the buffer far enough overwrites the return address, so
  when the function returns, execution continues wherever the attacker
  chose.

MITIGATIONS, and what each actually stops

  STACK CANARY   a random value placed before the return address and
                 checked on return. A linear overflow corrupts it and
                 the program aborts.
                 Bypassed by: leaking the canary, or writing
                 non-linearly to skip over it.

  NX / DEP       memory is writable OR executable, never both. Injected
                 shellcode on the stack cannot run.
                 Bypassed by: ROP — instead of injecting code, chain
                 together small existing instruction sequences
                 ("gadgets") already present in the binary. Every gadget
                 ends in a "ret", so the attacker builds a program from
                 fragments of yours.

  ASLR           randomize base addresses each run, so gadget and
                 library addresses are unpredictable.
                 Bypassed by: an information leak that discloses one
                 address (which reveals the whole module's base), or
                 brute force on 32-bit where entropy is low.
                 ⚠ Requires PIE — a non-PIE binary has a fixed base
                   regardless of ASLR.

  RELRO          make the relocation table read-only so GOT entries
                 cannot be overwritten to hijack function calls.

  CFI            control-flow integrity: verify that indirect jumps and
                 returns land only on legitimate targets.

  None of these fix the underlying bug. Each raises exploitation cost,
  and together they raise it a great deal — which is why modern exploits
  usually chain several distinct bugs.

THE REAL FIX: MEMORY-SAFE LANGUAGES
  Rust enforces ownership and bounds at compile time, giving C-level
  performance without this bug class. Go, Java, C#, and Python are safe
  by virtue of bounds checking and garbage collection.
  Both the US CISA and the NSA have publicly recommended migrating away
  from memory-unsafe languages for new development. For existing C/C++:
  compile with sanitizers (ASan, UBSan) in CI and fuzz continuously —
  fuzzing finds memory bugs extremely effectively.`,
      },
      {
        type: 'warning',
        title: 'Mitigations raise cost; they do not remove the bug',
        content: 'ASLR, NX, and canaries make exploitation harder and less reliable, but the vulnerability remains and determined attackers chain bypasses. Treat them as damage limitation, not as a reason to leave a known memory-safety bug unfixed.',
      },
      {
        type: 'tip',
        title: 'Fuzzing is the highest-return security testing for native code',
        content: 'A coverage-guided fuzzer (AFL++, libFuzzer) generates millions of malformed inputs and mutates toward new code paths. Combined with AddressSanitizer it finds overflows and use-after-free automatically. Running it continuously in CI catches this entire class before release, at almost no ongoing human cost.',
      },
      {
        type: 'keypoints',
        items: [
          'Memory-safety bugs account for around two-thirds of severe vulnerabilities in large C/C++ codebases.',
          'Core classes: buffer overflow, use-after-free, integer overflow, off-by-one, format string.',
          'Overwriting a saved return address is how a stack overflow becomes code execution.',
          'Canaries detect linear overflows; NX blocks injected code; ASLR randomizes addresses; RELRO protects the GOT.',
          'ROP defeats NX by chaining existing instruction sequences instead of injecting new code.',
          'ASLR needs PIE, and a single address leak can defeat it.',
          'Memory-safe languages eliminate the class; sanitizers plus fuzzing are the answer for existing C/C++.',
        ],
      },
    ],
    exercises: [
      {
        id: 'cyb-adv-mem-ex1',
        title: 'Detect a Buffer Overflow Before It Happens',
        description: 'Implement a bounds check. checkWrite(bufferSize, writeOffset, writeLength) returns "ok" when the whole write fits, "overflow" when it would write past the end, "underflow" when writeOffset is negative, and "invalid" when writeLength is negative or bufferSize is negative. Check invalid first, then underflow, then overflow.',
        type: 'coding',
        starterCode: `function checkWrite(bufferSize, writeOffset, writeLength) {
  // invalid -> underflow -> overflow -> ok
}`,
        solution: `function checkWrite(bufferSize, writeOffset, writeLength) {
  if (writeLength < 0 || bufferSize < 0) return 'invalid';
  if (writeOffset < 0) return 'underflow';
  if (writeOffset + writeLength > bufferSize) return 'overflow';
  return 'ok';
}`,
        testCases: [
          { input: [64, 0, 64], expected: 'ok', label: 'Exactly fills the buffer' },
          { input: [64, 0, 65], expected: 'overflow', label: 'One byte too many' },
          { input: [64, 60, 10], expected: 'overflow', label: 'Offset plus length exceeds the end' },
          { input: [64, -1, 10], expected: 'underflow', label: 'Negative offset' },
          { input: [64, 0, -5], expected: 'invalid', label: 'Negative length' },
          { input: [64, 63, 1], expected: 'ok', label: 'Last valid byte' },
        ],
        hints: [
          'The boundary is offset + length > size, not >=.',
          'Check the invalid cases before the range comparisons.',
          'Test 6 writing to index 63 in a 64-byte buffer is legal — off-by-one errors live here.',
        ],
      },
      {
        id: 'cyb-adv-mem-ex2',
        title: 'Track Allocation Lifetimes',
        description: 'Catch use-after-free and double-free. auditMemory(ops) processes ["alloc", id], ["free", id], and ["use", id], returning an array of error strings in order: "double free: <id>" when freeing an already-freed id, "use after free: <id>" when using a freed id, "use of unallocated: <id>" when using an id never allocated, and "free of unallocated: <id>" when freeing one never allocated. Re-allocating a freed id makes it valid again.',
        type: 'coding',
        starterCode: `function auditMemory(ops) {
  // track each id as unallocated / allocated / freed
}`,
        solution: `function auditMemory(ops) {
  const state = new Map();   // id -> 'allocated' | 'freed'
  const errors = [];

  for (const [op, id] of ops) {
    const current = state.get(id);
    if (op === 'alloc') {
      state.set(id, 'allocated');
    } else if (op === 'free') {
      if (current === 'freed') errors.push(\`double free: \${id}\`);
      else if (current === undefined) errors.push(\`free of unallocated: \${id}\`);
      else state.set(id, 'freed');
    } else if (op === 'use') {
      if (current === 'freed') errors.push(\`use after free: \${id}\`);
      else if (current === undefined) errors.push(\`use of unallocated: \${id}\`);
    }
  }
  return errors;
}`,
        testCases: [
          {
            input: [[['alloc', 'p'], ['free', 'p'], ['use', 'p']]],
            expected: ['use after free: p'],
            label: 'Classic use-after-free',
          },
          {
            input: [[['alloc', 'p'], ['free', 'p'], ['free', 'p']]],
            expected: ['double free: p'],
            label: 'Double free',
          },
          {
            input: [[['alloc', 'p'], ['use', 'p'], ['free', 'p']]],
            expected: [],
            label: 'Correct lifetime',
          },
          {
            input: [[['alloc', 'p'], ['free', 'p'], ['alloc', 'p'], ['use', 'p']]],
            expected: [],
            label: 'Re-allocation makes it valid again',
          },
          {
            input: [[['use', 'q'], ['free', 'q']]],
            expected: ['use of unallocated: q', 'free of unallocated: q'],
            label: 'Never allocated',
          },
        ],
        hints: [
          'A Map from id to its current state is enough.',
          'Distinguish undefined (never allocated) from "freed".',
          'This is essentially what AddressSanitizer does at runtime.',
        ],
      },
    ],
    quiz: [
      {
        question: 'NX/DEP prevents injected shellcode from executing. How do attackers get around it?',
        options: [
          'By disabling NX at runtime',
          'Return-oriented programming — chaining small existing instruction sequences already in the binary, so no new executable code is needed',
          'By using a larger buffer',
          'By targeting the heap instead',
        ],
        correct: 1,
        explanation: 'ROP builds the desired behaviour out of fragments of the program\'s own executable code, each ending in a return instruction. Since the code was already marked executable, NX is satisfied. This is why ASLR matters so much — it makes gadget addresses unpredictable.',
      },
      {
        question: 'Why is a stack canary ineffective against some overflows?',
        options: [
          'Canaries are only enabled in debug builds',
          'They detect linear overflows; an attacker who can write non-contiguously can skip over the canary, or leak its value first',
          'Canaries only protect the heap',
          'They are checked before the write, not after',
        ],
        correct: 1,
        explanation: 'The canary sits between the buffer and the return address, so a sequential overflow must corrupt it. An arbitrary-write primitive can modify the return address without touching the canary, and an information leak lets the attacker rewrite the correct value. It raises cost rather than closing the hole.',
      },
      {
        type: 'fill_blank',
        question: 'A stack overflow becomes code execution by overwriting the saved [BLANK] address. ASLR only randomizes a binary\'s own base address if it is compiled as [BLANK].',
        blanks: ['return', 'PIE'],
        explanation: 'When the function returns, the CPU jumps to whatever address is stored in that slot. Position-Independent Executables can be loaded at a random base; without PIE the main binary sits at a fixed address regardless of ASLR, giving an attacker a reliable source of ROP gadgets.',
      },
      {
        question: 'What is the most effective long-term fix for memory-safety vulnerabilities?',
        options: [
          'Enabling more compiler mitigations',
          'Using memory-safe languages such as Rust or Go, which eliminate the bug class rather than raising exploitation cost',
          'More thorough code review',
          'Running as a non-root user',
        ],
        correct: 1,
        explanation: 'Mitigations make exploitation harder but leave the bugs present, and determined attackers chain bypasses. Memory-safe languages enforce bounds and lifetimes so the class cannot occur — which is why both CISA and the NSA have publicly recommended moving away from memory-unsafe languages for new development.',
      },
    ],
  },

  // ── 4. FORENSICS ───────────────────────────────────────────────────────────
  {
    id: 'cyb-adv-forensics',
    title: 'Digital Forensics & Incident Response',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'When something has already gone wrong, the questions become: what happened, what was accessed, is the attacker still present, and can we prove any of it? Forensics is the discipline of answering those without destroying the evidence you need — and the most common mistake is destroying it in the first ten minutes.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Order of volatility and evidence handling',
        content: `COLLECT IN ORDER OF HOW QUICKLY IT DISAPPEARS:

  1. CPU registers, cache              gone instantly
  2. RAM — running processes, network
     connections, open files,
     encryption keys, injected code    gone on power-off
  3. Network state, ARP cache, routing seconds to minutes
  4. Running processes and temp files  until reboot
  5. Disk                              persists
  6. Remote logs, backups              persists longest

⚠ THE MOST COMMON AND MOST COSTLY MISTAKE: rebooting or shutting down
  a compromised machine. Memory-resident malware, decryption keys, and
  live network connections vanish permanently. Modern intrusions
  frequently leave nothing on disk at all — a reboot can destroy the
  only evidence that existed.

  ISOLATE, do not power off: pull the network cable or move it to a
  quarantine VLAN, then capture memory.

CHAIN OF CUSTODY — required if findings might ever support legal or
disciplinary action:
  • who collected what, when, and from where
  • cryptographic hash of every artefact at collection time
  • every subsequent transfer, with timestamps
  • ANALYSE A COPY. Work on a bit-for-bit image with a write blocker;
    never on the original. Re-hash afterwards to prove nothing changed.

  A single undocumented gap can make otherwise solid evidence
  inadmissible.

WHAT TO CAPTURE
  memory image      full RAM (this is where modern threats live)
  disk image        bit-for-bit, including unallocated space and slack
  network capture   full packet capture if available, plus flow records
  logs              auth, application, EDR, cloud audit trail, DNS
  volatile state    process list, network connections, loaded modules,
                    scheduled tasks, autoruns`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Building the timeline and knowing what to look for',
        content: `THE TIMELINE IS THE DELIVERABLE. Everything else supports it.

  FILESYSTEM TIMESTAMPS (MACB)
    Modified   content changed
    Accessed   read (often disabled for performance — do not assume)
    Changed    metadata changed (permissions, ownership). On Linux this
               is NOT settable by ordinary means, so a mismatch between
               a plausible Modified time and a suspicious Changed time
               is a strong sign of timestamp tampering ("timestomping").
    Birth      created

  ⚠ NORMALISE EVERY TIMESTAMP TO UTC. Correlating a server in UTC with
    a laptop in local time and a cloud log in another zone is how people
    reach confidently wrong conclusions about ordering.

INDICATORS WORTH CHECKING EARLY
  persistence      new scheduled tasks/cron entries, systemd units,
                   registry Run keys, modified startup scripts,
                   new SSH authorized_keys entries
  accounts         newly created users, unexpected group membership,
                   sudoers changes, disabled logging
  network          connections to unfamiliar addresses, long-lived
                   outbound sessions, DNS queries to newly registered
                   domains, beaconing (regular fixed-interval callbacks)
  files            executables in /tmp or user-writable directories,
                   recently modified system binaries, mismatched hashes
  logs             gaps, cleared logs, authentication successes from
                   unusual locations or at unusual hours

LIVING OFF THE LAND: sophisticated intrusions frequently use tools
  already present — PowerShell, WMI, certutil, curl, ssh, scheduled
  tasks — precisely because they blend into normal activity and no
  malicious binary ever touches disk. Detection therefore has to be
  behavioural, not signature-based.

THE INCIDENT RESPONSE CYCLE
  1. PREPARATION   the work that determines whether the rest is possible
  2. IDENTIFICATION is this actually an incident, and what is its scope?
  3. CONTAINMENT   stop the spread — isolate, revoke credentials,
                   block indicators. Short-term first, then durable.
  4. ERADICATION   remove the access, not just the symptom. Rebuild
                   rather than clean where you cannot be certain.
  5. RECOVERY      restore from known-good backups, monitor closely
  6. LESSONS       blameless postmortem with owned actions

  ⚠ CONTAINMENT BEFORE INVESTIGATION. An attacker who notices you
    watching may escalate, exfiltrate faster, or deploy ransomware.
    Balance evidence collection against ongoing harm — and revoke
    credentials, because isolating a machine does not revoke a stolen
    token that works from anywhere.`,
      },
      {
        type: 'warning',
        title: 'Rebuild rather than clean',
        content: 'Once a host has been compromised at any depth, you cannot be confident you have found everything — persistence mechanisms are cheap to plant and easy to hide. Reimage from a known-good source, restore data selectively, and rotate every credential that machine held. "We removed the malware" is not the same as "we removed the attacker".',
      },
      {
        type: 'tip',
        title: 'Preparation is what makes response possible',
        content: 'During an incident you cannot retroactively enable logging, create off-host log storage, or build an asset inventory. Centralised logs with sensible retention, an inventory of what exists and who owns it, tested backups, and a written runbook are decided in advance — and they are the difference between a two-day investigation and a two-month one.',
      },
      {
        type: 'keypoints',
        items: [
          'Collect evidence in order of volatility — memory before disk, and never power off first.',
          'Isolate the network instead of shutting down; memory-resident evidence is destroyed by a reboot.',
          'Maintain chain of custody and analyse a hashed copy, never the original.',
          'The timeline is the deliverable; normalise all timestamps to UTC.',
          'A Changed timestamp inconsistent with Modified suggests timestomping.',
          'Look for persistence, new accounts, beaconing, and log gaps early.',
          'Contain before investigating, revoke credentials, and rebuild rather than clean.',
        ],
      },
    ],
    exercises: [
      {
        id: 'cyb-adv-for-ex1',
        title: 'Order Evidence by Volatility',
        description: 'Implement collection ordering. collectionOrder(sources) takes source names and returns them sorted by RFC 3227 volatility — most volatile first: "registers" (0), "memory" (1), "network_state" (2), "processes" (3), "disk" (4), "backups" (5). Unknown sources sort last (99), preserving their relative input order. Sorting must be stable for equal ranks.',
        type: 'coding',
        starterCode: `function collectionOrder(sources) {
  const RANK = { registers: 0, memory: 1, network_state: 2, processes: 3, disk: 4, backups: 5 };
  // stable sort by rank, unknown -> 99
}`,
        solution: `function collectionOrder(sources) {
  const RANK = { registers: 0, memory: 1, network_state: 2, processes: 3, disk: 4, backups: 5 };
  return sources
    .map((name, i) => ({ name, rank: RANK[name] ?? 99, i }))
    .sort((a, b) => a.rank - b.rank || a.i - b.i)
    .map(x => x.name);
}`,
        testCases: [
          {
            input: [['disk', 'memory', 'backups', 'registers']],
            expected: ['registers', 'memory', 'disk', 'backups'],
            label: 'Most volatile first',
          },
          {
            input: [['disk', 'unknown_thing', 'memory']],
            expected: ['memory', 'disk', 'unknown_thing'],
            label: 'Unknown sources go last',
          },
          {
            input: [['mystery_a', 'mystery_b']],
            expected: ['mystery_a', 'mystery_b'],
            label: 'Equal ranks keep input order',
          },
          { input: [[]], expected: [], label: 'Nothing to collect' },
        ],
        hints: [
          'Keep the original index to make the sort stable.',
          '?? 99 handles unrecognised sources.',
          'Memory before disk is the rule people most often get wrong under pressure.',
        ],
      },
      {
        id: 'cyb-adv-for-ex2',
        title: 'Detect Beaconing in Network Logs',
        description: 'Find command-and-control callbacks. detectBeaconing(connections, tolerance, minCount) takes { dest, time } sorted by time and returns destinations whose intervals between consecutive connections are all within `tolerance` of their mean interval, with at least minCount connections. Return destinations in first-seen order. Regular fixed-interval callbacks are a hallmark of C2 traffic.',
        type: 'coding',
        starterCode: `function detectBeaconing(connections, tolerance, minCount) {
  // group by dest, compute gaps, check every gap is within tolerance of the mean
}`,
        solution: `function detectBeaconing(connections, tolerance, minCount) {
  const byDest = new Map();
  for (const c of connections) {
    if (!byDest.has(c.dest)) byDest.set(c.dest, []);
    byDest.get(c.dest).push(c.time);
  }

  const beacons = [];
  for (const [dest, times] of byDest) {
    if (times.length < minCount) continue;
    const gaps = [];
    for (let i = 1; i < times.length; i++) gaps.push(times[i] - times[i - 1]);
    if (gaps.length === 0) continue;
    const mean = gaps.reduce((s, g) => s + g, 0) / gaps.length;
    if (gaps.every(g => Math.abs(g - mean) <= tolerance)) beacons.push(dest);
  }
  return beacons;
}`,
        testCases: [
          {
            input: [[
              { dest: 'evil.com', time: 0 },
              { dest: 'evil.com', time: 60 },
              { dest: 'evil.com', time: 120 },
              { dest: 'evil.com', time: 180 },
            ], 5, 3],
            expected: ['evil.com'],
            label: 'Perfectly regular 60s callbacks',
          },
          {
            input: [[
              { dest: 'normal.com', time: 0 },
              { dest: 'normal.com', time: 13 },
              { dest: 'normal.com', time: 400 },
              { dest: 'normal.com', time: 405 },
            ], 5, 3],
            expected: [],
            label: 'Irregular human browsing',
          },
          {
            input: [[
              { dest: 'a.com', time: 0 },
              { dest: 'a.com', time: 60 },
            ], 5, 3],
            expected: [],
            label: 'Too few connections to judge',
          },
          { input: [[], 5, 3], expected: [], label: 'No traffic' },
        ],
        hints: [
          'Group timestamps per destination first.',
          'Gaps are the differences between consecutive times.',
          'Every gap must be within tolerance of the mean — one outlier disqualifies it.',
        ],
      },
    ],
    quiz: [
      {
        question: 'A server is confirmed compromised. What should you NOT do first?',
        options: [
          'Isolate it from the network',
          'Shut it down or reboot it — that destroys memory-resident evidence, which is where modern intrusions often live entirely',
          'Capture a memory image',
          'Notify the incident response lead',
        ],
        correct: 1,
        explanation: 'Powering off discards RAM: running processes, network connections, injected code, and encryption keys. Many intrusions are fileless and leave nothing on disk, so a reboot can destroy the only evidence. Isolate the network instead, then capture memory before touching anything else.',
      },
      {
        question: 'Why is regular, fixed-interval outbound traffic to one destination suspicious?',
        options: [
          'It always indicates a misconfigured NTP client',
          'Human and application traffic is bursty and irregular; precise periodicity is characteristic of malware beaconing to a command-and-control server',
          'It means the connection is unencrypted',
          'It only matters if the destination is overseas',
        ],
        correct: 1,
        explanation: 'Implants check in on a schedule for instructions. Legitimate traffic clusters around activity and varies. Detecting periodicity is a standard behavioural technique — which is why more advanced implants add jitter to their intervals specifically to defeat it.',
      },
      {
        type: 'fill_blank',
        question: 'Evidence must be collected in order of [BLANK] — memory before disk. Documenting who handled each artefact and when is called chain of [BLANK], and it is what makes findings defensible.',
        blanks: ['volatility', 'custody'],
        explanation: 'RFC 3227 codifies the ordering: registers, memory, network state, processes, disk, then archived media. Chain of custody plus hashing a bit-for-bit copy and working only on that copy is what allows you to prove the evidence was not altered.',
      },
      {
        question: 'After removing the malware from a compromised host, why is rebuilding usually the right call?',
        options: [
          'Rebuilding is faster than cleaning',
          'You cannot be confident every persistence mechanism was found — reimaging from known-good media and rotating that host\'s credentials removes that uncertainty',
          'Antivirus licences are per-cleanup',
          'It automatically restores deleted files',
        ],
        correct: 1,
        explanation: 'Persistence is cheap to plant in many places — scheduled tasks, services, startup scripts, SSH keys, modified binaries. Proving you found all of them is far harder than reimaging. Note that isolating a host also does not revoke stolen credentials, which keep working from anywhere.',
      },
    ],
  },

  // ── 5. MALWARE ─────────────────────────────────────────────────────────────
  {
    id: 'cyb-adv-malware-analysis',
    title: 'Malware Analysis',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Malware analysis answers what a sample does, how to detect it elsewhere, and what it touched. It is a defensive discipline: the output is detection signatures, indicators of compromise, and a scope assessment for the incident team. Everything here is about analysing samples safely in a controlled lab, never about producing them.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The lab, and the two analysis modes',
        content: `⚠ SET UP THE LAB PROPERLY BEFORE TOUCHING A SAMPLE
  • an isolated virtual machine, snapshot taken before execution
  • host-only or fully disconnected networking; simulate services
    (INetSim, FakeNet) so the sample "reaches" a C2 you control
  • no shared folders, no clipboard sharing, no mounted host drives
  • revert to the snapshot after every run
  ⚠ Some malware detects virtualization and behaves benignly, and some
    specifically targets analysts. Never analyse on a machine you care
    about or on a network you cannot isolate.

STATIC ANALYSIS — examine without executing (safe, but obscurable)
  file / TrID          what is it really? Extension means nothing.
  sha256sum            hash it; check reputation databases
  strings              URLs, IPs, registry keys, error messages,
                       embedded commands. Naive samples reveal
                       everything here.
  PE/ELF headers       compile timestamp, sections, imports
  IMPORT TABLE is the highest-signal artefact: a binary importing
                       CreateRemoteThread, WriteProcessMemory, and
                       VirtualAllocEx is describing process injection
                       before you run anything.
  entropy              a section with entropy near 8.0 is packed or
                       encrypted — normal code sits around 6
  disassembler         Ghidra, IDA, Binary Ninja for the real logic

DYNAMIC ANALYSIS — run it and watch (reveals behaviour, riskier)
  process monitoring   children spawned, injected targets
  file system          files created, modified, deleted
  registry / config    persistence keys, service installation
  network              DNS lookups, connections, exfiltration
  API tracing          the sequence of system calls made
  memory dump          unpacked code, decrypted strings, and keys —
                       often the fastest route past obfuscation, since
                       packed malware must unpack itself in memory to run

  Sandboxes (Cuckoo, Any.run, Joe Sandbox) automate this and produce a
  behavioural report in minutes.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Families, evasion, and what you produce',
        content: `CATEGORIES (a sample is often several at once)
  ransomware   encrypts files, demands payment. Modern variants also
               exfiltrate first ("double extortion"), so backups alone
               no longer neutralise the threat.
  RAT          remote access; full interactive control
  infostealer  harvests credentials, cookies, tokens, wallets
  loader       stage one; fetches and runs the real payload
  rootkit      hides its own presence at OS or kernel level
  worm         self-propagating without user action
  cryptominer  steals compute; often the least damaging but most visible
  wiper        destroys data; the ransom demand is a decoy

EVASION TECHNIQUES you will encounter
  packing/crypting   compress or encrypt the payload; it unpacks in
                     memory at runtime, defeating static string analysis
  anti-VM            check MAC address prefixes, device names, CPU
                     timing, or the number of cores; behave benignly
                     if analysis is suspected
  anti-debug         IsDebuggerPresent, timing checks, exception tricks
  sleep/delay        do nothing for 20 minutes to outlast a sandbox
  living off the land  use PowerShell, WMI, certutil — no malicious
                     binary on disk at all
  process injection  run inside a legitimate signed process
  domain generation  compute C2 domains algorithmically so blocking a
                     fixed list achieves nothing

DELIVERABLES — this is the actual point of the work
  IOCs        hashes, domains, IPs, file paths, registry keys, mutexes
  YARA rules  pattern-match the family across your estate:

    rule Suspicious_Loader {
      strings:
        $a = "SOFTWARE\\\\Microsoft\\\\Windows\\\\CurrentVersion\\\\Run"
        $b = { 6A 40 68 00 30 00 00 }
      condition:
        uint16(0) == 0x5A4D and all of them
    }

  ⚠ IOCs age quickly — hashes change with every rebuild, domains rotate.
    BEHAVIOURAL detections (process injection, mass file rename, LSASS
    access) survive far longer and are what mature programmes invest in.
  MITRE ATT&CK mapping gives a shared vocabulary for describing the
    techniques observed, and shows which detections you are missing.`,
      },
      {
        type: 'warning',
        title: 'Never execute a sample outside an isolated lab',
        content: 'Ransomware encrypts every reachable share, worms propagate across the network, and some samples specifically target analyst tooling. A snapshot-and-revert VM with host-only networking is the minimum. If you cannot guarantee isolation, submit the hash to a reputation service rather than running the file.',
      },
      {
        type: 'tip',
        title: 'Check the imports before anything else',
        content: 'The import table is a summary of what a binary is capable of. `VirtualAllocEx` + `WriteProcessMemory` + `CreateRemoteThread` is process injection. `CryptEncrypt` plus file enumeration suggests ransomware. Thirty seconds reading imports often tells you more than an hour of disassembly, and it costs nothing to check.',
      },
      {
        type: 'keypoints',
        items: [
          'Analyse only in an isolated, snapshotted VM with simulated network services.',
          'Static analysis is safe but defeated by packing; dynamic analysis reveals behaviour but must be contained.',
          'High section entropy indicates packing or encryption.',
          'The import table reveals capability before any execution.',
          'Memory dumps often defeat obfuscation, since packed code must unpack itself to run.',
          'Evasion: anti-VM, anti-debug, long sleeps, living off the land, and domain generation.',
          'Hash and domain IOCs age quickly; behavioural detections last far longer.',
        ],
      },
    ],
    exercises: [
      {
        id: 'cyb-adv-mal-ex1',
        title: 'Flag Packed Binaries by Entropy',
        description: 'Detect packing. analyzeSections(sections, threshold) takes { name, entropy } and returns { packed, suspicious } — packed is true if ANY section entropy exceeds threshold, and suspicious lists the names of those sections in input order. Normal compiled code sits around 6.0; packed or encrypted data approaches 8.0.',
        type: 'coding',
        starterCode: `function analyzeSections(sections, threshold) {
  // any section above threshold -> packed; collect their names
}`,
        solution: `function analyzeSections(sections, threshold) {
  const suspicious = sections.filter(s => s.entropy > threshold).map(s => s.name);
  return { packed: suspicious.length > 0, suspicious };
}`,
        testCases: [
          {
            input: [[{ name: '.text', entropy: 6.1 }, { name: '.data', entropy: 7.9 }], 7.5],
            expected: { packed: true, suspicious: ['.data'] },
            label: 'High-entropy section indicates packing',
          },
          {
            input: [[{ name: '.text', entropy: 6.2 }, { name: '.rdata', entropy: 5.1 }], 7.5],
            expected: { packed: false, suspicious: [] },
            label: 'Ordinary compiled code',
          },
          {
            input: [[{ name: 'UPX0', entropy: 7.99 }, { name: 'UPX1', entropy: 7.98 }], 7.5],
            expected: { packed: true, suspicious: ['UPX0', 'UPX1'] },
            label: 'UPX-packed binary',
          },
          { input: [[], 7.5], expected: { packed: false, suspicious: [] }, label: 'No sections' },
        ],
        hints: [
          'filter then map gives the names in one pass.',
          'packed is simply whether the list is non-empty.',
          'Strictly greater than the threshold.',
        ],
      },
      {
        id: 'cyb-adv-mal-ex2',
        title: 'Infer Capability From Imports',
        description: 'Read a binary\'s intent from its import table. classifyImports(imports) returns an array of capability strings, in this order: "process_injection" if the imports include ALL of VirtualAllocEx, WriteProcessMemory, and CreateRemoteThread; "persistence" if they include RegSetValueEx; "network" if they include any of InternetOpen, WSAConnect, or socket; "crypto" if they include CryptEncrypt. Return [] when nothing matches.',
        type: 'coding',
        starterCode: `function classifyImports(imports) {
  // process_injection -> persistence -> network -> crypto
}`,
        solution: `function classifyImports(imports) {
  const has = (name) => imports.includes(name);
  const capabilities = [];

  if (has('VirtualAllocEx') && has('WriteProcessMemory') && has('CreateRemoteThread')) {
    capabilities.push('process_injection');
  }
  if (has('RegSetValueEx')) capabilities.push('persistence');
  if (has('InternetOpen') || has('WSAConnect') || has('socket')) capabilities.push('network');
  if (has('CryptEncrypt')) capabilities.push('crypto');

  return capabilities;
}`,
        testCases: [
          {
            input: [['VirtualAllocEx', 'WriteProcessMemory', 'CreateRemoteThread']],
            expected: ['process_injection'],
            label: 'The classic injection trio',
          },
          {
            input: [['VirtualAllocEx', 'WriteProcessMemory']],
            expected: [],
            label: 'Incomplete set — not conclusive',
          },
          {
            input: [['RegSetValueEx', 'CryptEncrypt', 'socket']],
            expected: ['persistence', 'network', 'crypto'],
            label: 'Ransomware-shaped capability set',
          },
          { input: [['printf', 'malloc']], expected: [], label: 'Nothing notable' },
        ],
        hints: [
          'Injection requires ALL three functions — use &&.',
          'Network uses OR across three alternatives.',
          'Push in the stated order so output is deterministic.',
        ],
      },
    ],
    quiz: [
      {
        question: 'A binary section reports entropy of 7.95. What does that suggest?',
        options: [
          'The file is corrupted',
          'The section is packed, compressed, or encrypted — normal compiled code sits around 6.0, so near-8.0 means the real payload is hidden until runtime',
          'It contains only text strings',
          'It was compiled with optimisations',
        ],
        correct: 1,
        explanation: 'Entropy measures randomness on a 0-8 scale. Compressed and encrypted data approaches maximum entropy. It is not proof of malice — legitimate software uses packers too — but it means static string analysis will find nothing, and you should look at a memory dump after the sample unpacks itself.',
      },
      {
        question: 'Why do mature detection programmes prefer behavioural rules over hash-based IOCs?',
        options: [
          'Hashes are computationally expensive to check',
          'A hash changes with every rebuild and domains rotate constantly, whereas behaviour like process injection or mass file encryption stays constant across variants',
          'Behavioural rules produce fewer false positives',
          'Hashes cannot be shared between organisations',
        ],
        correct: 1,
        explanation: 'Recompiling a sample or flipping one byte produces a new hash, and infrastructure is cheap to rotate. The underlying technique is what the attacker actually depends on, so detecting LSASS access or mass file renaming catches families that have never been seen before.',
      },
      {
        type: 'fill_blank',
        question: 'Reading a binary\'s [BLANK] table reveals its capabilities without executing it. Malware that runs for 20 minutes doing nothing is attempting to outlast a [BLANK].',
        blanks: ['import', 'sandbox'],
        explanation: 'Imports declare which system functions a binary calls, which describes what it can do. Automated sandboxes observe for a limited window, so extended sleeps, waiting for user interaction, or requiring a specific date are common evasion techniques.',
      },
      {
        question: 'What is the minimum safe setup for running an unknown sample?',
        options: [
          'A separate user account on your workstation',
          'An isolated VM with a pre-execution snapshot, host-only or simulated networking, and no shared folders — reverted after every run',
          'A container on your laptop',
          'Any machine with antivirus installed',
        ],
        correct: 1,
        explanation: 'Ransomware encrypts every reachable share and worms spread across networks, so a separate account or container on a connected host is not isolation. Snapshot-and-revert lets you run repeatedly from a known state, and simulated network services let you observe C2 behaviour without giving the sample real connectivity.',
      },
    ],
  },

  // ── 6. CLOUD & IDENTITY ────────────────────────────────────────────────────
  {
    id: 'cyb-adv-cloud-identity',
    title: 'Cloud & Identity Security',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Attacks have moved from the network perimeter to identity. There is no firewall in front of a stolen API key or a valid session token, and the overwhelming majority of cloud incidents are misconfiguration or credential compromise rather than provider failure. Identity is now the control plane.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'How cloud accounts actually get compromised',
        content: `IN ROUGH ORDER OF FREQUENCY:

  1. EXPOSED CREDENTIALS
     A key in a public repo, a CI log, a Docker layer, a Postman
     export, or a screenshot. Public repositories are scanned by bots
     within seconds of a push.

  2. OVERLY PERMISSIVE PUBLIC RESOURCES
     Public object storage buckets, databases bound to 0.0.0.0/0,
     management interfaces exposed to the internet. Internet-wide
     scanning finds these continuously.

  3. EXCESSIVE PERMISSIONS
     A compromised low-value service has Action:* Resource:*, so a
     minor foothold becomes full account control.
     ⚠ Watch for PRIVILEGE ESCALATION PATHS: iam:PassRole,
       iam:CreatePolicyVersion, or lambda:UpdateFunctionCode let an
       identity grant ITSELF more privilege. Automated tools
       (Pacu, ScoutSuite, Prowler) enumerate these.

  4. SSRF REACHING THE METADATA SERVICE
     A request-forgery bug in an application fetches
     http://169.254.169.254/... and retrieves the instance role's
     temporary credentials. IMDSv2 requires a PUT-obtained token,
     which defeats simple SSRF — enforce it.

  5. IDENTITY ATTACKS
     credential stuffing   reused passwords from other breaches
     phishing / AiTM       a proxy captures the session token AFTER
                           successful MFA, so MFA alone is not enough
     MFA fatigue           repeated push prompts until someone approves
     token theft           stolen session cookies bypass authentication
                           entirely
     OAuth consent phishing  a malicious app requests broad scopes and
                           the user grants them

DEFENCES THAT MATTER MOST
  • phishing-resistant MFA (FIDO2/WebAuthn) — origin-bound, so an
    attacker-controlled proxy cannot replay it. This defeats AiTM.
  • short-lived credentials and roles instead of static keys
  • OIDC federation for CI, so no long-lived key exists to leak
  • conditional access: device posture, location, and risk signals
  • token binding, plus revocation on anomaly
  • separate accounts per environment, with a hard prod boundary`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Detection, containment, and hardening',
        content: `LOG THE CONTROL PLANE. In cloud, the API is the attack surface.
  CloudTrail / Cloud Audit Logs / Azure Activity Log record every
  API call. Send them to a SEPARATE, append-only account or project —
  an attacker with account access will otherwise disable or delete them.

HIGH-SIGNAL DETECTIONS
  • logging disabled or deleted (almost always malicious)
  • a new IAM user, access key, or role trust policy change
  • ConsoleLogin without MFA, or from an unusual location/ASN
  • mass object download or a sudden egress spike (exfiltration)
  • security group opened to 0.0.0.0/0
  • resources created in an unused region — a common home for
    cryptomining because nobody looks there
  • GetSecretValue or KMS Decrypt at unusual volume
  • a role assumed from an unfamiliar account

CONTAINING A CREDENTIAL COMPROMISE — in this order:
  1. REVOKE. Deactivate the key or attach an explicit deny policy.
     ⚠ Deleting an IAM user does NOT invalidate temporary STS tokens
       already issued from it. Revoke sessions explicitly (an
       AWSRevokeOlderSessions-style policy) or they remain valid until
       expiry — a very commonly missed step.
  2. PRESERVE the audit trail before anything is cleaned up.
  3. SCOPE. What did that identity have access to, and what did it
     actually touch? The audit log answers both.
  4. ROTATE everything the identity could reach, not just the one key.
  5. HUNT for persistence: new users, keys, roles, trust policies,
     Lambda functions, and scheduled tasks created during the window.

PREVENTIVE HARDENING
  • block public access at the account level, not per bucket
  • enforce encryption in transit and at rest
  • service control policies to make dangerous actions impossible
    even for administrators
  • infrastructure as code with policy-as-code checks in CI
    (Checkov, tfsec) so misconfiguration is caught before deployment
  • regular automated posture assessment
  • immutable, cross-account backups — ransomware targets reachable
    backups first`,
      },
      {
        type: 'warning',
        title: 'MFA does not stop adversary-in-the-middle phishing',
        content: 'A proxy page relays the login in real time: the user authenticates legitimately, completes MFA, and the attacker captures the resulting session token. Push and TOTP codes are both replayable this way. FIDO2/WebAuthn is bound to the origin, so it simply does not produce a valid response for the attacker\'s domain — which is why it is the meaningful upgrade.',
      },
      {
        type: 'tip',
        title: 'Deleting the user does not kill the session',
        content: 'Temporary credentials issued by an identity keep working until they expire, even after the identity is deleted. Containment must explicitly revoke active sessions as well as the long-lived credential — otherwise an attacker retains access for hours while everyone believes the incident is closed.',
      },
      {
        type: 'keypoints',
        items: [
          'Most cloud incidents are exposed credentials, public resources, or excessive permissions — not provider failures.',
          'Watch for IAM privilege-escalation paths such as PassRole and CreatePolicyVersion.',
          'SSRF plus the metadata service yields cloud credentials — enforce IMDSv2.',
          'MFA can be defeated by adversary-in-the-middle proxies; FIDO2/WebAuthn is origin-bound and resists it.',
          'Send audit logs to a separate append-only account — attackers disable logging first.',
          'Revoking a credential does not invalidate already-issued temporary sessions.',
          'Policy-as-code in CI catches misconfiguration before it reaches production.',
        ],
      },
    ],
    exercises: [
      {
        id: 'cyb-adv-cloud-ex1',
        title: 'Find IAM Privilege Escalation Paths',
        description: 'Detect self-elevation risk. findEscalationPaths(permissions) takes an array of IAM action strings and returns matching escalation techniques in this order: "pass_role" if it includes "iam:PassRole" AND any of "lambda:CreateFunction" or "ec2:RunInstances"; "policy_version" if it includes "iam:CreatePolicyVersion"; "attach_policy" if it includes "iam:AttachUserPolicy"; "update_lambda" if it includes "lambda:UpdateFunctionCode". Return [] when none apply.',
        type: 'coding',
        starterCode: `function findEscalationPaths(permissions) {
  // pass_role (needs a pairing) -> policy_version -> attach_policy -> update_lambda
}`,
        solution: `function findEscalationPaths(permissions) {
  const has = (p) => permissions.includes(p);
  const paths = [];

  if (has('iam:PassRole') && (has('lambda:CreateFunction') || has('ec2:RunInstances'))) {
    paths.push('pass_role');
  }
  if (has('iam:CreatePolicyVersion')) paths.push('policy_version');
  if (has('iam:AttachUserPolicy')) paths.push('attach_policy');
  if (has('lambda:UpdateFunctionCode')) paths.push('update_lambda');

  return paths;
}`,
        testCases: [
          {
            input: [['iam:PassRole', 'lambda:CreateFunction']],
            expected: ['pass_role'],
            label: 'PassRole plus a compute service is escalation',
          },
          {
            input: [['iam:PassRole']],
            expected: [],
            label: 'PassRole alone is not sufficient',
          },
          {
            input: [['iam:CreatePolicyVersion', 'iam:AttachUserPolicy']],
            expected: ['policy_version', 'attach_policy'],
            label: 'Two independent paths',
          },
          { input: [['s3:GetObject']], expected: [], label: 'Ordinary read permission' },
        ],
        hints: [
          'pass_role needs a pairing — PassRole by itself cannot run anything.',
          'The other three are single-permission checks.',
          'Order the pushes exactly as specified.',
        ],
      },
      {
        id: 'cyb-adv-cloud-ex2',
        title: 'Score Suspicious Cloud API Activity',
        description: 'Prioritise audit-log events. scoreEvents(events) takes { name, mfa, region, sourceIp } and returns { score, reasons } summed across all events, with reasons in event order: logging disabled ("StopLogging" or "DeleteTrail") adds 50 and "logging tampered"; "CreateAccessKey" adds 20 and "new access key"; a "ConsoleLogin" with mfa false adds 30 and "login without MFA"; region "ap-south-2" adds 15 and "unusual region". An event may contribute at most one reason, checked in that order.',
        type: 'coding',
        starterCode: `function scoreEvents(events) {
  // logging tampered (50) -> new access key (20) -> no MFA (30) -> unusual region (15)
}`,
        solution: `function scoreEvents(events) {
  let score = 0;
  const reasons = [];

  for (const e of events) {
    if (e.name === 'StopLogging' || e.name === 'DeleteTrail') {
      score += 50;
      reasons.push('logging tampered');
    } else if (e.name === 'CreateAccessKey') {
      score += 20;
      reasons.push('new access key');
    } else if (e.name === 'ConsoleLogin' && e.mfa === false) {
      score += 30;
      reasons.push('login without MFA');
    } else if (e.region === 'ap-south-2') {
      score += 15;
      reasons.push('unusual region');
    }
  }
  return { score, reasons };
}`,
        testCases: [
          {
            input: [[{ name: 'StopLogging', mfa: true, region: 'us-east-1', sourceIp: '1.2.3.4' }]],
            expected: { score: 50, reasons: ['logging tampered'] },
            label: 'Disabling logging is the strongest single signal',
          },
          {
            input: [[
              { name: 'ConsoleLogin', mfa: false, region: 'us-east-1', sourceIp: '1.2.3.4' },
              { name: 'CreateAccessKey', mfa: true, region: 'us-east-1', sourceIp: '1.2.3.4' },
            ]],
            expected: { score: 50, reasons: ['login without MFA', 'new access key'] },
            label: 'A classic compromise sequence',
          },
          {
            input: [[{ name: 'RunInstances', mfa: true, region: 'ap-south-2', sourceIp: '1.2.3.4' }]],
            expected: { score: 15, reasons: ['unusual region'] },
            label: 'Resources in an unused region — often cryptomining',
          },
          { input: [[]], expected: { score: 0, reasons: [] }, label: 'No events' },
        ],
        hints: [
          'else-if means each event contributes at most one reason.',
          'Check explicitly for mfa === false, since undefined is not the same as false.',
          'Accumulate score and reasons together in one pass.',
        ],
      },
    ],
    quiz: [
      {
        question: 'A user completes MFA on what turns out to be a phishing page, and the attacker gains access. How?',
        options: [
          'The MFA code was guessed',
          'An adversary-in-the-middle proxy relayed the login in real time and captured the resulting session token — push and TOTP codes are replayable this way',
          'MFA was not actually enabled',
          'The attacker had the user\'s password already, which is sufficient',
        ],
        correct: 1,
        explanation: 'The proxy forwards each step to the real site, so authentication genuinely succeeds — and the attacker keeps the session cookie, which needs no further authentication. FIDO2/WebAuthn defeats this because the response is cryptographically bound to the origin and will not validate for the attacker\'s domain.',
      },
      {
        question: 'You delete a compromised IAM user. Why might the attacker still have access?',
        options: [
          'Deletion takes 24 hours to propagate',
          'Temporary STS credentials already issued from that identity remain valid until they expire — sessions must be revoked explicitly',
          'The user can recreate itself',
          'IAM deletions do not affect the console',
        ],
        correct: 1,
        explanation: 'Temporary credentials are self-contained and validated by signature and expiry, not by looking up the originating user. Containment therefore has two parts: remove the long-lived credential AND explicitly revoke active sessions, or access continues for hours after everyone believes the incident is closed.',
      },
      {
        type: 'fill_blank',
        question: 'An SSRF bug can reach the instance [BLANK] service at 169.254.169.254 to steal role credentials — enforcing IMDSv[BLANK] requires a token obtained via PUT and defeats simple SSRF.',
        blanks: ['metadata', '2'],
        explanation: 'IMDSv1 answers any GET from the instance, so a request-forgery bug retrieves credentials directly. IMDSv2 requires a PUT to obtain a session token first, which a basic SSRF primitive typically cannot perform, and it also sets a low hop limit so containers cannot reach it accidentally.',
      },
      {
        question: 'Why should cloud audit logs be delivered to a separate account?',
        options: [
          'To reduce storage costs',
          'An attacker with account access will disable or delete logging first — a separate, append-only destination preserves the record of what they did',
          'Because logs cannot be queried in the same account',
          'To comply with data residency rules',
        ],
        correct: 1,
        explanation: 'Tampering with logging is one of the earliest actions in a cloud compromise, precisely because it blinds the defender. Cross-account, append-only delivery means the attacker would need to compromise a second account with different credentials to erase the evidence.',
      },
    ],
  },

  // ── 7. SECURE SDLC ─────────────────────────────────────────────────────────
  {
    id: 'cyb-adv-secure-sdlc',
    title: 'Threat Modelling & Secure Development',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Security added at the end is expensive and incomplete. Building it into design and development is cheaper, more effective, and largely mechanical once you know the process. This is the part of security that most working engineers actually need — you are far more likely to prevent vulnerabilities than to investigate them.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Threat modelling with STRIDE',
        content: `FOUR QUESTIONS (Shostack) — the entire method:
  1. What are we building?      draw the data flow
  2. What can go wrong?         apply STRIDE
  3. What are we going to do?   mitigate, accept, transfer, or eliminate
  4. Did we do a good job?      review, and revisit when the design changes

DRAW IT FIRST. Components, data flows, and — critically — TRUST
BOUNDARIES: where data crosses from less trusted to more trusted.
Vulnerabilities cluster on those boundaries.

  [browser] ──┬── TLS ──> [API] ──> [database]
              │            │
        trust boundary     └──> [third-party payments]
                                  trust boundary

STRIDE — one threat category per property it violates:

  SPOOFING        pretending to be someone else
                  → authentication, MFA, mutual TLS
  TAMPERING       modifying data in transit or at rest
                  → integrity checks, signing, TLS, database constraints
  REPUDIATION     denying an action was performed
                  → audit logs, signed receipts, append-only records
  INFORMATION
  DISCLOSURE      exposing data to the wrong party
                  → encryption, access control, careful error messages
  DENIAL OF
  SERVICE         making it unavailable
                  → rate limiting, quotas, timeouts, autoscaling
  ELEVATION OF
  PRIVILEGE       gaining capabilities you should not have
                  → least privilege, authorization on every request,
                    input validation

WORKED EXAMPLE — a file upload feature:
  S  can someone upload as another user?      → authorize the request
  T  can the file be altered after scanning?  → hash on receipt, re-verify
  R  can they deny uploading it?              → log actor, time, hash
  I  can they read others' files?             → object-level authz,
                                                 non-guessable ids
  D  can they exhaust storage or CPU?         → size limits, quotas,
                                                 rate limiting
  E  can an upload become code execution?     → never serve user content
                                                 from your origin, store
                                                 outside the webroot,
                                                 validate content type by
                                                 sniffing not extension

  RISK = LIKELIHOOD × IMPACT. You cannot fix everything; rank and be
  explicit about what you are accepting and why.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Security in the pipeline, and secure defaults',
        content: `SHIFT LEFT — a bug caught in design costs a fraction of one caught in
production, and vastly less than one caught by an attacker.

  DESIGN      threat model
  CODE        secure defaults, code review with a security lens,
              pre-commit secret scanning
  BUILD       SAST (static analysis), dependency and licence scanning,
              SBOM generation
  TEST        DAST (running-application scanning), integration tests for
              authorization, fuzzing where inputs are complex
  DEPLOY      infrastructure policy-as-code, image scanning, signing
  OPERATE     monitoring, alerting, patching, periodic penetration tests

  ⚠ Tool output must be TRIAGED. A scanner reporting 4,000 findings
    that nobody reads is worse than no scanner — it creates the
    appearance of coverage. Fail the build on high-severity findings
    only, and track the rest deliberately.

SECURE DEFAULTS — the highest-leverage engineering choice, because
they protect every developer who was not thinking about security:
  • deny by default; grant explicitly
  • parameterized queries as the only available data-access path
  • an ORM/query builder that makes raw SQL awkward
  • a template engine that escapes by default
  • HTTPS enforced, HSTS enabled, secure cookie flags set centrally
  • a shared library for authorization checks so nobody hand-rolls one
  • strict validation at the boundary, using schemas

  If the safe path is also the easy path, most vulnerabilities never
  get written. This is worth more than any amount of training.

VULNERABILITY MANAGEMENT
  • an intake route: a security.txt file and a monitored contact
  • triage by real exploitability, not just CVSS — a critical CVE in a
    dependency you never call may be irrelevant, while a medium one on
    your login path may not be
  • agreed remediation timelines by severity
  • coordinated disclosure for anything you report to others
  Bug bounty programmes only make sense once you can respond promptly;
  otherwise you accumulate unaddressed reports and reputational risk.`,
      },
      {
        type: 'warning',
        title: 'A scanner nobody triages is worse than none',
        content: 'Thousands of unreviewed findings create a false sense of coverage while the genuine issues sit unread among the noise. Tune aggressively, fail builds only on high-confidence high-severity results, and assign ownership for the remainder. Coverage without triage is theatre.',
      },
      {
        type: 'tip',
        title: 'Threat model on a whiteboard in an hour',
        content: 'It does not require a formal methodology or a specialist. Draw the components and data flows, mark the trust boundaries, walk STRIDE against each boundary, and write down what you will do about each finding. An hour at design time routinely surfaces issues that would otherwise be found in a penetration test months later.',
      },
      {
        type: 'keypoints',
        items: [
          'Threat modelling is four questions: what are we building, what can go wrong, what will we do, did we do it well.',
          'Draw data flows and mark trust boundaries — vulnerabilities cluster there.',
          'STRIDE: spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege.',
          'Risk is likelihood times impact; rank findings and state what you accept.',
          'Shift left: threat model, SAST, dependency scanning, DAST, policy-as-code, then monitoring.',
          'Triage scanner output or it becomes noise that hides real findings.',
          'Secure defaults protect every developer who was not thinking about security.',
        ],
      },
    ],
    exercises: [
      {
        id: 'cyb-adv-sdlc-ex1',
        title: 'Map Threats to STRIDE Categories',
        description: 'Classify findings. classifyThreat(description) returns the STRIDE category based on the first matching keyword group (case-insensitive): "spoofing" for impersonate/pretend/forge identity; "tampering" for modify/alter/corrupt; "repudiation" for deny/disown/no audit; "information_disclosure" for leak/expose/read others; "denial_of_service" for crash/exhaust/flood; "elevation_of_privilege" for admin/escalate/bypass authorization. Anything else returns "unclassified".',
        type: 'coding',
        starterCode: `function classifyThreat(description) {
  // check the six keyword groups in STRIDE order; default unclassified
}`,
        solution: `function classifyThreat(description) {
  const text = description.toLowerCase();
  const GROUPS = [
    ['spoofing', ['impersonate', 'pretend', 'forge identity']],
    ['tampering', ['modify', 'alter', 'corrupt']],
    ['repudiation', ['deny', 'disown', 'no audit']],
    ['information_disclosure', ['leak', 'expose', 'read others']],
    ['denial_of_service', ['crash', 'exhaust', 'flood']],
    ['elevation_of_privilege', ['admin', 'escalate', 'bypass authorization']],
  ];

  for (const [category, keywords] of GROUPS) {
    if (keywords.some(k => text.includes(k))) return category;
  }
  return 'unclassified';
}`,
        testCases: [
          { input: ['User can impersonate another account'], expected: 'spoofing', label: 'Spoofing' },
          { input: ['Attacker can modify the order total'], expected: 'tampering', label: 'Tampering' },
          { input: ['A user can read others files'], expected: 'information_disclosure', label: 'Disclosure' },
          { input: ['Upload can exhaust disk space'], expected: 'denial_of_service', label: 'DoS' },
          { input: ['Normal user reaches the admin panel'], expected: 'elevation_of_privilege', label: 'Elevation' },
          { input: ['The button colour is wrong'], expected: 'unclassified', label: 'Not a threat' },
        ],
        hints: [
          'Lowercase the description once before testing.',
          'Return on the first matching group — order is STRIDE order.',
          '.some() over each keyword list.',
        ],
      },
      {
        id: 'cyb-adv-sdlc-ex2',
        title: 'Prioritise Findings by Real Risk',
        description: 'Triage a scanner report. prioritize(findings) takes { id, severity, exploitable, internetFacing } and returns ids sorted by risk score DESCENDING (ties broken by input order). Score: severity contributes critical 10, high 7, medium 4, low 1 (unknown severity 0); add 5 if exploitable is true; add 3 if internetFacing is true. Only return findings scoring above 5.',
        type: 'coding',
        starterCode: `function prioritize(findings) {
  // score = severityValue + (exploitable ? 5 : 0) + (internetFacing ? 3 : 0)
  // keep score > 5, sort descending, stable on ties
}`,
        solution: `function prioritize(findings) {
  const SEVERITY = { critical: 10, high: 7, medium: 4, low: 1 };

  return findings
    .map((f, i) => ({
      id: f.id,
      score: (SEVERITY[f.severity] ?? 0) + (f.exploitable ? 5 : 0) + (f.internetFacing ? 3 : 0),
      i,
    }))
    .filter(f => f.score > 5)
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .map(f => f.id);
}`,
        testCases: [
          {
            input: [[
              { id: 'a', severity: 'low', exploitable: false, internetFacing: false },
              { id: 'b', severity: 'critical', exploitable: true, internetFacing: true },
              { id: 'c', severity: 'medium', exploitable: true, internetFacing: false },
            ]],
            expected: ['b', 'c'],
            label: 'Low-severity internal finding filtered out',
          },
          {
            input: [[
              { id: 'x', severity: 'high', exploitable: false, internetFacing: false },
              { id: 'y', severity: 'high', exploitable: false, internetFacing: false },
            ]],
            expected: ['x', 'y'],
            label: 'Equal scores keep input order',
          },
          {
            input: [[{ id: 'z', severity: 'critical', exploitable: false, internetFacing: false }]],
            expected: ['z'],
            label: 'Critical alone clears the threshold',
          },
          {
            input: [[{ id: 'q', severity: 'low', exploitable: false, internetFacing: true }]],
            expected: [],
            label: 'Score of 4 is below the threshold',
          },
        ],
        hints: [
          'Keep the original index so ties are stable.',
          'Filter before sorting.',
          'Exploitability matters more than raw severity — that is the point of triage.',
        ],
      },
    ],
    quiz: [
      {
        question: 'In STRIDE, which category does "a normal user can call the admin-only endpoint directly" fall under?',
        options: ['Spoofing', 'Tampering', 'Information disclosure', 'Elevation of privilege'],
        correct: 3,
        explanation: 'The user gains capabilities they should not have — that is elevation of privilege. The mitigation is authorization enforced on every request at the server, never relying on the UI hiding the control. Hiding a button is not access control.',
      },
      {
        question: 'Why are trust boundaries the focus of a threat model?',
        options: [
          'They are where the code is most complex',
          'They are where data crosses from less trusted to more trusted, which is exactly where validation and authorization must happen — and where vulnerabilities cluster',
          'They mark network firewalls',
          'They indicate which team owns each component',
        ],
        correct: 1,
        explanation: 'Inside a trust zone you can make assumptions; crossing a boundary means those assumptions no longer hold. Marking boundaries on the diagram tells you precisely where input validation, authentication, and authorization are required — and where their absence is a finding.',
      },
      {
        type: 'fill_blank',
        question: 'Risk is likelihood multiplied by [BLANK]. Making the safe path the easy path — escaping templates, parameterized-only data access — is called secure [BLANK].',
        blanks: ['impact', 'defaults'],
        explanation: 'Ranking by risk stops you spending equal effort on a theoretical issue and an actively exploitable one. Secure defaults protect every developer regardless of their security knowledge, which scales far better than training or review alone.',
      },
      {
        question: 'A SAST tool reports 4,000 findings and the team ignores it. What is the correct response?',
        options: [
          'Fix all 4,000 before shipping again',
          'Tune it: fail builds only on high-confidence, high-severity findings, triage the rest by real exploitability, and assign ownership — untriaged output is noise that hides genuine issues',
          'Remove the tool entirely',
          'Increase the severity threshold to critical only and ignore everything else permanently',
        ],
        correct: 1,
        explanation: 'An unread report creates the appearance of coverage while real findings sit among the noise. Tuning for signal, gating the build only on what genuinely warrants stopping a release, and tracking the remainder with owners is what turns a scanner into a control rather than theatre.',
      },
    ],
  },
];
