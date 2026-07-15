import type { Topic } from '../../types';

export const webdevTopic: Topic = {
  id: 'webdev',
  title: 'Web Development',
  description: 'Build modern websites and apps with HTML, CSS, JavaScript, and React.',
  icon: '🌐',
  color: 'bg-orange-500/10',
  textColor: 'text-orange-400',
  borderColor: 'border-orange-500/30',
  difficulty: 'Beginner',
  tags: ['HTML', 'CSS', 'JavaScript', 'React'],
  lessons: [
    {
      id: 'web-1',
      title: 'How the Web Works',
      duration: '20 min',
      sections: [
        { type: 'text', content: 'When you type a URL and press Enter, a chain of events involving DNS, TCP/IP, HTTP, and your browser\'s rendering engine happens in milliseconds. Understanding this end-to-end flow is foundational knowledge for every web developer and appears frequently in interviews.' },
        {
          type: 'code', language: 'bash', title: 'Tracing a web request',
          content: `# What happens when you type: https://google.com

# STEP 1: DNS Resolution — domain → IP address
nslookup google.com         # see what IP google.com resolves to
dig google.com              # detailed DNS lookup
# Your computer asks a DNS resolver (e.g. 8.8.8.8) for google.com's IP
# DNS is hierarchical: root → .com TLD → google's nameservers

# STEP 2: TCP Connection (3-way handshake)
# Client → Server: SYN
# Server → Client: SYN-ACK
# Client → Server: ACK  (connection established)

# STEP 3: TLS Handshake (for HTTPS)
# Exchange certificates, agree on encryption, establish secure channel

# STEP 4: HTTP Request
curl -v https://httpbin.org/get    # see raw request/response headers

# STEP 5: Server processes request, sends HTTP Response

# STEP 6: Browser renders HTML, requests assets (CSS, JS, images)
# Browser builds DOM from HTML, CSSOM from CSS, combines → render tree

# HTTP Status Codes — know these cold
# 200 OK, 201 Created
# 301 Moved Permanently, 302 Found (temporary), 304 Not Modified
# 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests
# 500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable`,
        },
        {
          type: 'keypoints', content: '',
          items: [
            'DNS translates domain names to IP addresses — without it, you\'d type IPs into your browser.',
            'TCP provides reliable, ordered delivery via 3-way handshake (SYN/SYN-ACK/ACK).',
            'HTTPS = HTTP + TLS. Never use plain HTTP for anything sensitive.',
            'HTTP is stateless — each request is independent. Cookies/sessions add statefulness.',
            'Status codes: 2xx=success, 3xx=redirect, 4xx=client error, 5xx=server error.',
            'The critical path for page load: DNS → TCP → TLS → HTTP → HTML parse → CSS/JS → render.',
          ],
        },
      ],
      exercises: [
        {
          id: 'web-1-ex1', type: 'coding', title: 'URL Parser',
          description: `Write a function parseURL(url) that breaks a URL into its components.

Return an object with: protocol, host, pathname, search (query string), hash.

Examples:
• parseURL("https://google.com/search?q=js#results")
  → { protocol: "https:", host: "google.com", pathname: "/search", search: "?q=js", hash: "#results" }
• parseURL("http://localhost:3000/api")
  → { protocol: "http:", host: "localhost:3000", pathname: "/api", search: "", hash: "" }`,
          starterCode: `function parseURL(url) {
  // Hint: use the built-in URL constructor!
  // const parsed = new URL(url);
  // Then extract protocol, host, pathname, search, hash
}`,
          solution: `function parseURL(url) {
  const parsed = new URL(url);
  return {
    protocol: parsed.protocol,
    host: parsed.host,
    pathname: parsed.pathname,
    search: parsed.search,
    hash: parsed.hash,
  };
}`,
          testCases: [
            { input: ['https://google.com/search?q=js#results'], expected: { protocol: 'https:', host: 'google.com', pathname: '/search', search: '?q=js', hash: '#results' } },
            { input: ['http://localhost:3000/api'], expected: { protocol: 'http:', host: 'localhost:3000', pathname: '/api', search: '', hash: '' } },
          ],
          hints: ['The built-in URL class parses URLs for you: new URL("https://example.com")', 'Access .protocol, .host, .pathname, .search, .hash properties.'],
        },
        {
          id: 'web-1-ex2', type: 'coding', title: 'HTTP Status Classifier',
          description: `Write a function classifyStatus(code) that classifies an HTTP status code.

Return: "informational", "success", "redirect", "client-error", or "server-error"

Examples:
• classifyStatus(200) → "success"
• classifyStatus(404) → "client-error"
• classifyStatus(500) → "server-error"
• classifyStatus(301) → "redirect"`,
          starterCode: `function classifyStatus(code) {
  // HTTP ranges: 1xx, 2xx, 3xx, 4xx, 5xx
  // Math.floor(code / 100) gives you the range
}`,
          solution: `function classifyStatus(code) {
  const range = Math.floor(code / 100);
  const map = { 1: 'informational', 2: 'success', 3: 'redirect', 4: 'client-error', 5: 'server-error' };
  return map[range] ?? 'unknown';
}`,
          testCases: [
            { input: [200], expected: 'success' },
            { input: [404], expected: 'client-error' },
            { input: [500], expected: 'server-error' },
            { input: [301], expected: 'redirect' },
            { input: [101], expected: 'informational' },
          ],
          hints: ['Math.floor(404 / 100) = 4 — tells you it\'s in the 4xx range.', 'Use an object/map to associate each range number with its name.'],
        },
      ],
      quiz: [
        { question: 'What does a 401 status code mean?', options: ['Not Found', 'Forbidden (no permission)', 'Unauthorized (must authenticate/login)', 'Server Error'], correct: 2, explanation: '401 Unauthorized means the client must authenticate — provide credentials (login). 403 Forbidden means you\'re authenticated but don\'t have permission for this resource.' },
        { question: 'What is DNS\'s job?', options: ['Encrypt web traffic', 'Translate domain names to IP addresses', 'Route TCP packets', 'Store web pages'], correct: 1, explanation: 'DNS (Domain Name System) is a distributed database that maps human-readable domain names (google.com) to IP addresses (142.250.80.46) that computers use to communicate.' },
      ],
    },
    {
      id: 'web-2',
      title: 'HTML — Structure & Semantics',
      duration: '25 min',
      sections: [
        { type: 'text', content: 'HTML defines the structure and meaning of web content. It\'s not just about making things appear on screen — semantic HTML communicates the PURPOSE of content to browsers, screen readers, and search engines. Accessibility (making sites usable for everyone) and SEO (ranking well in search) both depend on proper semantic markup.' },
        {
          type: 'code', language: 'html', title: 'Semantic HTML and forms',
          content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Page description for SEO — 150-160 chars">
  <title>Page Title | Site Name</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>

  <!-- Semantic structure — these communicate PURPOSE -->
  <header>
    <nav aria-label="Main navigation">
      <a href="/">Home</a>
      <a href="/about">About</a>
    </nav>
  </header>

  <main>
    <article>  <!-- self-contained content (blog post, news) -->
      <header>
        <h1>Article Title</h1>
        <time datetime="2024-01-15">January 15, 2024</time>
      </header>
      <section>  <!-- thematic grouping within article -->
        <h2>Section Heading</h2>
        <p>Paragraph text with <strong>bold</strong> and <em>italic</em>.</p>
        <figure>
          <img src="chart.png" alt="Sales chart showing 50% growth in Q4">
          <figcaption>Q4 sales results</figcaption>
        </figure>
      </section>
    </article>

    <aside>  <!-- sidebar content, related to main but not core -->
      <h2>Related Articles</h2>
    </aside>
  </main>

  <footer>
    <address>Contact: <a href="mailto:me@example.com">me@example.com</a></address>
  </footer>

  <!-- FORMS — the most complex HTML element -->
  <form action="/submit" method="POST" novalidate>
    <fieldset>
      <legend>Personal Information</legend>

      <!-- label[for] must match input[id] for accessibility -->
      <label for="name">Full Name <span aria-hidden="true">*</span></label>
      <input type="text" id="name" name="name" required
             autocomplete="name" placeholder="John Doe">

      <label for="email">Email Address</label>
      <input type="email" id="email" name="email" required
             autocomplete="email">

      <label for="dob">Date of Birth</label>
      <input type="date" id="dob" name="dob">

      <label for="role">Role</label>
      <select id="role" name="role">
        <option value="">Choose...</option>
        <option value="dev">Developer</option>
        <option value="designer">Designer</option>
      </select>

      <label for="bio">Bio</label>
      <textarea id="bio" name="bio" rows="4" maxlength="500"></textarea>
    </fieldset>
    <button type="submit">Submit</button>
  </form>
</body>
</html>`,
        },
        { type: 'tip', title: 'Semantic HTML Is Not Optional', content: 'Using <div> for everything is a red flag. Screen readers (used by blind users) rely on semantic elements to understand page structure. Search engines rank pages with proper semantics higher. Interviewers notice semantic HTML. Rule: if you\'re about to write <div class="header">, use <header> instead.' },
        {
          type: 'keypoints', content: '',
          items: [
            'Semantic elements: header, nav, main, article, section, aside, footer — use them.',
            'Every form input must have a <label> with matching [for]/[id] — critical for accessibility.',
            'alt text on images is required — describe the content, not "image of".',
            'Use the correct input types: type="email", type="tel", type="date" — improves mobile UX.',
            'The viewport meta tag is required for responsive design.',
            '<article> = standalone content. <section> = thematic grouping. <aside> = tangentially related.',
          ],
        },
      ],
      exercises: [
        {
          id: 'web-2-ex1', type: 'coding', title: 'HTML Tag Extractor',
          description: `Write a function extractTags(html) that extracts all unique HTML tag names from an HTML string.

Return a sorted array of unique tag names (lowercase, no duplicates, no closing tags).

Examples:
• extractTags("<div><p>Hello</p><span>World</span></div>")
  → ["div", "p", "span"]
• extractTags("<h1>Title</h1><p>Text</p><p>More</p>")
  → ["h1", "p"]`,
          starterCode: `function extractTags(html) {
  // Use a regex to find all opening tags: <tagname ...>
  // Return unique, sorted tag names
}`,
          solution: `function extractTags(html) {
  const matches = html.match(/<([a-zA-Z][a-zA-Z0-9]*)[^>]*>/g) || [];
  const tags = matches.map(m => m.match(/<([a-zA-Z][a-zA-Z0-9]*)/)[1].toLowerCase());
  return [...new Set(tags)].sort();
}`,
          testCases: [
            { input: ['<div><p>Hello</p><span>World</span></div>'], expected: ['div', 'p', 'span'] },
            { input: ['<h1>Title</h1><p>Text</p><p>More</p>'], expected: ['h1', 'p'] },
          ],
          hints: ['Match opening tags with: /<([a-zA-Z][a-zA-Z0-9]*)/g', 'Use Set to deduplicate, then sort alphabetically.'],
        },
        {
          id: 'web-2-ex2', type: 'project', title: 'Build a Personal Profile Page',
          description: 'Build a complete HTML page for your personal profile using only semantic HTML — no CSS yet.',
          hints: [],
          projectSteps: [
            'Create a file index.html in a new folder.',
            'Add the HTML boilerplate (DOCTYPE, html, head, body).',
            'Build a header with your name and navigation links (About, Projects, Contact).',
            'Add a main section with: an h1 heading, a paragraph about yourself, an unordered list of your skills.',
            'Add a footer with your email address using the <address> element.',
            'Validate your HTML at validator.w3.org — fix any errors.',
          ],
        },
      ],
      quiz: [
        { question: 'Why is the alt attribute on <img> elements important?', options: ['It improves image loading speed', 'It provides text for screen readers and when images fail to load', 'It is required for the image to display', 'It sets the image title'], correct: 1, explanation: 'alt text is read by screen readers for visually impaired users, and displays when the image fails to load. It\'s also used by search engines to understand image content. Describe what the image SHOWS, not just "image of".' },
      ],
    },
    {
      id: 'web-3',
      title: 'CSS — Layout & Styling',
      duration: '30 min',
      sections: [
        { type: 'text', content: 'CSS controls every visual aspect of your page. The modern CSS toolkit — Flexbox, Grid, custom properties, and responsive design with media queries — is powerful enough to build any layout without JavaScript. The key to CSS mastery is understanding the cascade, specificity, and the box model.' },
        {
          type: 'code', language: 'css', title: 'Box model, Flexbox, Grid, and responsive design',
          content: `/* ── BOX MODEL ─────────────────────────────────
   Every element is a box: content → padding → border → margin */
.box {
  width: 200px;           /* content width */
  padding: 16px;          /* inner space */
  border: 2px solid #333;
  margin: 24px;           /* outer space */

  /* box-sizing: border-box includes padding/border in width */
  /* Add to every project: *, *::before, *::after { box-sizing: border-box } */
}

/* ── FLEXBOX — 1D layout (rows OR columns) ──── */
.nav {
  display: flex;
  flex-direction: row;        /* default: horizontal */
  justify-content: space-between; /* horizontal axis */
  align-items: center;        /* vertical axis */
  gap: 16px;
}

.card-container {
  display: flex;
  flex-wrap: wrap;            /* wrap to next line */
  gap: 20px;
}

.card {
  flex: 1 1 300px;  /* grow, shrink, basis — responsive cards */
}

/* ── GRID — 2D layout (rows AND columns) ──── */
.layout {
  display: grid;
  grid-template-columns: 200px 1fr;  /* sidebar + main */
  grid-template-rows: auto 1fr auto; /* header + content + footer */
  min-height: 100vh;
}

.dashboard {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px; /* responsive grid — auto-fills columns */
}

/* ── RESPONSIVE DESIGN ──────────────────────── */
/* Mobile-first: write base styles for mobile, add complexity for larger screens */
.container {
  padding: 16px;         /* mobile */
}

@media (min-width: 768px) {
  .container {
    padding: 32px;       /* tablet */
  }
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .container {
    max-width: 1200px;
    margin: 0 auto;      /* desktop: center + limit width */
  }
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* ── CSS CUSTOM PROPERTIES (variables) ──────── */
:root {
  --color-primary: #3b82f6;
  --color-text: #1f2937;
  --spacing-md: 16px;
  --radius-lg: 12px;
}

.button {
  background: var(--color-primary);
  padding: var(--spacing-md);
  border-radius: var(--radius-lg);
}`,
        },
        { type: 'tip', title: 'CSS Specificity Order', content: 'When two CSS rules conflict, the more specific one wins: inline styles (1000) > IDs (100) > classes/attributes/pseudo-classes (10) > elements (1). When specificity is equal, the later rule wins (cascade). Avoid using !important — it breaks the cascade and causes debugging nightmares.' },
        {
          type: 'keypoints', content: '',
          items: [
            'Box model: content → padding → border → margin. Use box-sizing: border-box on everything.',
            'Flexbox: 1D layout. justify-content = main axis. align-items = cross axis.',
            'Grid: 2D layout. auto-fit + minmax creates responsive grids without media queries.',
            'Mobile-first: write base styles for small screens, expand with media queries.',
            'CSS custom properties (--variable) enable theming and reduce repetition.',
            'Specificity: inline > ID > class > element. Avoid !important.',
          ],
        },
      ],
      exercises: [
        {
          id: 'web-3-ex1', type: 'coding', title: 'CSS Specificity Calculator',
          description: `Write a function calcSpecificity(selector) that calculates the CSS specificity score as [a, b, c] where:
- a = number of ID selectors (#)
- b = number of class/attribute/pseudo-class selectors (. [ :)
- c = number of type/element selectors (div, p, etc.)

Examples:
• calcSpecificity("#header .nav a")   → [1, 1, 1]
• calcSpecificity(".card .title")     → [0, 2, 0]
• calcSpecificity("div p")            → [0, 0, 2]`,
          starterCode: `function calcSpecificity(selector) {
  const a = (selector.match(/#[\\w-]+/g) || []).length;   // IDs
  const b = (selector.match(/[.[:[a-z]][\\w-]*/g) || []).length; // classes, attrs, pseudo
  // count element selectors (words not preceded by # . [ :)
  const c = 0; // fix this
  return [a, b, c];
}`,
          solution: `function calcSpecificity(selector) {
  const a = (selector.match(/#[\\w-]+/g) || []).length;
  const b = (selector.match(/(?:\\.[\\w-]+|\\[[^\\]]+\\]|:[\\w-]+(?!:))/g) || []).length;
  const cleaned = selector.replace(/#[\\w-]+/g, '').replace(/(?:\\.[\\w-]+|\\[[^\\]]+\\]|:[\\w-]+)/g, '').replace(/[^a-zA-Z\\s]/g, ' ');
  const c = (cleaned.trim().split(/\\s+/).filter(s => /^[a-zA-Z]/.test(s))).length;
  return [a, b, c];
}`,
          testCases: [
            { input: ['.card .title'], expected: [0, 2, 0] },
            { input: ['div p'], expected: [0, 0, 2] },
          ],
          hints: ['Count occurrences of # for IDs.', 'Count occurrences of . for classes.', 'Count word-like selectors (not preceded by # or .) for elements.'],
        },
        {
          id: 'web-3-ex2', type: 'project', title: 'Style Your Profile Page with CSS',
          description: 'Take the HTML profile page you built in the last lesson and style it with CSS. Focus on layout with Flexbox and responsive design.',
          hints: [],
          projectSteps: [
            'Create styles.css and link it in your index.html.',
            'Add * { box-sizing: border-box; margin: 0; padding: 0; } as a CSS reset.',
            'Style the header: use display: flex to put your name and nav on the same line.',
            'Add colors, fonts, and spacing using CSS custom properties.',
            'Make it responsive: on mobile the nav should stack vertically, on desktop it should be horizontal.',
            'Add a hover effect to navigation links and a card style to your skills section.',
          ],
        },
      ],
      quiz: [
        { question: 'Which CSS property controls alignment along the CROSS axis in Flexbox?', options: ['justify-content', 'align-items', 'flex-direction', 'gap'], correct: 1, explanation: 'align-items controls alignment on the cross axis (perpendicular to flex-direction). If flex-direction is row (default), the cross axis is vertical. justify-content controls the main axis.' },
      ],
    },
  ],
};

export const networkingTopic: Topic = {
  id: 'networking',
  title: 'Networking',
  description: 'Understand how computers communicate — TCP/IP, DNS, HTTP, protocols, and network security.',
  icon: '📡',
  color: 'bg-yellow-500/10',
  textColor: 'text-yellow-400',
  borderColor: 'border-yellow-500/30',
  difficulty: 'Intermediate',
  tags: ['TCP/IP', 'HTTP', 'DNS', 'Protocols'],
  lessons: [
    {
      id: 'net-1',
      title: 'TCP/IP Model & Protocols',
      duration: '25 min',
      sections: [
        { type: 'text', content: 'The internet is built on a layered model where each layer has a specific job and uses the services of the layer below it. The TCP/IP model has 4 layers. Understanding this model explains HOW data travels from your browser to a server halfway around the world — and why specific protocols exist at specific layers.' },
        {
          type: 'code', language: 'bash', title: 'Exploring the network stack',
          content: `# LAYER 4: APPLICATION — what apps use to talk to each other
# HTTP (80), HTTPS (443), DNS (53), SMTP (25), FTP (21), SSH (22)

# LAYER 3: TRANSPORT — end-to-end communication between processes
# TCP: reliable, ordered, error-checked (connection-oriented)
#   - 3-way handshake: SYN → SYN-ACK → ACK
#   - Use for: web, email, file transfer (correctness matters)
# UDP: connectionless, fast, no guarantee of delivery
#   - Use for: gaming, video streaming, DNS (speed matters)

# LAYER 2: INTERNET — routing between networks
# IP Protocol: addressing and routing packets
# ICMP: diagnostic (ping uses this)
# ARP: maps IP addresses to MAC addresses on local network

# LAYER 1: NETWORK ACCESS — physical transmission
# Ethernet, Wi-Fi, fiber, copper

# ── PRACTICAL NETWORKING TOOLS ─────────────────
# See your IP and network interfaces
ip addr show        # Linux
ifconfig            # macOS

# Test connectivity (ICMP)
ping -c 4 google.com   # send 4 packets, show round-trip time

# Trace route (shows each hop between you and destination)
traceroute google.com        # macOS/Linux
tracert google.com           # Windows

# DNS lookups
nslookup google.com
dig google.com
dig google.com MX            # mail records
dig @8.8.8.8 google.com     # use specific DNS server

# See open TCP connections
netstat -an | grep ESTABLISHED  # all active connections
ss -tuln                         # modern alternative

# Port scanning (on YOUR OWN network only!)
nmap localhost                   # scan local machine
nmap -p 1-1000 192.168.1.1     # scan common ports

# Key ports to memorize:
# 20/21=FTP, 22=SSH, 25=SMTP, 53=DNS, 80=HTTP
# 443=HTTPS, 3306=MySQL, 5432=PostgreSQL, 6379=Redis
# 8080=alt HTTP, 8443=alt HTTPS, 27017=MongoDB`,
        },
        {
          type: 'keypoints', content: '',
          items: [
            '4 TCP/IP layers: Network Access → Internet (IP) → Transport (TCP/UDP) → Application (HTTP).',
            'TCP: reliable, ordered, connection-oriented. UDP: fast, connectionless, no guarantees.',
            'IP addresses identify hosts. Port numbers identify services on a host.',
            'ping uses ICMP. traceroute shows each network hop. netstat shows active connections.',
            'Know port numbers: 22=SSH, 53=DNS, 80=HTTP, 443=HTTPS, 3306=MySQL, 5432=PostgreSQL.',
            'NAT (Network Address Translation) lets many devices share one public IP via a router.',
          ],
        },
      ],
      exercises: [
        {
          id: 'net-1-ex1', type: 'coding', title: 'Port Lookup Service',
          description: `Write a function getServiceName(port) that returns the common service name for well-known ports, or "unknown" for unrecognized ports.

Include: 21 (FTP), 22 (SSH), 25 (SMTP), 53 (DNS), 80 (HTTP), 110 (POP3), 143 (IMAP), 443 (HTTPS), 3306 (MySQL), 5432 (PostgreSQL), 6379 (Redis), 27017 (MongoDB)`,
          starterCode: `function getServiceName(port) {
  const services = {
    21: 'FTP',
    22: 'SSH',
    // add the rest
  };
  return services[port] || 'unknown';
}`,
          solution: `function getServiceName(port) {
  const services = { 21: 'FTP', 22: 'SSH', 25: 'SMTP', 53: 'DNS', 80: 'HTTP', 110: 'POP3', 143: 'IMAP', 443: 'HTTPS', 3306: 'MySQL', 5432: 'PostgreSQL', 6379: 'Redis', 27017: 'MongoDB' };
  return services[port] || 'unknown';
}`,
          testCases: [
            { input: [80], expected: 'HTTP' },
            { input: [443], expected: 'HTTPS' },
            { input: [22], expected: 'SSH' },
            { input: [3306], expected: 'MySQL' },
            { input: [9999], expected: 'unknown' },
          ],
          hints: ['Use an object/map with port → service name.', 'Return "unknown" if the port isn\'t in your map.'],
        },
        {
          id: 'net-1-ex2', type: 'coding', title: 'IP Address Validator',
          description: `Write a function isValidIPv4(ip) that returns true if the string is a valid IPv4 address.

Rules:
- Exactly 4 octets separated by dots
- Each octet is a number 0-255
- No leading zeros (e.g., "01" is invalid)

Examples:
• isValidIPv4("192.168.1.1")   → true
• isValidIPv4("256.1.1.1")     → false (256 > 255)
• isValidIPv4("01.1.1.1")      → false (leading zero)
• isValidIPv4("1.2.3")         → false (only 3 octets)`,
          starterCode: `function isValidIPv4(ip) {
  const parts = ip.split('.');
  if (parts.length !== 4) return false;
  // Check each part
}`,
          solution: `function isValidIPv4(ip) {
  const parts = ip.split('.');
  if (parts.length !== 4) return false;
  return parts.every(part => {
    if (!/^\\d+$/.test(part)) return false;
    if (part.length > 1 && part[0] === '0') return false;
    const num = parseInt(part, 10);
    return num >= 0 && num <= 255;
  });
}`,
          testCases: [
            { input: ['192.168.1.1'], expected: true },
            { input: ['256.1.1.1'], expected: false },
            { input: ['01.1.1.1'], expected: false },
            { input: ['1.2.3'], expected: false },
            { input: ['0.0.0.0'], expected: true },
          ],
          hints: ['Split on "." and check there are exactly 4 parts.', 'Each part: must be digits only, no leading zeros, value 0-255.'],
        },
      ],
      quiz: [
        { question: 'Which protocol guarantees delivery and order of packets?', options: ['UDP', 'TCP', 'IP', 'HTTP'], correct: 1, explanation: 'TCP (Transmission Control Protocol) uses acknowledgments and retransmission to guarantee that all packets arrive and are reassembled in order. UDP provides no such guarantee but is faster.' },
      ],
    },
    {
      id: 'net-2',
      title: 'DNS Deep Dive',
      duration: '20 min',
      sections: [
        { type: 'text', content: 'DNS (Domain Name System) is a distributed, hierarchical database that translates domain names to IP addresses. It\'s one of the most critical pieces of internet infrastructure — if DNS breaks, the internet effectively stops working for most users, even though IP routing is fine. It\'s also a common attack vector and privacy concern.' },
        {
          type: 'code', language: 'bash', title: 'DNS record types and resolution',
          content: `# DNS RECORD TYPES — know these for interviews and jobs
# A     — domain → IPv4 address (most common)
# AAAA  — domain → IPv6 address
# CNAME — domain → another domain (alias)
# MX    — mail servers for the domain
# NS    — nameservers for the domain
# TXT   — arbitrary text (used for: SPF, DKIM, verification)
# PTR   — reverse lookup: IP → domain
# SOA   — Start of Authority (administrative info)
# SRV   — service location records

# QUERYING DNS
dig google.com              # A records
dig google.com AAAA         # IPv6 record
dig google.com MX           # mail servers
dig google.com NS           # nameservers
dig google.com TXT          # text records
dig -x 8.8.8.8             # reverse lookup (PTR)
dig @8.8.8.8 google.com    # query specific DNS server

# DNS RESOLUTION PROCESS (when you type google.com)
# 1. Browser cache — checked first (sub-millisecond)
# 2. OS cache + /etc/hosts — local override
# 3. Recursive resolver (your ISP or 8.8.8.8)
# 4. Root nameservers (13 clusters worldwide)
# 5. TLD nameserver (.com, .org, etc.)
# 6. Authoritative nameserver (google's DNS)
# 7. Result cached (TTL = Time To Live, e.g., 300 seconds)

# Local DNS override (for development)
sudo nano /etc/hosts
# 127.0.0.1  myapp.local  ← add this line
# Now "myapp.local" resolves to localhost!

# DNS SECURITY ISSUES
# DNS Spoofing: attacker makes DNS return wrong IP
# DNS Cache Poisoning: corrupt DNS resolver's cache
# DNS Hijacking: ISP or attacker intercepts DNS queries
# DNSSEC: cryptographic signatures on DNS records (defense)
# DNS over HTTPS (DoH): encrypted DNS (Cloudflare 1.1.1.1, Google 8.8.8.8)

# DNS PERFORMANCE
# TTL too high: slow propagation when you change records
# TTL too low: more DNS queries, slower
# Common: 3600 (1 hour) for stable records, 300 (5 min) when changing`,
        },
        { type: 'tip', title: 'DNS Propagation Takes Time', content: 'When you change a DNS record, the change propagates globally based on the TTL (Time To Live) of the old record. If TTL is 24 hours, it can take up to 24 hours for all resolvers to pick up the change. Before making changes, lower the TTL to 300 seconds (5 min) and wait for the old TTL to expire. Then make the change.' },
        {
          type: 'keypoints', content: '',
          items: [
            'A record: domain → IPv4. AAAA: domain → IPv6. CNAME: domain → domain alias. MX: mail server.',
            'DNS is hierarchical: root → TLD (.com) → authoritative nameservers.',
            'Results are cached by TTL — propagation delays are caused by cached records expiring.',
            '/etc/hosts overrides DNS locally — useful for development (map domain to localhost).',
            'DNS over HTTPS (DoH) encrypts DNS queries — prevents ISP from seeing your browsing.',
            'DNS attacks: spoofing, cache poisoning, hijacking. DNSSEC provides cryptographic defense.',
          ],
        },
      ],
      exercises: [
        {
          id: 'net-2-ex1', type: 'coding', title: 'Domain Extractor',
          description: `Write a function extractDomain(url) that extracts just the domain (host without www) from a URL.

Examples:
• extractDomain("https://www.google.com/search?q=test") → "google.com"
• extractDomain("https://api.github.com/users")          → "api.github.com"  (keep subdomain if not www)
• extractDomain("http://localhost:3000")                 → "localhost"`,
          starterCode: `function extractDomain(url) {
  // Use the URL class to parse, then clean up the host
  const parsed = new URL(url);
  const host = parsed.hostname;
  // Remove "www." prefix if present
}`,
          solution: `function extractDomain(url) {
  const parsed = new URL(url);
  const host = parsed.hostname;
  return host.startsWith('www.') ? host.slice(4) : host;
}`,
          testCases: [
            { input: ['https://www.google.com/search?q=test'], expected: 'google.com' },
            { input: ['https://api.github.com/users'], expected: 'api.github.com' },
            { input: ['http://localhost:3000'], expected: 'localhost' },
          ],
          hints: ['new URL(url).hostname gives you the host without port.', 'Check if it starts with "www." and slice it off.'],
        },
      ],
      quiz: [
        { question: 'What does a CNAME DNS record do?', options: ['Maps a domain to an IPv4 address', 'Creates an alias — maps one domain name to another domain name', 'Specifies mail servers', 'Provides reverse lookup'], correct: 1, explanation: 'CNAME (Canonical Name) creates an alias. For example, www.example.com CNAME example.com means www.example.com is an alias for example.com. Useful for pointing multiple subdomains to the same server.' },
      ],
    },
    {
      id: 'net-3',
      title: 'HTTP/HTTPS & REST APIs',
      duration: '30 min',
      sections: [
        { type: 'text', content: 'HTTP (HyperText Transfer Protocol) is the application-layer protocol that powers the web. Every API call, every page load, every image request uses HTTP. REST (Representational State Transfer) is an architectural style built on HTTP that defines how APIs should be structured — it\'s the dominant paradigm for web APIs.' },
        {
          type: 'code', language: 'javascript', title: 'HTTP requests and REST APIs in JavaScript',
          content: `// ── FETCH API — the modern way to make HTTP requests ──
async function fetchUser(id) {
  const response = await fetch(\`https://api.example.com/users/\${id}\`);

  // Always check status before parsing!
  if (!response.ok) {
    throw new Error(\`HTTP error! status: \${response.status}\`);
  }

  const data = await response.json();
  return data;
}

// ── HTTP METHODS MAP TO CRUD OPERATIONS ──────────
// GET    /users           → list all users
// GET    /users/123       → get user 123
// POST   /users           → create new user
// PUT    /users/123       → replace user 123 (whole object)
// PATCH  /users/123       → update user 123 (partial)
// DELETE /users/123       → delete user 123

// ── POST — sending data ───────────────────────────
async function createUser(userData) {
  const response = await fetch('https://api.example.com/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer eyJhbGc...',  // JWT token
    },
    body: JSON.stringify(userData),  // convert object to JSON string
  });
  return response.json();
}

// ── IMPORTANT HTTP HEADERS ────────────────────────
// Request headers:
// Content-Type: application/json  — tells server what you're sending
// Authorization: Bearer <token>   — authentication
// Accept: application/json        — tells server what format you want
// Cache-Control: no-cache         — don't cache this request

// Response headers:
// Content-Type: application/json  — tells you what you received
// Cache-Control: max-age=3600     — cache for 1 hour
// Set-Cookie: session=abc; HttpOnly; Secure
// Access-Control-Allow-Origin: *  — CORS header

// ── CORS — Cross-Origin Resource Sharing ─────────
// Browser blocks requests to different origins by default (security)
// Server must send CORS headers to allow cross-origin requests
// Same origin: same protocol + domain + port

// ── REST API DESIGN PRINCIPLES ───────────────────
// 1. Use nouns, not verbs in URLs
//    GOOD: GET /articles/123
//    BAD:  GET /getArticle?id=123
// 2. Use plural nouns: /users, /articles, /products
// 3. Nested resources: GET /users/123/orders
// 4. Use proper HTTP methods (GET for read, POST for create, etc.)
// 5. Return appropriate status codes
//    200 GET success, 201 POST success, 204 DELETE success
//    400 bad input, 401 not authenticated, 403 forbidden, 404 not found`,
        },
        { type: 'tip', title: 'Always Handle Errors in API Calls', content: 'fetch() only throws on network errors — a 404 or 500 response does NOT throw! Always check response.ok or response.status. Wrap in try/catch for network errors. Show meaningful error messages to users, never show raw error objects. Log errors for debugging but don\'t leak sensitive info.' },
        {
          type: 'keypoints', content: '',
          items: [
            'REST maps CRUD to HTTP: GET=read, POST=create, PUT/PATCH=update, DELETE=delete.',
            'Always check response.ok — fetch only throws on network failure, not HTTP errors.',
            'Content-Type header tells the other party what format the data is in.',
            'Authorization header carries auth tokens (Bearer JWT, API keys).',
            'CORS headers let servers opt-in to cross-origin browser requests.',
            'Use nouns (not verbs) in REST URLs. Use plural: /users not /user.',
          ],
        },
      ],
      exercises: [
        {
          id: 'net-3-ex1', type: 'coding', title: 'Query String Builder',
          description: `Write a function buildQueryString(params) that converts an object to a URL query string.

Examples:
• buildQueryString({ q: "javascript", page: 1, limit: 20 })
  → "?q=javascript&page=1&limit=20"
• buildQueryString({})
  → ""
• buildQueryString({ name: "John Doe" })
  → "?name=John%20Doe"  (URL encoded!)`,
          starterCode: `function buildQueryString(params) {
  const entries = Object.entries(params);
  if (entries.length === 0) return '';
  // Build the query string, URL-encoding each value
}`,
          solution: `function buildQueryString(params) {
  const entries = Object.entries(params);
  if (entries.length === 0) return '';
  const pairs = entries.map(([k, v]) => \`\${encodeURIComponent(k)}=\${encodeURIComponent(v)}\`);
  return '?' + pairs.join('&');
}`,
          testCases: [
            { input: [{ q: 'javascript', page: 1, limit: 20 }], expected: '?q=javascript&page=1&limit=20' },
            { input: [{}], expected: '' },
            { input: [{ name: 'John Doe' }], expected: '?name=John%20Doe' },
          ],
          hints: ['Use encodeURIComponent() to URL-encode keys and values.', 'Join key=value pairs with &, then prepend ?.'],
        },
        {
          id: 'net-3-ex2', type: 'project', title: 'Build a Weather Dashboard with a Public API',
          description: 'Practice real HTTP requests by building a weather dashboard using the Open-Meteo API (free, no API key needed).',
          hints: [],
          projectSteps: [
            'Create weather.html with a basic form: city name input + "Get Weather" button.',
            'Use the Open-Meteo Geocoding API to convert city name to lat/lon: https://geocoding-api.open-meteo.com/v1/search?name=London',
            'Then call the weather API with the coordinates: https://api.open-meteo.com/v1/forecast?latitude=51.5&longitude=-0.12&current_weather=true',
            'Display: temperature, wind speed, and weather condition.',
            'Add error handling: what if the city is not found? What if the network fails?',
            'Bonus: add a 7-day forecast using the daily forecast endpoint.',
          ],
        },
      ],
      quiz: [
        { question: 'What HTTP method should you use to PARTIALLY update a resource?', options: ['GET', 'PUT', 'PATCH', 'POST'], correct: 2, explanation: 'PATCH is for partial updates — you only send the fields you want to change. PUT replaces the entire resource. POST creates new resources. GET retrieves (never modifies).' },
      ],
    },
  ],
};

export const gamedevTopic: Topic = {
  id: 'gamedev',
  title: 'Game Development',
  description: 'Learn game loops, physics, collision detection, and build your first 2D game.',
  icon: '🎮',
  color: 'bg-pink-500/10',
  textColor: 'text-pink-400',
  borderColor: 'border-pink-500/30',
  difficulty: 'Intermediate',
  tags: ['JavaScript', 'Canvas', 'Unity', 'Physics'],
  lessons: [
    {
      id: 'game-1',
      title: 'The Game Loop & Canvas API',
      duration: '30 min',
      sections: [
        { type: 'text', content: 'Every game — from Pong to Cyberpunk 2077 — runs on a game loop. The loop is the heartbeat of the game: it runs 60 times per second, updating the game state (physics, AI, input) and then redrawing the screen. This 60Hz cycle is why games feel smooth: at 60fps, the time between frames is 16.67ms.' },
        {
          type: 'code', language: 'javascript', title: 'Complete game loop with delta time',
          content: `const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = 800;
canvas.height = 600;

// Game state
const state = {
  player: { x: 100, y: 300, vx: 0, vy: 0, speed: 200, width: 30, height: 30 },
  score: 0,
  running: true,
};

// Input handling — track keys independently of the loop
const keys = new Set();
window.addEventListener('keydown', e => keys.add(e.code));
window.addEventListener('keyup', e => keys.delete(e.code));

// ── UPDATE — runs every frame ─────────────────
function update(dt) {  // dt = delta time in seconds
  const { player } = state;

  // Movement based on delta time = FRAME-RATE INDEPENDENT
  // Without dt, game runs at different speeds on different hardware!
  player.vx = 0; player.vy = 0;

  if (keys.has('ArrowLeft'))  player.vx = -player.speed;
  if (keys.has('ArrowRight')) player.vx =  player.speed;
  if (keys.has('ArrowUp'))    player.vy = -player.speed;
  if (keys.has('ArrowDown'))  player.vy =  player.speed;

  // Apply velocity (distance = speed × time)
  player.x += player.vx * dt;
  player.y += player.vy * dt;

  // Clamp to canvas boundaries
  player.x = Math.max(0, Math.min(canvas.width  - player.width,  player.x));
  player.y = Math.max(0, Math.min(canvas.height - player.height, player.y));
}

// ── RENDER — draw the frame ───────────────────
function render() {
  // 1. Clear
  ctx.fillStyle = '#0f0f23';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 2. Draw player
  ctx.fillStyle = '#00d2ff';
  ctx.fillRect(state.player.x, state.player.y, state.player.width, state.player.height);

  // 3. Draw HUD
  ctx.fillStyle = 'white';
  ctx.font = '16px monospace';
  ctx.fillText(\`Score: \${state.score}\`, 10, 25);
}

// ── THE GAME LOOP ─────────────────────────────
let lastTime = 0;
function gameLoop(timestamp) {
  const dt = (timestamp - lastTime) / 1000; // convert ms to seconds
  lastTime = timestamp;

  if (dt < 0.1) { // skip huge delta (e.g., tab was hidden)
    update(dt);
    render();
  }

  if (state.running) {
    requestAnimationFrame(gameLoop);
  }
}

requestAnimationFrame(gameLoop);`,
        },
        { type: 'tip', title: 'Delta Time is Not Optional', content: 'Without delta time, your game runs at different speeds on different hardware. A game with update(dt) where everything multiplies by dt will run identically whether the player gets 30fps or 144fps. Always implement delta time in your game loop.' },
        {
          type: 'keypoints', content: '',
          items: [
            'Game loop: Update (input + physics + AI) → Render (draw). Runs 60x/second.',
            'requestAnimationFrame syncs to the monitor\'s refresh rate and pauses when tab is hidden.',
            'Delta time (dt): time since last frame in seconds. Multiply velocity by dt for frame-rate independence.',
            'Clear the canvas every frame before drawing (otherwise you see trails).',
            'Store input state in a Set, not in event handlers — check it each frame in update().',
            'Clamp positions to canvas boundaries to prevent entities from escaping the screen.',
          ],
        },
      ],
      exercises: [
        {
          id: 'game-1-ex1', type: 'coding', title: 'AABB Collision Detection',
          description: `Write a function collides(a, b) that returns true if two axis-aligned rectangles overlap.

Each object has: x, y (top-left corner), width, height.

Two rectangles overlap if they intersect on BOTH the X axis AND the Y axis.

Examples:
• collides({x:0,y:0,w:50,h:50}, {x:25,y:25,w:50,h:50}) → true  (overlap)
• collides({x:0,y:0,w:50,h:50}, {x:60,y:0,w:50,h:50})  → false (no overlap)`,
          starterCode: `function collides(a, b) {
  // Rectangles DON'T overlap if:
  // a is completely to the right of b, OR
  // a is completely to the left of b, OR
  // a is completely below b, OR
  // a is completely above b
  // They DO overlap if NONE of these are true
}`,
          solution: `function collides(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}`,
          testCases: [
            { input: [{ x: 0, y: 0, w: 50, h: 50 }, { x: 25, y: 25, w: 50, h: 50 }], expected: true },
            { input: [{ x: 0, y: 0, w: 50, h: 50 }, { x: 60, y: 0, w: 50, h: 50 }], expected: false },
            { input: [{ x: 0, y: 0, w: 50, h: 50 }, { x: 0, y: 60, w: 50, h: 50 }], expected: false },
            { input: [{ x: 10, y: 10, w: 30, h: 30 }, { x: 0, y: 0, w: 50, h: 50 }], expected: true },
          ],
          hints: ['Think about when rectangles DON\'T overlap, then negate.', 'a is to the right of b: a.x >= b.x + b.w. Negate this to get the overlap condition.'],
        },
        {
          id: 'game-1-ex2', type: 'project', title: 'Build a Pong Paddle Controller',
          description: 'Create a simple Canvas game where you control a paddle with keyboard input.',
          hints: [],
          projectSteps: [
            'Create pong.html with a <canvas id="game" width="800" height="600"></canvas>.',
            'Set up the game loop using requestAnimationFrame.',
            'Draw a paddle (rectangle) on the left side.',
            'Move it up/down with ArrowUp/ArrowDown keys using delta time.',
            'Clamp the paddle so it can\'t go off screen.',
            'Bonus: add a bouncing ball that rebounds off walls and your paddle.',
          ],
        },
      ],
      quiz: [
        { question: 'Why must you multiply velocity by delta time (dt) in a game loop?', options: ['To make objects faster', 'To ensure movement speed is the same regardless of frame rate', 'To prevent collisions', 'To save memory'], correct: 1, explanation: 'Without dt, a game running at 120fps moves objects twice as fast as one running at 60fps. Multiplying by dt (seconds since last frame) makes speed independent of frame rate.' },
      ],
    },
  ],
};

export const jobprepTopic: Topic = {
  id: 'jobprep',
  title: 'Job Preparation',
  description: 'Ace technical interviews, build your portfolio, write a great resume, and land your first engineering job.',
  icon: '💼',
  color: 'bg-teal-500/10',
  textColor: 'text-teal-400',
  borderColor: 'border-teal-500/30',
  difficulty: 'Intermediate',
  tags: ['Interviews', 'Resume', 'System Design', 'Career'],
  lessons: [
    {
      id: 'job-1',
      title: 'Technical Interview Patterns',
      duration: '40 min',
      sections: [
        { type: 'text', content: 'Technical interviews test problem-solving under pressure. The secret isn\'t memorizing every LeetCode problem — it\'s recognizing patterns. Most problems fall into 15 patterns. Once you can identify the pattern, you know the approach before you\'ve even read the full problem. This skill transforms interviews from memory tests into problem-solving demonstrations.' },
        {
          type: 'code', language: 'python', title: 'The 5 most important interview patterns',
          content: `# ── PATTERN 1: TWO POINTERS ──────────────────────
# When: sorted array, find pair, palindrome check, remove duplicates
# How: one pointer at each end, move inward based on condition
def two_sum_sorted(arr, target):
    left, right = 0, len(arr) - 1
    while left < right:
        s = arr[left] + arr[right]
        if s == target:   return [left, right]
        elif s < target:  left += 1
        else:             right -= 1
    return []

# ── PATTERN 2: SLIDING WINDOW ────────────────────
# When: "max/min subarray/substring of size k" or "longest X without Y"
# How: maintain a window, expand right, shrink left when invalid
def max_sum_subarray_k(arr, k):
    window_sum = sum(arr[:k])
    max_sum = window_sum
    for i in range(k, len(arr)):
        window_sum += arr[i] - arr[i - k]  # slide the window
        max_sum = max(max_sum, window_sum)
    return max_sum

def longest_without_repeating(s):  # variable window
    seen = {}
    left = 0
    max_len = 0
    for right, char in enumerate(s):
        if char in seen and seen[char] >= left:
            left = seen[char] + 1  # shrink window
        seen[char] = right
        max_len = max(max_len, right - left + 1)
    return max_len

# ── PATTERN 3: BFS (breadth-first search) ────────
# When: shortest path, level-by-level traversal, minimum steps
from collections import deque
def bfs_shortest_path(graph, start, end):
    queue = deque([(start, [start])])
    visited = {start}
    while queue:
        node, path = queue.popleft()
        if node == end: return path
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append((neighbor, path + [neighbor]))
    return None  # no path found

# ── PATTERN 4: DFS WITH BACKTRACKING ─────────────
# When: generate all combinations/permutations, solve puzzles, explore paths
def generate_permutations(nums):
    result = []
    def backtrack(current, remaining):
        if not remaining:
            result.append(current[:])
            return
        for i, num in enumerate(remaining):
            current.append(num)
            backtrack(current, remaining[:i] + remaining[i+1:])
            current.pop()  # ← the "backtrack" step
    backtrack([], nums)
    return result

# ── PATTERN 5: DYNAMIC PROGRAMMING ──────────────
# When: "optimal" solution, counting ways, overlapping subproblems
# Template: define dp, initialize base cases, fill in order
def coin_change(coins, amount):
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    for coin in coins:
        for i in range(coin, amount + 1):
            dp[i] = min(dp[i], dp[i - coin] + 1)
    return dp[amount] if dp[amount] != float('inf') else -1`,
        },
        {
          type: 'code', language: 'python', title: 'How to approach ANY interview problem',
          content: `# THE PEDAC FRAMEWORK (adapted for coding interviews)
# 1. UNDERSTAND — clarify before coding
#    - Repeat the problem back to interviewer
#    - Ask about: input types, size, edge cases, return type
#    - "Can the array be empty?" "Are there negative numbers?" "What if no solution?"

# 2. EXAMPLES — work through 2-3 examples by hand
#    - Use the given examples
#    - Create an edge case (empty, size 1, all same)
#    - Trace through your expected logic

# 3. APPROACH — think out loud before coding
#    - "My first thought is brute force: O(n²) using nested loops."
#    - "Can I do better? If I use a hash map to store seen values..."
#    - "I think the pattern here is sliding window because..."
#    - Get explicit buy-in before implementing!

# 4. CODE — write clean, readable code
#    - Use meaningful variable names (not just a, b, c)
#    - Write the structure first, then fill in
#    - Add comments for non-obvious logic

# 5. TEST — trace through your code
#    - Use the example inputs
#    - Test edge cases manually
#    - "What if the array is empty? My code would... yes, return 0, which is correct."

# WHAT INTERVIEWERS ACTUALLY EVALUATE:
# - Communication (70%) — can you explain your thinking?
# - Problem-solving process — do you have structure?
# - Code quality — readable, clean, not over-engineered?
# - Correctness — does it handle edge cases?
# - Efficiency — do you know the complexity?
# Being stuck is fine — talking through being stuck is good!`,
        },
        {
          type: 'keypoints', content: '',
          items: [
            'Pattern recognition beats memorization: Two Pointers, Sliding Window, BFS, DFS/Backtracking, DP.',
            'Two Pointers: sorted array problems. Sliding Window: subarray/substring problems.',
            'BFS: shortest path. DFS: exploring all paths, backtracking.',
            'DP: optimal value, counting ways, overlapping subproblems.',
            'Always state brute force first, then optimize. Interviewers want to see your thinking.',
            'Communication is 70% of the interview — talking through your approach matters more than the code.',
          ],
        },
      ],
      exercises: [
        {
          id: 'job-1-ex1', type: 'coding', title: 'Sliding Window: Max Sum Subarray',
          description: `Write a function maxSumSubarray(arr, k) that finds the maximum sum of any contiguous subarray of length k.

This is the sliding window pattern: add the new element entering the window, subtract the element leaving.

Examples:
• maxSumSubarray([2, 1, 5, 1, 3, 2], 3) → 9  (5+1+3)
• maxSumSubarray([1, 4, 2, 10, 23, 3, 1], 4) → 39 (4+2+10+23)`,
          starterCode: `function maxSumSubarray(arr, k) {
  if (arr.length < k) return null;
  // Calculate first window sum, then slide
  let windowSum = 0;
  for (let i = 0; i < k; i++) windowSum += arr[i];

  let maxSum = windowSum;
  // Slide the window: add arr[i], remove arr[i-k]
  for (let i = k; i < arr.length; i++) {
    // your code here
  }
  return maxSum;
}`,
          solution: `function maxSumSubarray(arr, k) {
  if (arr.length < k) return null;
  let windowSum = arr.slice(0, k).reduce((a, b) => a + b, 0);
  let maxSum = windowSum;
  for (let i = k; i < arr.length; i++) {
    windowSum += arr[i] - arr[i - k];
    maxSum = Math.max(maxSum, windowSum);
  }
  return maxSum;
}`,
          testCases: [
            { input: [[2, 1, 5, 1, 3, 2], 3], expected: 9 },
            { input: [[1, 4, 2, 10, 23, 3, 1, 0, 20], 4], expected: 39 },
            { input: [[1, 2], 3], expected: null },
          ],
          hints: ['Calculate the first window sum manually with a loop.', 'Then slide: add arr[i] and subtract arr[i - k].', 'Track the maximum seen so far.'],
        },
        {
          id: 'job-1-ex2', type: 'coding', title: 'Balanced Parentheses',
          description: `Write a function isBalanced(s) that returns true if every opening bracket is closed by the same type in the correct order.

Input contains only: ( ) [ ] { }

Examples:
• isBalanced("()")      → true
• isBalanced("()[]{}")  → true
• isBalanced("(]")      → false
• isBalanced("{[()]}")  → true`,
          starterCode: `function isBalanced(s) {
  const stack = [];
  const match = { ')': '(', ']': '[', '}': '{' };
  // For each character: push openers, check closers match the top of stack
}`,
          solution: `function isBalanced(s) {
  const stack = [];
  const match = { ')': '(', ']': '[', '}': '{' };
  for (const c of s) {
    if (!match[c]) { stack.push(c); }
    else if (stack.pop() !== match[c]) return false;
  }
  return stack.length === 0;
}`,
          testCases: [
            { input: ['()'], expected: true },
            { input: ['()[]{} '], expected: true },
            { input: ['(]'], expected: false },
            { input: ['{[()]}'], expected: true },
            { input: ['(('], expected: false },
          ],
          hints: ['Push opening brackets onto a stack.', 'For closing brackets, pop the stack and check it matches.', 'At the end, the stack must be empty.'],
        },
      ],
      quiz: [
        { question: 'Which pattern is best for "find the longest substring without repeating characters"?', options: ['Two Pointers', 'Sliding Window (variable size)', 'BFS', 'Dynamic Programming'], correct: 1, explanation: 'Variable-size sliding window: expand right when the new character is unique, shrink left when you see a duplicate. Track the maximum window size seen.' },
      ],
    },
    {
      id: 'job-2',
      title: 'System Design Fundamentals',
      duration: '40 min',
      sections: [
        { type: 'text', content: 'System design interviews ask you to design large-scale systems like "design Twitter" or "design a URL shortener." They test whether you can think about scalability, reliability, and trade-offs at an architectural level. These interviews become common at mid-level and senior positions, but understanding the fundamentals early makes you a better developer at any level.' },
        {
          type: 'code', language: 'bash', title: 'System design vocabulary and concepts',
          content: `# ── SCALING ────────────────────────────────────
# Vertical Scaling (Scale Up): bigger machine (more RAM/CPU)
#   + Simple, no code changes
#   - Expensive, has limits, single point of failure

# Horizontal Scaling (Scale Out): more machines
#   + Cheap commodity hardware, redundancy
#   - Requires load balancing, distributed coordination

# Load Balancer: distributes requests across multiple servers
# Algorithms: round-robin, least connections, IP hash
# Examples: Nginx, AWS ELB, Cloudflare

# ── DATABASES ────────────────────────────────────
# SQL (Relational): MySQL, PostgreSQL
#   + ACID guarantees, JOINs, mature tooling
#   - Hard to scale horizontally (sharding is complex)
#   - Schema changes are painful at scale
#   Use for: financial data, user accounts, anything needing ACID

# NoSQL: MongoDB (document), Redis (key-value), Cassandra (column)
#   + Horizontal scaling, flexible schema
#   - Eventual consistency, no JOINs
#   Use for: logs, sessions, caches, user activity, IoT data

# Replication: primary writes → replica reads (read scaling + failover)
# Sharding: split data across multiple DBs by a shard key

# ── CACHING ──────────────────────────────────────
# Cache frequently read, rarely changed data
# Redis: in-memory key-value store, sub-millisecond reads
# CDN (Content Delivery Network): cache static assets globally
# Cache invalidation strategies:
#   Write-through: write to cache AND DB simultaneously
#   Write-back: write to cache, flush to DB later (risky)
#   Cache-aside: app checks cache, on miss: hit DB, populate cache

# ── ASYNCHRONOUS PROCESSING ──────────────────────
# Don't do slow work synchronously (block the user)
# Message Queue (Kafka, RabbitMQ, SQS): decouple services
# Worker: picks up jobs from queue, processes them
# Use for: email sending, video transcoding, reports, notifications

# ── ESTIMATION (for interviews) ───────────────────
# 1 byte = 8 bits
# 1 KB = 10^3 bytes, 1 MB = 10^6, 1 GB = 10^9, 1 TB = 10^12
# 100ms network round-trip
# 1ms memory read, 10ms SSD read, 100ms disk read
# Twitter: ~300M users, ~500M tweets/day, ~5700 tweets/sec
# Know orders of magnitude, not exact numbers`,
        },
        {
          type: 'code', language: 'bash', title: 'How to answer system design questions (framework)',
          content: `# STEP 1: Clarify requirements (5 min)
# "How many users? Daily active users? Read vs write ratio?
#  What features are in scope? Availability requirements? Latency?"
# Example: Design a URL Shortener
# - 100M URLs created per day
# - 10:1 read/write ratio (1B reads/day)
# - URLs must work for 5 years
# - 99.9% availability

# STEP 2: High-level design (5 min)
# Draw the main components: clients → load balancer → app servers → DB
# Identify the core entities: URL {id, longUrl, shortCode, createdAt}

# STEP 3: Deep dive on interesting parts (15 min)
# URL Shortening algorithm:
#   Option 1: Random 6-char base62 string (62^6 = 56 billion unique)
#   Option 2: Auto-increment ID, convert to base62
# Redirect:
#   301 Permanent (client caches) vs 302 Temporary (server tracks clicks)
# Database choice:
#   NoSQL (Cassandra) — simple key-value, massive scale
#   SQL — if you need analytics

# STEP 4: Scale it (5 min)
# Cache popular URLs in Redis (90% of reads hit the cache)
# Add CDN for global redirect latency
# Read replicas for DB
# Rate limiting to prevent abuse

# ── KEY TRADE-OFFS TO ALWAYS DISCUSS ──────────────
# Consistency vs Availability (CAP theorem)
# Strong vs Eventual consistency
# SQL vs NoSQL
# Monolith vs Microservices (start monolith, extract when needed)
# Sync vs Async processing
# Push vs Pull (real-time updates)`,
        },
        {
          type: 'keypoints', content: '',
          items: [
            'Vertical scaling = bigger machine. Horizontal scaling = more machines. Horizontal preferred at scale.',
            'Load balancers distribute traffic and provide redundancy.',
            'SQL: ACID, JOINs, structured. NoSQL: flexible, scales horizontally, eventual consistency.',
            'Caching (Redis, CDN) is the single biggest performance win in most systems.',
            'Message queues decouple services and handle traffic spikes (async processing).',
            'In interviews: clarify → high-level design → deep dive → scale. Talk throughout.',
          ],
        },
      ],
      exercises: [
        {
          id: 'job-2-ex1', type: 'project', title: 'Design a URL Shortener (Written Design)',
          description: 'Practice the system design interview by writing out a complete design for a URL shortener service.',
          hints: [],
          projectSteps: [
            'Write down the requirements: how many users, how many URLs/day, read vs write ratio, URL lifetime.',
            'Define the API: POST /shorten (body: longUrl) → shortCode, GET /:code → redirect.',
            'Choose a database: explain why SQL or NoSQL for this use case.',
            'Design the shortening algorithm: how do you generate a unique 6-character code?',
            'Add caching: what data goes in Redis? What\'s the cache eviction policy?',
            'Identify potential bottlenecks and explain how you\'d solve them (read replicas, CDN, etc.).',
          ],
        },
        {
          id: 'job-2-ex2', type: 'coding', title: 'LRU Cache Implementation',
          description: `Implement an LRU (Least Recently Used) cache with:
- constructor(capacity): set max number of items
- get(key): return value or -1 if not found (marks as recently used)
- put(key, value): insert or update. If at capacity, evict least recently used item first.

LRU is a classic interview question that combines a hash map (O(1) lookup) with a doubly linked list (O(1) eviction).`,
          starterCode: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map(); // key → value, but also tracks insertion order
  }

  get(key) {
    if (!this.cache.has(key)) return -1;
    // Move to end (most recently used) by deleting and re-inserting
    const val = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, val);
    return val;
  }

  put(key, value) {
    if (this.cache.has(key)) this.cache.delete(key);
    else if (this.cache.size >= this.capacity) {
      // Evict least recently used (first item in Map)
      this.cache.delete(this.cache.keys().next().value);
    }
    this.cache.set(key, value);
  }
}`,
          solution: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }
  get(key) {
    if (!this.cache.has(key)) return -1;
    const val = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, val);
    return val;
  }
  put(key, value) {
    if (this.cache.has(key)) this.cache.delete(key);
    else if (this.cache.size >= this.capacity) this.cache.delete(this.cache.keys().next().value);
    this.cache.set(key, value);
  }
}`,
          testCases: [{ input: [], expected: null, label: 'Manual test — uses class' }],
          hints: ['JavaScript Maps maintain insertion order!', 'Use delete + re-insert to mark an item as "most recently used".', 'The FIRST key in the Map is the least recently used.'],
        },
      ],
      quiz: [
        { question: 'What does the CAP theorem state?', options: ['A database can have Capacity, Availability, and Performance', 'A distributed system can only guarantee 2 of 3: Consistency, Availability, Partition tolerance', 'Cache, API, and Persistence are the three tiers of a system', 'Consistency, Access, and Protocol are required for all systems'], correct: 1, explanation: 'CAP theorem: in a distributed system, you can only guarantee 2 of 3: Consistency (all nodes see the same data), Availability (every request gets a response), Partition tolerance (works even if network partitions occur). Since partitions happen, you choose between CP and AP.' },
      ],
    },
    {
      id: 'job-3',
      title: 'Resume, Portfolio & Job Search',
      duration: '25 min',
      sections: [
        { type: 'text', content: 'Your resume and portfolio are your marketing materials. The goal of a resume is to get a 30-second glance to pass to a phone screen — not to get a job. Recruiters spend an average of 6-7 seconds on a resume. Every word must earn its place.' },
        {
          type: 'code', language: 'bash', title: 'Resume writing rules',
          content: `# ── RESUME FORMAT ────────────────────────────────
# 1 page only (unless 10+ years of experience)
# Reverse chronological order (newest first)
# PDF format always (preserves formatting)
# ATS-friendly (no tables, columns, images — plain text structure)
# Margins: 0.5-1 inch, font size: 10-12pt, standard fonts

# ── SECTION ORDER FOR ENTRY-LEVEL ────────────────
# 1. Name + contact (email, phone, GitHub, LinkedIn, portfolio)
# 2. Skills
# 3. Projects (most important section if no experience!)
# 4. Education
# 5. Experience (if any)

# ── WRITING ACHIEVEMENT BULLETS ──────────────────
# Formula: [Action verb] + [what you did] + [measurable result]
#
# BAD: "Worked on website"
# GOOD: "Built full-stack e-commerce site with React and Node.js, processing 1,000+ orders"
#
# BAD: "Fixed bugs"
# GOOD: "Reduced API response time by 60% by implementing Redis caching"
#
# BAD: "Helped with authentication"
# GOOD: "Implemented JWT authentication with refresh token rotation, securing 500+ user accounts"
#
# Action verbs: Built, Developed, Implemented, Designed, Optimized,
# Reduced, Increased, Led, Deployed, Automated, Integrated, Architected

# ── SKILLS SECTION ───────────────────────────────
# Languages: Python, JavaScript, TypeScript
# Frontend: React, Next.js, HTML, CSS, Tailwind
# Backend: Node.js, Express, REST APIs
# Databases: PostgreSQL, MongoDB, Redis
# Tools: Git, Docker, Linux, AWS (S3, EC2)
# DON'T list things you can't discuss in an interview!

# ── PORTFOLIO PROJECT CHECKLIST ──────────────────
# Every project needs:
# [ ] A live deployed link (Vercel, Railway, Render — all free)
# [ ] GitHub repo with clean, commented code
# [ ] README with: what it does, tech stack, how to run, screenshots
# [ ] At least one "interesting" technical challenge you solved

# ── THE JOB SEARCH REALITY ───────────────────────
# Entry-level conversion rates (rough):
# Applications → Phone Screen: ~10-15%
# Phone Screen → Technical: ~50%
# Technical → Offer: ~25%
# Apply to 100+ jobs. This is normal. Don't take rejections personally.

# ── WHERE TO APPLY ───────────────────────────────
# LinkedIn, Indeed, Wellfound (startups), Greenhouse, Lever
# Company websites directly (often bypass recruiters)
# Referrals: the highest conversion rate — NETWORK
# Local meetups, hackathons, open source contributions`,
        },
        { type: 'tip', title: 'Projects Beat GPA Every Time', content: 'A 3.2 GPA with 3 deployed projects beats a 4.0 with no projects. Employers want to see that you can BUILD things. A live, deployed project with a real GitHub history demonstrates more than any coursework. Start building now — even a simple CRUD app shows more than nothing.' },
        {
          type: 'keypoints', content: '',
          items: [
            'Resume goal: pass the 6-second skim test. One page. Quantify everything.',
            'Use action verbs + measurable impact: "Reduced load time by 40% by..."',
            'Projects section is your most important section as an entry-level candidate.',
            'Every project must be deployed live and have a clean README with screenshots.',
            'Apply to 100+ jobs — a 10% response rate is normal, not a sign of failure.',
            'Referrals convert at 5-10x the rate of cold applications. Attend meetups.',
          ],
        },
      ],
      exercises: [
        {
          id: 'job-3-ex1', type: 'coding', title: 'Resume Bullet Scorer',
          description: `Write a function scoreBullet(bullet) that rates the quality of a resume bullet point on a scale of 1-3.

Scoring:
- Score 3 (Strong): contains an action verb AND a number/metric
- Score 2 (Okay): contains an action verb but no number/metric
- Score 1 (Weak): no action verb or too generic

Action verbs list: built, developed, implemented, designed, optimized, reduced, increased, deployed, automated, led, created, architected

Examples:
• scoreBullet("Reduced API response time by 60% with Redis caching")  → 3
• scoreBullet("Built a React dashboard for user analytics")           → 2
• scoreBullet("Worked on the team project")                           → 1`,
          starterCode: `function scoreBullet(bullet) {
  const lower = bullet.toLowerCase();
  const actionVerbs = ['built', 'developed', 'implemented', 'designed', 'optimized', 'reduced', 'increased', 'deployed', 'automated', 'led', 'created', 'architected'];
  const hasVerb = actionVerbs.some(v => lower.includes(v));
  const hasMetric = /\\d/.test(bullet);  // contains a number
  // return 3, 2, or 1 based on scoring rules
}`,
          solution: `function scoreBullet(bullet) {
  const lower = bullet.toLowerCase();
  const actionVerbs = ['built', 'developed', 'implemented', 'designed', 'optimized', 'reduced', 'increased', 'deployed', 'automated', 'led', 'created', 'architected'];
  const hasVerb = actionVerbs.some(v => lower.includes(v));
  const hasMetric = /\\d/.test(bullet);
  if (hasVerb && hasMetric) return 3;
  if (hasVerb) return 2;
  return 1;
}`,
          testCases: [
            { input: ['Reduced API response time by 60% with Redis caching'], expected: 3 },
            { input: ['Built a React dashboard for user analytics'], expected: 2 },
            { input: ['Worked on the team project'], expected: 1 },
            { input: ['Deployed 3 microservices reducing infrastructure cost by 40%'], expected: 3 },
          ],
          hints: ['Check if any action verb appears in the lowercased bullet.', 'Check if a number appears with /\\d/.test(bullet).', 'Both present → 3, only verb → 2, neither → 1.'],
        },
        {
          id: 'job-3-ex2', type: 'project', title: 'Build & Deploy a Portfolio Project This Week',
          description: 'The most important exercise in this course: build something real and deploy it. This week, ship a project.',
          hints: [],
          projectSteps: [
            'Choose a project idea: Task manager, Budget tracker, Recipe app, Weather app, Quiz game.',
            'Scaffold it with: npx create-next-app@latest my-project (or any framework you prefer).',
            'Build the core functionality — CRUD operations, a database, and user interaction.',
            'Deploy to Vercel (free): push to GitHub, connect repo in vercel.com, click deploy.',
            'Write a README.md with: what it does, tech stack, features, how to run locally, live link.',
            'Add the project to your GitHub profile and LinkedIn. You have a portfolio now.',
          ],
        },
      ],
      quiz: [
        { question: 'What is the most important section of a resume for entry-level candidates with no work experience?', options: ['Education (GPA)', 'Hobbies', 'Projects', 'References'], correct: 2, explanation: 'Projects demonstrate that you can actually build things — the core skill employers want. A deployed project with real code is concrete evidence of ability, unlike GPA which measures performance on academic tests.' },
      ],
    },
  ],
};
