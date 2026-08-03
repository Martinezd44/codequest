import type { Lesson } from '../../types';

/**
 * Additional foundational Cybersecurity lessons, spread into securityTopic.
 * Existing lessons cover the CIA triad, SQL injection, XSS, and cryptography
 * basics. The separate Advanced Cybersecurity topic covers exploitation,
 * forensics, malware, and threat modelling in depth — these stay practical
 * and beginner-appropriate.
 */
export const securityExtraLessons: Lesson[] = [
  // ── 1. AUTHENTICATION ──────────────────────────────────────────────────────
  {
    id: 'sec-5',
    title: 'Authentication, Passwords & Sessions',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Authentication is where most real breaches begin — not through clever exploits but through a reused password, a missing rate limit, or a session that never expired. It is also the part of security every developer touches, so getting the fundamentals right has more practical impact than almost anything else you can learn.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Storing passwords correctly',
        content: `THE RULE: you never store a password. You store a verifier that
proves someone knew it, and which cannot be reversed.

  ✗ plaintext              one database leak exposes every account,
                           and people reuse passwords everywhere
  ✗ encrypted              reversible — if the key leaks, so do all
                           the passwords. Encryption is the wrong tool.
  ✗ MD5 / SHA-256          cryptographic hashes are designed to be FAST.
                           A GPU tries billions per second, so short and
                           common passwords fall almost immediately.
  ✓ bcrypt, scrypt, Argon2 deliberately SLOW, with a tunable cost, and
                           automatically salted.

SALT: a unique random value per password, stored alongside the hash.
  Without it, identical passwords produce identical hashes, so an
  attacker cracks one and gets every account using it — and precomputed
  rainbow tables work. With a per-user salt, every password must be
  attacked individually.
  bcrypt embeds the salt in its output, so there is no separate column:
    $2b$12$N9qo8uLOickgx2ZMRZoMye...
     │   │  └─ salt + hash
     │   └──── cost factor 12 = 2^12 iterations
     └──────── algorithm

  Tune the cost so verification takes roughly 100-250ms on your
  hardware, and raise it as hardware improves.

PEPPER (optional): a secret value added to every password, stored in
  the application config rather than the database. A database-only leak
  then yields hashes that cannot be attacked without also stealing the
  application secret.

MODERN PASSWORD POLICY (NIST guidance, which reversed older advice):
  ✓ require LENGTH (8+ minimum, 12+ better) and allow very long
  ✓ check against lists of known-breached passwords
  ✓ allow all characters, including spaces and emoji
  ✓ support password managers — never block paste
  ✗ mandatory periodic rotation: it drives people to Password1,
    Password2, and measurably weakens security
  ✗ forced composition rules: they produce predictable substitutions
    like P@ssw0rd rather than genuine entropy`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Sessions, MFA, and the flows people forget',
        content: `// ── SESSION MANAGEMENT ──────────────────────────────────────────
// Generate session ids with a CSPRNG, never Math.random():
const id = crypto.randomUUID();               // or randomBytes(32)

// Cookie flags carry most of the protection:
res.cookie('session', id, {
  httpOnly: true,     // JavaScript cannot read it -> XSS cannot steal it
  secure: true,       // HTTPS only
  sameSite: 'lax',    // CSRF protection
  maxAge: 1000 * 60 * 60 * 24,
});

// ⚠ REGENERATE THE SESSION ID ON LOGIN. Otherwise an attacker who
//   plants a known id beforehand (session fixation) is logged in as
//   the victim afterwards.
await req.session.regenerate();

// Expire sessions: an absolute maximum lifetime AND an idle timeout.
// Provide "log out everywhere", and invalidate other sessions on a
// password change — otherwise a stolen session survives the reset.

// ── RATE LIMITING is what stops credential stuffing ─────────────
// Attackers replay username/password pairs from other breaches. Without
// a limit they can try millions.
// Limit per ACCOUNT and per IP, with increasing delays. Watch for
// distributed attempts: many IPs, one account, or one IP across many
// accounts.

// ⚠ DO NOT REVEAL WHETHER AN ACCOUNT EXISTS
res.status(401).json({ error: 'Invalid email or password' });   // ✓
// "No account with that email" lets an attacker enumerate your users.
// The same applies to signup, password reset, and timing: compare
// against a dummy hash when the user is missing so the response takes
// the same time.

// ── MFA, from weakest to strongest ──────────────────────────────
//   SMS       better than nothing, but vulnerable to SIM swapping
//   TOTP      an authenticator app; good, and phishable via a proxy
//   Push      convenient; vulnerable to MFA fatigue (spamming prompts
//             until someone approves). Use number matching.
//   FIDO2 /   a hardware key or passkey. Origin-bound, so a phishing
//   passkey   site cannot produce a valid response. Phishing-resistant.

// ── PASSWORD RESET is an authentication path, so treat it as one ─
//   • a single-use, high-entropy token, hashed in the database
//   • short expiry (15-60 minutes)
//   • invalidate on use and on a subsequent password change
//   • invalidate all existing sessions afterwards
//   • never email the password itself`,
      },
      {
        type: 'warning',
        title: 'A password reset is a full authentication bypass if it is weak',
        content: 'A guessable token, a link that never expires, or a reset that does not invalidate existing sessions turns "forgot password" into a way in. It deserves the same scrutiny as the login form itself — and it is frequently the weakest path in an otherwise well-built system.',
      },
      {
        type: 'tip',
        title: 'Passkeys are the meaningful upgrade',
        content: 'Passkeys (FIDO2/WebAuthn) remove passwords and phishing at once: the credential is bound to your site\'s origin, so a lookalike domain cannot obtain anything usable. Adoption is now broad across browsers and platforms — offering them alongside passwords is one of the highest-value security changes available.',
      },
      {
        type: 'keypoints',
        items: [
          'Use bcrypt, scrypt, or Argon2 — deliberately slow and salted. Never fast hashes, never encryption.',
          'Salts make each password an individual attack and defeat rainbow tables.',
          'Modern policy favours length and breach checking over rotation and composition rules.',
          'Regenerate the session id on login to prevent session fixation.',
          'Rate limit per account and per IP; credential stuffing is the common attack.',
          'Never reveal whether an account exists, including through response timing.',
          'Password reset is an authentication path — single-use, short-lived, hashed tokens, and invalidate sessions.',
        ],
      },
    ],
    exercises: [
      {
        id: 'sec-5-ex1',
        title: 'Score Password Strength the Modern Way',
        description: 'Implement NIST-aligned checking. checkPassword(password, breachedList) returns { acceptable, reasons }. Push reasons in this order: "too short" if under 8 characters; "found in breach list" if the password appears in breachedList (case-sensitive); "repeats a single character" if the whole password is one repeated character. acceptable is true only when there are no reasons. Note there is deliberately no composition rule.',
        type: 'coding',
        starterCode: `function checkPassword(password, breachedList) {
  const reasons = [];
  // too short -> breached -> single repeated character
  return { acceptable: reasons.length === 0, reasons };
}`,
        solution: `function checkPassword(password, breachedList) {
  const reasons = [];

  if (password.length < 8) reasons.push('too short');
  if (breachedList.includes(password)) reasons.push('found in breach list');
  if (password.length > 0 && new Set(password).size === 1) {
    reasons.push('repeats a single character');
  }

  return { acceptable: reasons.length === 0, reasons };
}`,
        testCases: [
          {
            input: ['correct horse battery staple', ['password123']],
            expected: { acceptable: true, reasons: [] },
            label: 'Long passphrase passes without any symbol requirement',
          },
          {
            input: ['short', []],
            expected: { acceptable: false, reasons: ['too short'] },
            label: 'Under the length minimum',
          },
          {
            input: ['password123', ['password123']],
            expected: { acceptable: false, reasons: ['found in breach list'] },
            label: 'Known breached password rejected',
          },
          {
            input: ['aaaaaaaaaa', []],
            expected: { acceptable: false, reasons: ['repeats a single character'] },
            label: 'Long but zero entropy',
          },
        ],
        hints: [
          'new Set(password).size === 1 detects a single repeated character.',
          'Push reasons in the stated order so output is deterministic.',
          'Deliberately no "must contain a symbol" rule — that guidance was reversed.',
        ],
      },
      {
        id: 'sec-5-ex2',
        title: 'Rate Limit Login Attempts',
        description: 'Stop credential stuffing. checkLoginAttempts(attempts, maxPerAccount, maxPerIp) processes { account, ip, success } in order and returns the indexes of attempts that must be BLOCKED. An attempt is blocked when that account already has maxPerAccount prior FAILED attempts, or that IP already has maxPerIp prior failed attempts. A successful attempt resets that account\'s failure count. Blocked attempts do not add to any count.',
        type: 'coding',
        starterCode: `function checkLoginAttempts(attempts, maxPerAccount, maxPerIp) {
  // track failures per account and per ip; success clears the account
}`,
        solution: `function checkLoginAttempts(attempts, maxPerAccount, maxPerIp) {
  const accountFails = new Map();
  const ipFails = new Map();
  const blocked = [];

  attempts.forEach((a, i) => {
    const accountCount = accountFails.get(a.account) ?? 0;
    const ipCount = ipFails.get(a.ip) ?? 0;

    if (accountCount >= maxPerAccount || ipCount >= maxPerIp) {
      blocked.push(i);
      return;                       // blocked attempts are not counted
    }
    if (a.success) {
      accountFails.set(a.account, 0);
    } else {
      accountFails.set(a.account, accountCount + 1);
      ipFails.set(a.ip, ipCount + 1);
    }
  });
  return blocked;
}`,
        testCases: [
          {
            input: [[
              { account: 'a@x.com', ip: '1.1.1.1', success: false },
              { account: 'a@x.com', ip: '1.1.1.1', success: false },
              { account: 'a@x.com', ip: '1.1.1.1', success: false },
            ], 2, 10],
            expected: [2],
            label: 'Third attempt blocked after two failures',
          },
          {
            input: [[
              { account: 'a@x.com', ip: '1.1.1.1', success: false },
              { account: 'a@x.com', ip: '1.1.1.1', success: true },
              { account: 'a@x.com', ip: '1.1.1.1', success: false },
            ], 2, 10],
            expected: [],
            label: 'Success resets the account counter',
          },
          {
            input: [[
              { account: 'a@x.com', ip: '9.9.9.9', success: false },
              { account: 'b@x.com', ip: '9.9.9.9', success: false },
              { account: 'c@x.com', ip: '9.9.9.9', success: false },
            ], 10, 2],
            expected: [2],
            label: 'One IP spraying many accounts is caught by the IP limit',
          },
          { input: [[], 3, 10], expected: [], label: 'No attempts' },
        ],
        hints: [
          'Check both limits before processing the attempt.',
          'Return early on a block so it does not increment the counters.',
          'Test 3 is credential stuffing — the per-IP limit is what catches it.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why is SHA-256 a poor choice for password storage?',
        options: [
          'It produces hashes that are too short',
          'It is designed to be fast, so a GPU can try billions of candidates per second — password hashing needs a deliberately slow, salted algorithm like bcrypt or Argon2',
          'It is reversible',
          'It cannot handle long inputs',
        ],
        correct: 1,
        explanation: 'Speed is a virtue for general hashing and a liability for passwords. bcrypt, scrypt, and Argon2 have a tunable work factor so each verification takes a noticeable fraction of a second, which makes large-scale cracking impractical — and they salt automatically.',
      },
      {
        question: 'Why does modern guidance advise AGAINST forced periodic password rotation?',
        options: [
          'It is too expensive to implement',
          'People respond with predictable patterns like Password1, Password2, which is measurably weaker than one strong password kept until there is evidence of compromise',
          'Rotation breaks password managers',
          'It only applies to administrator accounts',
        ],
        correct: 1,
        explanation: 'NIST reversed the old advice after evidence that mandatory rotation degrades password quality. The better controls are length, checking against breach lists, and MFA — with rotation triggered by an actual indication of compromise rather than a calendar.',
      },
      {
        type: 'fill_blank',
        question: 'A per-user random [BLANK] means identical passwords produce different hashes, defeating rainbow tables. Regenerating the session id at login prevents session [BLANK].',
        blanks: ['salt', 'fixation'],
        explanation: 'Without a salt, cracking one common password compromises every account using it, and precomputed tables apply. Session fixation works when an attacker sets a known session id beforehand and the application keeps it after authentication — regenerating removes that path.',
      },
      {
        question: 'A login form returns "No account with that email" for unknown addresses. What is the problem?',
        options: [
          'It is helpful and poses no risk',
          'It allows user enumeration — an attacker can discover which addresses are registered and target them specifically. Return one generic message for both cases, and equalise response timing',
          'It is only a problem if the site has many users',
          'It breaks password managers',
        ],
        correct: 1,
        explanation: 'Distinguishing the two cases hands an attacker a list of valid accounts for credential stuffing or phishing. The same applies to signup and reset flows, and to timing — comparing against a dummy hash when the account does not exist keeps the response duration consistent.',
      },
    ],
  },

  // ── 2. SOCIAL ENGINEERING ──────────────────────────────────────────────────
  {
    id: 'sec-6',
    title: 'Social Engineering & the Human Layer',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'The majority of successful intrusions begin with a person, not a vulnerability. It is cheaper to convince someone to hand over a credential than to find a zero-day, and no firewall inspects persuasion. Recognising the techniques is genuinely protective, because they rely on you not noticing them in the moment.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The techniques, and the levers they pull',
        content: `PHISHING            mass email hoping someone clicks
SPEAR PHISHING      targeted, researched, personalised — far higher
                    success rate. Your public LinkedIn, conference talks,
                    and GitHub profile are the research material.
WHALING             aimed at executives, who have both authority and
                    assistants who act on their behalf
VISHING / SMISHING  voice and SMS. "This is IT, we need your code to
                    fix your account."
BEC                 Business Email Compromise. A convincing message from
                    a real or spoofed executive requesting an urgent
                    wire transfer or gift cards. Consistently among the
                    costliest categories of cybercrime.
PRETEXTING          an invented scenario: a new contractor, an auditor,
                    a delivery driver needing door access
BAITING             a USB drive left in a car park, or free software
                    with a payload
TAILGATING          walking in behind someone through a badge door,
                    hands full, looking like you belong
QUID PRO QUO        "free IT support" in exchange for your login

THE PSYCHOLOGICAL LEVERS — every one of these is designed to stop you
thinking carefully:

  AUTHORITY     appears to come from a manager, the CEO, or the police
  URGENCY       "the account closes in one hour"
  SCARCITY      "only three spots left"
  FEAR          "suspicious activity detected — verify immediately"
  LIKING        a friendly, familiar tone; a shared acquaintance
  RECIPROCITY   a small favour first, so refusing feels rude
  SOCIAL PROOF  "everyone on your team has already completed this"

⚠ URGENCY IS THE SINGLE MOST RELIABLE SIGNAL. Legitimate requests
  survive a delay. If a message insists you act immediately and quietly,
  that pressure is itself the warning — and it is deliberately there to
  prevent you from verifying.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Spotting it, and what to do',
        content: `EMAIL RED FLAGS
  • the display name and the actual address disagree
  • a lookalike domain: rnicrosoft.com (r-n), paypa1.com,
    company-support.com instead of company.com
  • generic greeting where a real sender would use your name
  • a link whose visible text differs from its destination — hover first
  • an unexpected attachment, especially .zip, .iso, .html, or a macro
    document
  • a reply-to address different from the sender
  • an urgent request that bypasses a normal process

⚠ MODERN PHISHING IS OFTEN WELL-WRITTEN. The advice about typos is
  outdated — generated text is fluent, and attackers proofread. Judge
  the REQUEST and the CONTEXT, not the grammar.

VERIFY OUT OF BAND — the single most effective habit
  Never use the contact details in the suspicious message. Phone the
  person on a number you already had, or ask in a channel you know is
  genuine. Two minutes of verification defeats nearly every BEC attempt.

AiTM PHISHING defeats ordinary MFA. A proxy page relays your login to
  the real site in real time, so your password AND your code are valid —
  and the attacker keeps the resulting session cookie. Codes are
  replayable; passkeys are not, because they are bound to the real
  origin and produce nothing usable for a lookalike domain.

IF YOU CLICK — speed matters far more than embarrassment
  1. Disconnect from the network
  2. Report it immediately. Do not quietly hope.
  3. Change the credentials involved, from a different device
  4. Revoke active sessions and tokens
  5. Tell anyone else who may have received it

  A culture where reporting is rewarded rather than punished is a real
  security control. People who fear blame delay reporting, and delay is
  what turns a contained click into a breach.

FOR DEVELOPERS SPECIFICALLY
  • fake recruiters sending "take-home assignments" containing malware
  • malicious dependencies and typosquatted packages
  • pull requests to open source projects with subtly hostile changes
  • support requests engineered to make you paste a token into a chat`,
      },
      {
        type: 'warning',
        title: 'Anyone can be phished, including you',
        content: 'Security professionals fall for well-constructed attacks. Believing you are immune is itself the vulnerability, because it removes the habit of verifying. Assume you will eventually be targeted convincingly and build a reflex instead: any request involving money, credentials, or access gets verified through a channel you already trusted.',
      },
      {
        type: 'tip',
        title: 'One rule covers most of it',
        content: 'Never act on a request for money, credentials, or access based solely on an inbound message — regardless of who it appears to be from. Verify through a channel you established independently. That one habit stops business email compromise, most phishing, and nearly all vishing.',
      },
      {
        type: 'keypoints',
        items: [
          'Most intrusions start with a person, because persuasion is cheaper than an exploit.',
          'Levers: authority, urgency, scarcity, fear, liking, reciprocity, social proof.',
          'Urgency combined with secrecy is the most reliable warning sign.',
          'Judge the request and context, not spelling — modern phishing is well written.',
          'Verify out of band using contact details you already had.',
          'AiTM proxies defeat SMS and TOTP; passkeys are origin-bound and resist them.',
          'Report immediately — a blame-free culture is a genuine security control.',
        ],
      },
    ],
    exercises: [
      {
        id: 'sec-6-ex1',
        title: 'Score a Suspicious Email',
        description: 'Build a phishing heuristic. scoreEmail(email) takes { fromDomain, expectedDomain, urgentLanguage, requestsCredentials, hasAttachment, linkDomain } and returns { score, flags }. Add in this order: domain mismatch (fromDomain !== expectedDomain) adds 40 and "sender domain mismatch"; requestsCredentials adds 30 and "requests credentials"; linkDomain !== expectedDomain adds 20 and "link points elsewhere"; urgentLanguage adds 10 and "urgency pressure"; hasAttachment adds 10 and "unexpected attachment".',
        type: 'coding',
        starterCode: `function scoreEmail(email) {
  // domain mismatch 40 -> credentials 30 -> link 20 -> urgency 10 -> attachment 10
}`,
        solution: `function scoreEmail(email) {
  let score = 0;
  const flags = [];

  if (email.fromDomain !== email.expectedDomain) {
    score += 40;
    flags.push('sender domain mismatch');
  }
  if (email.requestsCredentials) {
    score += 30;
    flags.push('requests credentials');
  }
  if (email.linkDomain !== email.expectedDomain) {
    score += 20;
    flags.push('link points elsewhere');
  }
  if (email.urgentLanguage) {
    score += 10;
    flags.push('urgency pressure');
  }
  if (email.hasAttachment) {
    score += 10;
    flags.push('unexpected attachment');
  }
  return { score, flags };
}`,
        testCases: [
          {
            input: [{
              fromDomain: 'paypa1.com', expectedDomain: 'paypal.com',
              urgentLanguage: true, requestsCredentials: true,
              hasAttachment: false, linkDomain: 'paypa1.com',
            }],
            expected: {
              score: 100,
              flags: ['sender domain mismatch', 'requests credentials', 'link points elsewhere', 'urgency pressure'],
            },
            label: 'Textbook phishing — lookalike domain',
          },
          {
            input: [{
              fromDomain: 'company.com', expectedDomain: 'company.com',
              urgentLanguage: false, requestsCredentials: false,
              hasAttachment: false, linkDomain: 'company.com',
            }],
            expected: { score: 0, flags: [] },
            label: 'Legitimate internal email',
          },
          {
            input: [{
              fromDomain: 'company.com', expectedDomain: 'company.com',
              urgentLanguage: true, requestsCredentials: false,
              hasAttachment: true, linkDomain: 'company.com',
            }],
            expected: { score: 20, flags: ['urgency pressure', 'unexpected attachment'] },
            label: 'Mild signals only — worth a second look',
          },
        ],
        hints: [
          'Accumulate score and flags together in the stated order.',
          'The domain checks carry the most weight because they are hardest to fake convincingly.',
          'A lookalike domain like paypa1.com is the highest-signal indicator.',
        ],
      },
      {
        id: 'sec-6-ex2',
        title: 'Detect Lookalike Domains',
        description: 'Homoglyph domains are the core phishing trick. isLookalike(domain, legitimate) returns true when domain is NOT equal to legitimate but becomes equal after normalising these common substitutions: "1" and "l" both become "l", "0" becomes "o", and "rn" becomes "m". Apply the "rn" replacement first, then the character swaps. Return false when the domains are identical.',
        type: 'coding',
        starterCode: `function isLookalike(domain, legitimate) {
  // normalise rn->m, then 1->l, 0->o; equal after normalising but not before
}`,
        solution: `function isLookalike(domain, legitimate) {
  if (domain === legitimate) return false;

  const normalise = (s) =>
    s.replaceAll('rn', 'm')
      .replaceAll('1', 'l')
      .replaceAll('0', 'o');

  return normalise(domain) === normalise(legitimate);
}`,
        testCases: [
          { input: ['paypa1.com', 'paypal.com'], expected: true, label: 'Digit one for letter l' },
          { input: ['rnicrosoft.com', 'microsoft.com'], expected: true, label: 'rn for m' },
          { input: ['g00gle.com', 'google.com'], expected: true, label: 'Zeros for o' },
          { input: ['paypal.com', 'paypal.com'], expected: false, label: 'The genuine domain is not a lookalike' },
          { input: ['example.com', 'paypal.com'], expected: false, label: 'Unrelated domain' },
        ],
        hints: [
          'Return false immediately when the strings are identical.',
          'Apply the two-character "rn" substitution before the single-character ones.',
          'Normalise BOTH sides so the comparison is symmetric.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Which signal is most reliably associated with a social engineering attempt?',
        options: [
          'Spelling and grammar mistakes',
          'Pressure to act immediately and without consulting anyone — urgency is engineered specifically to prevent verification',
          'An email sent outside working hours',
          'A message containing a link',
        ],
        correct: 1,
        explanation: 'The typo heuristic is outdated; modern phishing is fluent and proofread. Urgency is structural to the attack, because verification is what defeats it. Legitimate requests almost always survive a two-minute delay to confirm through another channel.',
      },
      {
        question: 'You receive an urgent payment request appearing to come from your CEO. What should you do?',
        options: [
          'Reply to the email asking for confirmation',
          'Verify out of band — call or message them using contact details you already had, never the ones in the message',
          'Complete it quickly to avoid delay',
          'Forward it to a colleague for an opinion',
        ],
        correct: 1,
        explanation: 'Replying reaches the attacker, since the reply-to address is under their control. Business email compromise depends on the recipient not verifying independently, so using a channel you established beforehand defeats it almost entirely.',
      },
      {
        type: 'fill_blank',
        question: 'A domain like rnicrosoft.com is a [BLANK] domain, exploiting characters that resemble others. An adversary-in-the-[BLANK] proxy relays a real login so that even a correct MFA code is captured.',
        blanks: ['lookalike', 'middle'],
        explanation: 'Homoglyph substitutions (rn for m, 1 for l, 0 for o) are hard to spot at a glance in a browser bar. AiTM proxies make SMS and TOTP insufficient because the codes are replayable in real time — passkeys resist this because they are cryptographically bound to the genuine origin.',
      },
      {
        question: 'An employee clicks a phishing link and reports it immediately. How should the organisation respond?',
        options: [
          'Discipline them to discourage recurrence',
          'Thank them and act fast — punishing reports teaches people to stay quiet, and delay is what turns a contained click into a breach',
          'Require them to retake training before they can work',
          'Publish their name as an example',
        ],
        correct: 1,
        explanation: 'Anyone can be phished by a sufficiently good attempt, and the variable that determines impact is how quickly it is reported. Blame produces silence and delay, which is far more damaging than the original click. Fast reporting is the behaviour you are trying to create.',
      },
    ],
  },

  // ── 3. PERSONAL SECURITY ───────────────────────────────────────────────────
  {
    id: 'sec-7',
    title: 'Securing Your Own Systems',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Your laptop holds source code, cloud credentials, SSH keys, and access to production. Developers are deliberately targeted for exactly that reason. This lesson is the practical checklist — most of it takes an afternoon once and then protects you indefinitely.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The essentials, roughly in order of value',
        content: `1. A PASSWORD MANAGER, used for everything
   Unique random passwords everywhere means one breached site cannot
   affect any other account. This single change removes credential
   stuffing as a threat to you. Use a long, memorable master
   passphrase and enable MFA on the manager itself.
   Bitwarden, 1Password, KeePassXC are all reasonable.

2. MFA ON EVERY ACCOUNT THAT SUPPORTS IT
   Priority order: email first — it can reset everything else — then
   cloud providers, GitHub, banking, and social accounts.
   Prefer a passkey or hardware key, then an authenticator app, then
   SMS. Save the recovery codes somewhere you can reach if you lose
   the device, or you will lock yourself out.

3. KEEP SOFTWARE UPDATED
   Most successful attacks use vulnerabilities that already have
   patches. Enable automatic updates for the OS, browser, and
   extensions. Browser extensions in particular have deep access and
   change ownership quietly — audit them occasionally and remove what
   you do not use.

4. FULL-DISK ENCRYPTION
   FileVault (macOS), BitLocker (Windows), LUKS (Linux). A stolen
   laptop is then an inconvenience rather than a data breach. Verify
   it is actually ON — it is not always enabled by default.

5. BACKUPS, TESTED
   3-2-1: three copies, two media, one off-site. Ransomware
   specifically seeks reachable backups, so keep one that is offline
   or immutable. A backup you have never restored is an assumption,
   not a backup.

6. LOCK YOUR SCREEN
   Unglamorous and genuinely effective in shared spaces.

7. BE DELIBERATE ABOUT PUBLIC WI-FI
   HTTPS protects the content of your traffic, so the old advice is
   overstated — but a hostile network still sees which sites you visit
   and can attempt downgrade or captive-portal tricks. Use a VPN you
   actually trust when it matters, and never ignore a certificate
   warning.`,
      },
      {
        type: 'code',
        language: 'bash',
        title: 'Developer-specific hygiene',
        content: `# ── SSH KEYS ────────────────────────────────────────────────────
ssh-keygen -t ed25519 -C "you@example.com"    # ed25519, not old RSA
# ALWAYS set a passphrase. An unprotected private key is a password
# written in plaintext — anyone who copies the file has your access.
chmod 600 ~/.ssh/id_ed25519                    # ssh refuses loose perms

# Use an agent so you type the passphrase once per session:
ssh-add ~/.ssh/id_ed25519

# Separate keys per context (personal, work, servers) so revoking one
# does not mean rotating all of them.

# ── SECRETS NEVER GO IN GIT ─────────────────────────────────────
echo ".env" >> .gitignore
# Install a pre-commit scanner so it is caught before it exists:
#   gitleaks, trufflehog, or git-secrets
# ⚠ If a secret IS committed: ROTATE IT FIRST. Public repositories are
#   scanned by bots within seconds, and the value stays in history,
#   in every clone, and in every fork. Cleaning history is housekeeping,
#   not remediation.

# ── SIGN YOUR COMMITS ───────────────────────────────────────────
git config --global commit.gpgsign true
# Otherwise anyone can author commits under your name and email.

# ── DEPENDENCIES ────────────────────────────────────────────────
npm audit                    # known vulnerabilities
npm ci                       # install exactly the lockfile in CI
# Check a package before adding it: downloads, last publish, open
# issues, and how many transitive dependencies it drags in. Watch for
# typosquats — "expres" instead of "express".

# ── SEPARATE WHAT MATTERS ───────────────────────────────────────
# Different credentials for dev and production. Do not carry
# production access on the same profile you browse the web with.
# Prefer short-lived cloud credentials over static keys.

# ── CHECK YOUR EXPOSURE ─────────────────────────────────────────
# haveibeenpwned.com for your addresses; enable notifications.
# Review authorised OAuth apps on GitHub and Google occasionally —
# people accumulate years of forgotten third-party access.`,
      },
      {
        type: 'warning',
        title: 'An SSH key without a passphrase is a plaintext credential',
        content: 'Anyone who obtains the file — through malware, a backup, a shared machine, or a synced folder — has your access with nothing further to break. The passphrase encrypts the key at rest, and an agent means you only type it once per session, so the cost is close to zero.',
      },
      {
        type: 'tip',
        title: 'Do the top three and you have covered most of it',
        content: 'A password manager, MFA on your email, and automatic updates address the large majority of realistic personal risk. Perfect security is unattainable and pursuing it tends to produce nothing; these three take an afternoon and change your actual exposure substantially.',
      },
      {
        type: 'keypoints',
        items: [
          'A password manager with unique passwords removes credential stuffing as a personal threat.',
          'Enable MFA on email first — it can reset everything else — and store the recovery codes.',
          'Most successful attacks exploit already-patched vulnerabilities; automate updates.',
          'Full-disk encryption turns a stolen laptop into an inconvenience rather than a breach.',
          'Backups need to be tested, and one copy must be offline or immutable.',
          'Always set an SSH key passphrase; separate keys per context.',
          'A committed secret is compromised — rotate first, then clean history.',
        ],
      },
    ],
    exercises: [
      {
        id: 'sec-7-ex1',
        title: 'Audit a Security Checklist',
        description: 'Prioritise what to fix first. auditSetup(setup) takes booleans { passwordManager, mfaOnEmail, autoUpdates, diskEncryption, testedBackups, sshPassphrase } and returns { risk, missing } where missing lists the failing items in priority order using these names: "password manager", "MFA on email", "automatic updates", "disk encryption", "tested backups", "SSH key passphrase". risk is "critical" when 4 or more are missing, "high" for 2-3, "moderate" for 1, and "low" for none.',
        type: 'coding',
        starterCode: `function auditSetup(setup) {
  // check in priority order, then band the risk by how many are missing
}`,
        solution: `function auditSetup(setup) {
  const CHECKS = [
    ['passwordManager', 'password manager'],
    ['mfaOnEmail', 'MFA on email'],
    ['autoUpdates', 'automatic updates'],
    ['diskEncryption', 'disk encryption'],
    ['testedBackups', 'tested backups'],
    ['sshPassphrase', 'SSH key passphrase'],
  ];

  const missing = CHECKS.filter(([key]) => !setup[key]).map(([, label]) => label);

  let risk;
  if (missing.length >= 4) risk = 'critical';
  else if (missing.length >= 2) risk = 'high';
  else if (missing.length === 1) risk = 'moderate';
  else risk = 'low';

  return { risk, missing };
}`,
        testCases: [
          {
            input: [{
              passwordManager: true, mfaOnEmail: true, autoUpdates: true,
              diskEncryption: true, testedBackups: true, sshPassphrase: true,
            }],
            expected: { risk: 'low', missing: [] },
            label: 'Everything in place',
          },
          {
            input: [{
              passwordManager: false, mfaOnEmail: false, autoUpdates: false,
              diskEncryption: false, testedBackups: true, sshPassphrase: true,
            }],
            expected: {
              risk: 'critical',
              missing: ['password manager', 'MFA on email', 'automatic updates', 'disk encryption'],
            },
            label: 'Four gaps is critical',
          },
          {
            input: [{
              passwordManager: true, mfaOnEmail: true, autoUpdates: true,
              diskEncryption: true, testedBackups: false, sshPassphrase: true,
            }],
            expected: { risk: 'moderate', missing: ['tested backups'] },
            label: 'One gap',
          },
        ],
        hints: [
          'Keep the checks in a fixed array so the order is deterministic.',
          'filter for the failures, then map to the display names.',
          'Band the risk after counting.',
        ],
      },
      {
        id: 'sec-7-ex2',
        title: 'Detect Reused Passwords Across Accounts',
        description: 'Password reuse is what makes one breach spread. findReuse(accounts, breachedSites) takes { site, passwordHash } and returns { reusedHashes, atRiskSites }. reusedHashes lists hashes used on more than one site, in first-seen order. atRiskSites lists sites that share a hash with any site in breachedSites but are NOT themselves breached, in input order.',
        type: 'coding',
        starterCode: `function findReuse(accounts, breachedSites) {
  // hashes appearing on 2+ sites; then sites sharing a hash with a breach
}`,
        solution: `function findReuse(accounts, breachedSites) {
  const counts = new Map();
  for (const a of accounts) {
    counts.set(a.passwordHash, (counts.get(a.passwordHash) ?? 0) + 1);
  }

  const reusedHashes = [];
  const seen = new Set();
  for (const a of accounts) {
    if (counts.get(a.passwordHash) > 1 && !seen.has(a.passwordHash)) {
      seen.add(a.passwordHash);
      reusedHashes.push(a.passwordHash);
    }
  }

  const breached = new Set(breachedSites);
  const compromisedHashes = new Set(
    accounts.filter(a => breached.has(a.site)).map(a => a.passwordHash)
  );
  const atRiskSites = accounts
    .filter(a => !breached.has(a.site) && compromisedHashes.has(a.passwordHash))
    .map(a => a.site);

  return { reusedHashes, atRiskSites };
}`,
        testCases: [
          {
            input: [[
              { site: 'forum.com', passwordHash: 'h1' },
              { site: 'bank.com', passwordHash: 'h1' },
              { site: 'mail.com', passwordHash: 'h2' },
            ], ['forum.com']],
            expected: { reusedHashes: ['h1'], atRiskSites: ['bank.com'] },
            label: 'Breached forum password also protects the bank',
          },
          {
            input: [[
              { site: 'a.com', passwordHash: 'h1' },
              { site: 'b.com', passwordHash: 'h2' },
            ], ['a.com']],
            expected: { reusedHashes: [], atRiskSites: [] },
            label: 'Unique passwords contain the breach',
          },
          {
            input: [[{ site: 'a.com', passwordHash: 'h1' }], []],
            expected: { reusedHashes: [], atRiskSites: [] },
            label: 'Nothing breached',
          },
        ],
        hints: [
          'Count hash occurrences first, then walk the accounts to preserve order.',
          'A site is at risk if it shares a hash with a breached site but is not breached itself.',
          'Test 2 is exactly why a password manager matters.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Which single change most reduces your personal risk from data breaches?',
        options: [
          'Using a VPN at all times',
          'A password manager with a unique password per site — one breached service can then never affect any other account',
          'Changing all passwords every 30 days',
          'Disabling JavaScript in the browser',
        ],
        correct: 1,
        explanation: 'Credential stuffing works because people reuse passwords: attackers replay pairs from one breach against every other service. Unique random passwords eliminate that entirely. A VPN addresses a different and much narrower threat, and forced rotation actively degrades password quality.',
      },
      {
        question: 'Why should MFA be enabled on your email account first?',
        options: [
          'Email providers are attacked more often',
          'Email can reset the password on almost every other account, so compromising it compromises everything downstream',
          'It is the easiest to set up',
          'Email contains the most personal data',
        ],
        correct: 1,
        explanation: 'Your inbox is the recovery mechanism for the rest of your digital life. An attacker with it does not need any other password — they simply request a reset. Securing it first protects every account that depends on it.',
      },
      {
        type: 'fill_blank',
        question: 'Full-[BLANK] encryption means a stolen laptop is an inconvenience rather than a data breach. An SSH private key must always have a [BLANK], or the file itself is a usable credential.',
        blanks: ['disk', 'passphrase'],
        explanation: 'FileVault, BitLocker, and LUKS make the drive unreadable without authentication, which is why encryption status matters more than physical security. An unprotected SSH key grants access to anyone who copies it — from a backup, a synced folder, or malware.',
      },
      {
        question: 'You accidentally committed an API key and pushed it to a public repository. What is the first thing to do?',
        options: [
          'Rewrite git history to remove it',
          'Rotate the key immediately — public repos are scanned by bots within seconds, so assume it is already compromised. History cleanup comes afterwards',
          'Make the repository private',
          'Delete the commit from the GitHub UI',
        ],
        correct: 1,
        explanation: 'Removing the file does not remove it from history, forks, or clones, and automated scanners find committed credentials almost immediately. Only revoking the credential actually stops access; scrubbing history is tidying up after the real fix.',
      },
    ],
  },

  // ── 4. SECURE CODING ───────────────────────────────────────────────────────
  {
    id: 'sec-8',
    title: 'Secure Coding Practices',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Most vulnerabilities are written by ordinary developers doing ordinary work, not introduced by attackers. A handful of habits — validating at the boundary, encoding for the destination, and authorizing every request — prevent the large majority of them, and they cost almost nothing once they are automatic.',
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Validate input, encode output',
        content: `// ── VALIDATE AT THE BOUNDARY, WITH AN ALLOWLIST ─────────────────
// ✗ DENYLIST: you are guessing every bad input. You will miss some.
if (input.includes('<script>')) reject();     // <SCRIPT>, <img onerror>, ...

// ✓ ALLOWLIST: define what is VALID and reject everything else.
const schema = z.object({
  email: z.string().email(),
  age: z.number().int().min(0).max(150),
  role: z.enum(['user', 'editor']),      // 'admin' is simply not accepted
});
const result = schema.safeParse(req.body);
if (!result.success) return res.status(422).json({ errors: result.error.issues });

// Validate TYPE, RANGE, LENGTH, and FORMAT. Length matters more than
// people expect: an unbounded field is a denial-of-service vector and
// a storage problem.

// ⚠ MASS ASSIGNMENT — binding the whole body to a model lets a caller
//   set fields you never intended:
//     POST { "name": "Ana", "role": "admin", "credits": 999999 }
//   Bind explicitly, or use a schema that omits privileged fields.
const { name, email } = result.data;      // ✓ only what you meant

// ── ENCODE FOR THE DESTINATION ──────────────────────────────────
// The SAME value needs different treatment depending on where it goes.
element.textContent = userInput;                  // HTML body — inert
db.query('SELECT * FROM u WHERE id = $1', [id]);  // SQL — parameterized
execFile('convert', [filename]);                  // shell — no shell at all
encodeURIComponent(value);                        // URL component
// There is no single "sanitize()" that is correct everywhere. Encoding
// for HTML does not protect a SQL query, and vice versa.

// ── FAIL SECURELY ───────────────────────────────────────────────
// ✗ an error path that grants access
let allowed = true;
try { allowed = await checkPermission(user, doc); } catch { /* keeps true */ }

// ✓ default to denied; an error means no access
let allowed2 = false;
try { allowed2 = await checkPermission(user, doc); } catch { allowed2 = false; }`,
      },
      {
        type: 'code',
        language: 'javascript',
        title: 'Authorization, secrets, and dependencies',
        content: `// ── AUTHORIZE EVERY REQUEST, AGAINST THE OBJECT ─────────────────
// Authentication answers "who are you". Authorization answers "may you
// do this to THIS record". Missing the second is the most common
// serious web vulnerability there is.

// ✗ authenticated, but not authorized for this specific order
app.get('/api/orders/:id', requireAuth, async (req, res) => {
  const order = await db.orders.findById(req.params.id);
  res.json(order);                     // any logged-in user reads any order
});

// ✓ scope the QUERY to the caller — not a check after fetching
app.get('/api/orders/:id', requireAuth, async (req, res) => {
  const order = await db.orders.findOne({
    id: req.params.id,
    userId: req.user.id,
  });
  if (!order) return res.status(404).end();   // 404, not 403 — do not
  res.json(order);                            // confirm it exists
});

// Check on the SERVER. Hiding a button in the UI is not access control;
// the endpoint is still reachable with curl.

// ── SECRETS ─────────────────────────────────────────────────────
const key = process.env.API_KEY;       // never a literal in source
if (!key) throw new Error('API_KEY is required');   // fail loudly at boot

// Never log them. Redact structured logs, and remember that error
// objects and request dumps often contain headers and bodies.
logger.info({ userId, action });        // ✓
logger.info({ user });                  // ✗ may include a token or hash

// ── DEPENDENCIES ────────────────────────────────────────────────
// Most of your shipped code is code you did not write.
//   • commit the lockfile; use "npm ci" in CI so builds are exact
//   • enable Dependabot or Renovate and actually merge the updates
//   • before adding a package, look at what it drags in transitively
//   • pin base images and CI actions by digest, not a moving tag

// ── SAFE DEFAULTS BEAT VIGILANCE ────────────────────────────────
// The highest-leverage thing you can do is make the safe path the easy
// one, so a developer who was not thinking about security still writes
// secure code:
//   • a data layer where raw SQL is awkward and parameterization is default
//   • a template engine that escapes automatically
//   • one shared authorization helper instead of hand-rolled checks
//   • secure cookie flags set centrally, not per route
//   • linting that fails the build on dangerous patterns`,
      },
      {
        type: 'warning',
        title: 'Client-side validation is UX, never security',
        content: 'Every check in the browser can be bypassed with devtools or a direct request — an attacker never runs your JavaScript. Validate in the browser for fast feedback, and validate again on the server because that is the only place the rule is actually enforced.',
      },
      {
        type: 'tip',
        title: 'Ask three questions in every code review',
        content: 'Where does untrusted input enter, and is it validated against an allowlist? Where does it leave, and is it encoded for that specific destination? And is every request authorized against the specific object it touches? Those three catch most of what matters.',
      },
      {
        type: 'keypoints',
        items: [
          'Validate with an allowlist at the boundary — denylists always miss cases.',
          'Bind request fields explicitly to avoid mass assignment.',
          'Encode for the destination; there is no universal sanitize function.',
          'Fail securely — default to denied, and an error must not grant access.',
          'Authorize every request against the specific object, scoping the query rather than checking afterwards.',
          'Secrets come from the environment, fail loudly if missing, and never reach logs.',
          'Safe defaults protect developers who were not thinking about security.',
        ],
      },
    ],
    exercises: [
      {
        id: 'sec-8-ex1',
        title: 'Allowlist Validation',
        description: 'Denylists miss cases; allowlists cannot. validateInput(value, rules) returns { valid, errors } checking in this order: "wrong type" when typeof value does not match rules.type; "too long" when rules.maxLength is set and the string exceeds it; "not permitted" when rules.allowed is set and the value is not in it; "out of range" when rules.min or rules.max is set and a number falls outside. valid is true only with no errors.',
        type: 'coding',
        starterCode: `function validateInput(value, rules) {
  const errors = [];
  // wrong type -> too long -> not permitted -> out of range
  return { valid: errors.length === 0, errors };
}`,
        solution: `function validateInput(value, rules) {
  const errors = [];

  if (typeof value !== rules.type) {
    errors.push('wrong type');
    return { valid: false, errors };     // later checks assume the type
  }
  if (rules.maxLength !== undefined && typeof value === 'string' && value.length > rules.maxLength) {
    errors.push('too long');
  }
  if (rules.allowed !== undefined && !rules.allowed.includes(value)) {
    errors.push('not permitted');
  }
  if (typeof value === 'number') {
    if ((rules.min !== undefined && value < rules.min) ||
        (rules.max !== undefined && value > rules.max)) {
      errors.push('out of range');
    }
  }
  return { valid: errors.length === 0, errors };
}`,
        testCases: [
          {
            input: ['user', { type: 'string', allowed: ['user', 'editor'] }],
            expected: { valid: true, errors: [] },
            label: 'Permitted role',
          },
          {
            input: ['admin', { type: 'string', allowed: ['user', 'editor'] }],
            expected: { valid: false, errors: ['not permitted'] },
            label: 'Privilege escalation attempt rejected by the allowlist',
          },
          {
            input: [200, { type: 'number', min: 0, max: 150 }],
            expected: { valid: false, errors: ['out of range'] },
            label: 'Numeric range enforced',
          },
          {
            input: [42, { type: 'string' }],
            expected: { valid: false, errors: ['wrong type'] },
            label: 'Type mismatch stops further checks',
          },
          {
            input: ['aaaaaa', { type: 'string', maxLength: 3 }],
            expected: { valid: false, errors: ['too long'] },
            label: 'Length bound',
          },
        ],
        hints: [
          'Return early on a type mismatch — the later checks assume the type is right.',
          'Only apply maxLength to strings and min/max to numbers.',
          'An allowlist is what makes "admin" impossible to submit.',
        ],
      },
      {
        id: 'sec-8-ex2',
        title: 'Strip Privileged Fields From a Request Body',
        description: 'Prevent mass assignment. pickAllowed(body, allowedFields) returns a new object containing only the keys listed in allowedFields that are actually present in body, preserving allowedFields order. Everything else — including privileged fields like role or credits — is silently dropped. Return {} when body is null or not an object.',
        type: 'coding',
        starterCode: `function pickAllowed(body, allowedFields) {
  // copy only the permitted keys that exist, in allowedFields order
}`,
        solution: `function pickAllowed(body, allowedFields) {
  if (!body || typeof body !== 'object') return {};

  const out = {};
  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      out[field] = body[field];
    }
  }
  return out;
}`,
        testCases: [
          {
            input: [{ name: 'Ana', email: 'a@x.com', role: 'admin' }, ['name', 'email']],
            expected: { name: 'Ana', email: 'a@x.com' },
            label: 'role is dropped — mass assignment blocked',
          },
          {
            input: [{ name: 'Ana' }, ['name', 'email']],
            expected: { name: 'Ana' },
            label: 'Absent permitted fields are simply omitted',
          },
          {
            input: [{ credits: 999999 }, ['name']],
            expected: {},
            label: 'Nothing permitted was supplied',
          },
          { input: [null, ['name']], expected: {}, label: 'Null body' },
        ],
        hints: [
          'Iterate the ALLOWED list, not the body keys — that is what makes it an allowlist.',
          'hasOwnProperty avoids picking up inherited properties.',
          'Dropping silently is fine here; the field was never part of the contract.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why is an allowlist better than a denylist for input validation?',
        options: [
          'Allowlists are faster to evaluate',
          'A denylist requires you to anticipate every malicious input and will always miss encodings and variants; an allowlist defines what is valid and rejects everything else by default',
          'Denylists are deprecated',
          'Allowlists produce better error messages',
        ],
        correct: 1,
        explanation: 'Blocking "<script>" misses "<SCRIPT>", "<img onerror=...>", encoded variants, and whatever appears next year. Specifying that a role must be exactly "user" or "editor" cannot be bypassed, because anything else simply fails.',
      },
      {
        question: 'An endpoint fetches a record by id and returns it to any authenticated user. What is missing?',
        options: [
          'Rate limiting',
          'Object-level authorization — the query must be scoped to the caller, so a user cannot read another user\'s record by changing the id',
          'Input sanitization',
          'HTTPS',
        ],
        correct: 1,
        explanation: 'Authentication established who they are; nothing established that this particular record is theirs. Scope the query itself (WHERE id = ? AND user_id = ?) rather than fetching then checking, and return 404 rather than 403 so you do not confirm the record exists.',
      },
      {
        type: 'fill_blank',
        question: 'Binding an entire request body to a model allows [BLANK] assignment, where a caller sets fields like role that you never intended. Code should fail [BLANK] — an error in a permission check must result in denial, not access.',
        blanks: ['mass', 'securely'],
        explanation: 'Explicitly picking permitted fields removes the whole class. Failing securely means the default is denied and every error path leads to denial — a permission check that throws must not leave an "allowed" flag set to true.',
      },
      {
        question: 'What makes "secure defaults" more effective than security training alone?',
        options: [
          'Training is too expensive',
          'They protect every developer automatically — if the easy path is parameterized queries and auto-escaping templates, insecure code largely does not get written in the first place',
          'Defaults cannot be overridden',
          'They satisfy compliance requirements',
        ],
        correct: 1,
        explanation: 'Training relies on everyone remembering under deadline pressure, indefinitely. A data layer where raw SQL is awkward, a template engine that escapes by default, and one shared authorization helper mean the secure behaviour happens whether or not anyone was thinking about it.',
      },
    ],
  },

  // ── 5. PRIVACY ─────────────────────────────────────────────────────────────
  {
    id: 'sec-9',
    title: 'Privacy, Data Protection & Compliance',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Security is about keeping data from the wrong people. Privacy is about what you collect, why, and for how long — including from the right people. Regulations like GDPR turned that into a legal obligation with real penalties, and the engineering decisions are made long before the lawyers get involved.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The principles that drive the engineering',
        content: `DATA MINIMISATION — collect only what you actually need for a stated
  purpose. The most reliable way to avoid leaking a data point is not to
  hold it. "We might want it later" is not a purpose, and it converts
  every future breach into a larger one.

PURPOSE LIMITATION — data collected for one reason cannot be quietly
  repurposed. Email addresses gathered for order confirmations are not
  automatically a marketing list.

STORAGE LIMITATION — delete it when the purpose ends. Define retention
  per data type and automate the deletion; nobody does it by hand.

ACCURACY — people can correct data about themselves.

INTEGRITY AND CONFIDENTIALITY — encrypt in transit and at rest,
  restrict access, and log who accessed what.

ACCOUNTABILITY — be able to DEMONSTRATE compliance, not merely claim it.

WHAT COUNTS AS PERSONAL DATA is broader than people expect:
  obvious    name, email, phone, address, government id
  identifiers  IP address, device id, cookie id, account id
  sensitive  health, biometrics, ethnicity, religion, sexual
             orientation, political views, trade union membership
             (a special category with stricter rules)
  derived    location history, purchase history, behavioural profiles

  ⚠ PSEUDONYMISED IS NOT ANONYMOUS. Replacing a name with user_8823 is
    still personal data if you hold the mapping — and "anonymised" data
    is frequently re-identifiable by combining a few attributes. Real
    anonymisation is difficult and is a much stronger claim than most
    systems can honestly make.

INDIVIDUAL RIGHTS you may have to implement as features:
  ACCESS      export everything you hold about them, in a usable format
  RECTIFY     correct inaccuracies
  ERASE       delete on request ("right to be forgotten"), subject to
              legal retention obligations
  PORTABILITY export in a machine-readable, transferable format
  OBJECT      opt out of certain processing, including profiling

  ⚠ Deletion has to reach backups, logs, analytics, caches, search
    indexes, and third-party processors. Systems that never planned for
    it discover that a user record is scattered across a dozen places.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Building it in, and handling a breach',
        content: `PRIVACY BY DESIGN — decisions that are cheap now and expensive later:
  • do not collect the field at all if you do not need it
  • separate identifying data from behavioural data
  • encrypt sensitive columns, with keys managed separately
  • soft-delete with a scheduled hard delete, so erasure is one operation
  • put a retention period on every table when you create it
  • log ACCESS to personal data, not just changes
  • use production-like but synthetic data in development — copying the
    production database to a laptop is a very common and serious leak

CONSENT, where it applies, must be:
  freely given, specific, informed, and unambiguous, with an affirmative
  action. Pre-ticked boxes and "by using this site you agree" do not
  qualify, and withdrawing consent must be as easy as giving it.
  Non-essential cookies generally require consent BEFORE they are set.

TRANSFERS AND PROCESSORS
  Every third party that touches personal data — analytics, email,
  hosting, support tooling — is part of your compliance surface. Cross-
  border transfers have their own requirements. That free analytics
  script is a data-sharing decision.

BREACH RESPONSE — the timelines are short
  GDPR requires notifying the supervisory authority within 72 HOURS of
  becoming aware, and notifying affected individuals without undue delay
  when the risk to them is high. Other regimes differ, but all are
  measured in days.

  You cannot meet that if you cannot answer, quickly:
    • what data was accessed?
    • whose data was it?
    • when did it happen, and is it still happening?
  Which means the logging and inventory work has to exist beforehand.

  ⚠ The engineering decisions that determine whether you can answer
    those questions are made years earlier. An access log you did not
    build is not available during the incident.

REGIMES YOU WILL ENCOUNTER
  GDPR (EU/UK), CCPA/CPRA (California), HIPAA (US health), PCI-DSS (card
  data — contractual rather than statutory), and a growing set of
  national laws. The underlying engineering — minimise, encrypt,
  restrict, log, delete — is broadly the same across all of them.`,
      },
      {
        type: 'warning',
        title: 'Copying production data to a development machine is a breach waiting to happen',
        content: 'It is routine, convenient, and puts real people\'s data on unencrypted laptops, in shared folders, and in backups nobody tracks. Use synthetic or masked data for development. If production data is genuinely required for a specific investigation, treat that as an audited, time-limited exception rather than a habit.',
      },
      {
        type: 'tip',
        title: 'The question to ask before adding a field',
        content: 'What specific purpose does this serve, and what happens if it leaks? A date of birth collected "for personalisation" is an identity-theft building block you now have to protect forever. Not collecting it is free, permanent, and requires no ongoing effort.',
      },
      {
        type: 'keypoints',
        items: [
          'Minimise collection, limit purpose, and set retention — the safest data is what you never held.',
          'Personal data includes IP addresses, device ids, and derived profiles, not just names.',
          'Pseudonymised data is still personal data; genuine anonymisation is hard.',
          'Access, rectification, erasure, and portability may need to be built as features.',
          'Deletion must reach backups, logs, analytics, caches, and third parties.',
          'Consent must be affirmative, specific, and as easy to withdraw as to give.',
          'Breach notification is measured in days — the logging that makes it possible must already exist.',
        ],
      },
    ],
    exercises: [
      {
        id: 'sec-9-ex1',
        title: 'Classify Data Sensitivity',
        description: 'Drive handling from classification. classifyField(fieldName) returns "sensitive" for health, biometric, ethnicity, religion, or politicalView; "identifying" for email, phone, ssn, address, fullName, or ipAddress; "behavioural" for pageViews, clickHistory, or searchTerms; otherwise "non-personal". Compare names exactly as given.',
        type: 'coding',
        starterCode: `function classifyField(fieldName) {
  // sensitive -> identifying -> behavioural -> non-personal
}`,
        solution: `function classifyField(fieldName) {
  const SENSITIVE = ['health', 'biometric', 'ethnicity', 'religion', 'politicalView'];
  const IDENTIFYING = ['email', 'phone', 'ssn', 'address', 'fullName', 'ipAddress'];
  const BEHAVIOURAL = ['pageViews', 'clickHistory', 'searchTerms'];

  if (SENSITIVE.includes(fieldName)) return 'sensitive';
  if (IDENTIFYING.includes(fieldName)) return 'identifying';
  if (BEHAVIOURAL.includes(fieldName)) return 'behavioural';
  return 'non-personal';
}`,
        testCases: [
          { input: ['health'], expected: 'sensitive', label: 'Special category data' },
          { input: ['ipAddress'], expected: 'identifying', label: 'An IP address is personal data' },
          { input: ['clickHistory'], expected: 'behavioural', label: 'Behavioural profile' },
          { input: ['productSku'], expected: 'non-personal', label: 'Not about a person' },
        ],
        hints: [
          'Three lookup lists checked in order of strictness.',
          'IP addresses count as personal data under GDPR — a common surprise.',
          'Default to non-personal only when nothing matches.',
        ],
      },
      {
        id: 'sec-9-ex2',
        title: 'Apply Retention Policies',
        description: 'Retention has to be automated. expiredRecords(records, policies, today) takes records as { id, type, createdDaysAgo } and policies as a map of type to retention days, returning the ids of records older than their policy allows, in input order. A record whose type has no policy is never expired (it needs a human decision, not a default deletion).',
        type: 'coding',
        starterCode: `function expiredRecords(records, policies, today) {
  // createdDaysAgo > policies[type] -> expired; no policy -> keep
}`,
        solution: `function expiredRecords(records, policies, today) {
  return records
    .filter(r => {
      const limit = policies[r.type];
      if (limit === undefined) return false;   // no policy: do not auto-delete
      return r.createdDaysAgo > limit;
    })
    .map(r => r.id);
}`,
        testCases: [
          {
            input: [
              [{ id: 'r1', type: 'log', createdDaysAgo: 100 }, { id: 'r2', type: 'log', createdDaysAgo: 10 }],
              { log: 90 },
              0,
            ],
            expected: ['r1'],
            label: 'Only the record past its retention period',
          },
          {
            input: [
              [{ id: 'r1', type: 'invoice', createdDaysAgo: 5000 }],
              { log: 90 },
              0,
            ],
            expected: [],
            label: 'No policy means no automatic deletion',
          },
          {
            input: [
              [{ id: 'r1', type: 'session', createdDaysAgo: 30 }],
              { session: 30 },
              0,
            ],
            expected: [],
            label: 'Exactly at the limit is still retained',
          },
          { input: [[], { log: 90 }, 0], expected: [], label: 'Nothing stored' },
        ],
        hints: [
          'A missing policy must not default to deletion — that would destroy data with legal retention needs.',
          'Use strictly greater than so a record exactly at the limit survives one more day.',
          'filter then map keeps it readable.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why is data minimisation the most effective privacy control?',
        options: [
          'It reduces storage costs',
          'Data you never collected cannot be breached, subpoenaed, misused, or require deletion — every other control is ongoing effort that can fail',
          'It speeds up queries',
          'It is legally required in all jurisdictions',
        ],
        correct: 1,
        explanation: 'Encryption, access control, and retention policies all need to keep working indefinitely and can each be misconfigured. Not holding the field is a one-time decision that cannot fail, and it shrinks the impact of every future incident.',
      },
      {
        question: 'You replace names with identifiers like user_8823 but keep the mapping. Is that data anonymous?',
        options: [
          'Yes, names are removed',
          'No — it is pseudonymised, which is still personal data because you hold the mapping and it can be re-identified',
          'Yes, provided the mapping is encrypted',
          'Only if you also remove email addresses',
        ],
        correct: 1,
        explanation: 'Anonymisation means re-identification is not reasonably possible by anyone. Holding the key means it plainly is, so the data remains in scope for every obligation. Genuine anonymisation is difficult, and combining a few attributes often re-identifies supposedly anonymous datasets.',
      },
      {
        type: 'fill_blank',
        question: 'GDPR requires notifying the supervisory authority within [BLANK] hours of becoming aware of a breach. The principle of purpose [BLANK] means data collected for one reason cannot be quietly reused for another.',
        blanks: ['72', 'limitation'],
        explanation: 'Seventy-two hours is short enough that you cannot build the necessary logging afterwards — knowing what was accessed and whose data it was has to be answerable already. Purpose limitation is why order-confirmation emails are not automatically a marketing list.',
      },
      {
        question: 'A user exercises their right to erasure. Which is most often overlooked?',
        options: [
          'The primary database row',
          'Copies in backups, logs, analytics platforms, caches, search indexes, and third-party processors',
          'The user interface',
          'Their password hash',
        ],
        correct: 1,
        explanation: 'The main record is the easy part. Personal data spreads to log lines, analytics events, cached responses, search indexes, and every processor you send data to. Systems that did not plan for deletion discover it is scattered across a dozen places, some of which are append-only.',
      },
    ],
  },

  // ── 6. CTF & CAREERS ───────────────────────────────────────────────────────
  {
    id: 'sec-10',
    title: 'CTF Preparation & Security Careers',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'Capture the Flag competitions are the standard way people build practical security skill, and they are legal, structured, and genuinely fun. They are also a credible portfolio: writeups demonstrate reasoning in a way a certificate cannot, and hiring managers in this field read them.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'CTF formats and categories',
        content: `FORMATS
  JEOPARDY     independent challenges by category, worth points.
               Nearly all beginner-friendly events use this format.
  ATTACK-DEFENSE  each team runs identical vulnerable services, and must
               patch their own while exploiting everyone else's. Intense,
               and best attempted after some jeopardy experience.
  KING OF THE HILL  hold control of a machine against other teams.

CATEGORIES, and what each actually trains

  WEB          SQL injection, XSS, SSRF, authentication and access
               control flaws, deserialization. The most directly
               applicable to a development career.
  CRYPTO       weak or misused primitives — reused nonces, ECB patterns,
               small RSA exponents, padding oracles. Almost never
               "break AES"; nearly always "they used it wrongly".
  REVERSING    work out what a binary does. Ghidra, IDA, or a debugger.
  PWN          binary exploitation: overflows, format strings, ROP.
               The steepest learning curve, and the most respected.
  FORENSICS    recover information from packet captures, disk images,
               memory dumps, or corrupted files.
  OSINT        find information from public sources.
  MISC         steganography, esoteric encodings, puzzles.

A REALISTIC PROGRESSION
  1. picoCTF — designed for beginners, permanently available, excellent
     progression. Start here.
  2. OverTheWire Bandit — Linux and shell fundamentals, and genuinely
     the best introduction to working in a terminal.
  3. PortSwigger Web Security Academy — free, structured, and the best
     web security material available anywhere.
  4. TryHackMe — guided rooms with explanations.
  5. HackTheBox — less guidance; a step up.
  6. Live CTFs via ctftime.org, ideally with a team.

  ⚠ Do not grind one category. Breadth first: the categories share more
    technique than they appear to, and knowing which tool applies is
    most of the skill.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'How to actually solve challenges, and where the careers are',
        content: `A WORKING METHOD
  1. ENUMERATE THOROUGHLY. Most failures are missed information, not
     missed cleverness. Read every page, view source, check headers,
     robots.txt, comments, and error messages. Run "strings" on
     anything binary. Look at what the challenge NAME hints at.
  2. FORM A HYPOTHESIS. "The filter blocks single quotes, so it is
     probably a string context I need to escape differently."
  3. TEST ONE THING AT A TIME. Changing three things teaches nothing.
  4. TIMEBOX. Stuck for an hour with no new information? Move on and
     return. Fresh eyes solve a surprising proportion.
  5. READ THE WRITEUPS AFTERWARDS, including for challenges you solved.
     This is where most of the learning happens — you will consistently
     find a simpler path than yours.

  TOOLS WORTH KNOWING EARLY
    CyberChef      encoding, decoding, hashing, and analysis in a browser
    Burp Suite     intercepting proxy — essential for web
    Ghidra         free NSA decompiler for reversing
    Wireshark      packet analysis
    pwntools       Python exploit development
    john / hashcat password cracking

⚠ LEGAL AND ETHICAL BOUNDARY — this matters more than any technique.
  Practise ONLY on systems you own or are explicitly authorised to
  test. CTF platforms, deliberately vulnerable applications, and your
  own lab are fine. Scanning or attacking anything else is a criminal
  offence in most jurisdictions regardless of intent, and "I was just
  learning" is not a defence. Programmes that invite testing publish
  a scope — read it and stay inside it.

CAREER PATHS
  APPLICATION SECURITY  review code, threat model, build tooling.
                        The most natural move from software engineering.
  PENETRATION TESTING   authorised offensive testing against a scope
  SECURITY ENGINEERING  build and operate defensive systems
  SOC ANALYST / DFIR    monitor, triage, and investigate incidents
  GRC                   governance, risk, compliance, audit
  RESEARCH              vulnerability discovery, tooling, publication

  BREAKING IN: development experience is a genuine advantage, not a
  detour — appsec needs people who have actually shipped software.
  Certifications: Security+ for fundamentals, OSCP for hands-on
  offensive credibility. A portfolio of writeups, a tool you built,
  and demonstrated curiosity generally outweighs certificates alone.
  Bug bounty on programmes with a published scope is legal, real
  practice, and occasionally paid.`,
      },
      {
        type: 'warning',
        title: 'Only test what you are authorised to test',
        content: 'Unauthorised access and scanning are criminal offences in most jurisdictions — including the US Computer Fraud and Abuse Act and the UK Computer Misuse Act — and intent is not a defence. Use CTF platforms, deliberately vulnerable applications, your own lab, or a bug bounty programme whose published scope explicitly permits it. Careers have ended over a curious scan.',
      },
      {
        type: 'tip',
        title: 'Write up everything, including failures',
        content: 'A writeup forces you to articulate why the approach worked, which is where the understanding consolidates. Publishing them builds a portfolio that demonstrates reasoning rather than asserting skill — and writeups of challenges you did not solve, explaining what you tried and what you learned afterwards, are often more impressive than clean successes.',
      },
      {
        type: 'keypoints',
        items: [
          'Jeopardy CTFs are the beginner-friendly format; start with picoCTF and OverTheWire Bandit.',
          'Categories: web, crypto, reversing, pwn, forensics, OSINT, misc — go broad before deep.',
          'Crypto challenges are almost always misuse of primitives, not breaking the algorithm.',
          'Enumerate thoroughly; most failures are missed information rather than missing cleverness.',
          'Timebox when stuck, and read writeups even for challenges you solved.',
          'Only test systems you own or are explicitly authorised to test — intent is not a legal defence.',
          'Development experience is an advantage for application security, and writeups beat certificates alone.',
        ],
      },
    ],
    exercises: [
      {
        id: 'sec-10-ex1',
        title: 'Decode a Layered CTF Flag',
        description: 'Challenges routinely stack encodings. decodeChain(input, steps) applies each step in order and returns the result: "reverse" reverses the string; "rot13" applies ROT13 to letters only, preserving case and leaving other characters alone; "swapcase" swaps the case of every letter. Return the input unchanged if steps is empty.',
        type: 'coding',
        starterCode: `function decodeChain(input, steps) {
  // apply reverse / rot13 / swapcase in order
}`,
        solution: `function decodeChain(input, steps) {
  const rot13 = (s) => s.replace(/[a-zA-Z]/g, (c) => {
    const base = c <= 'Z' ? 65 : 97;
    return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
  });

  const swapcase = (s) => s.replace(/[a-zA-Z]/g, (c) =>
    c === c.toLowerCase() ? c.toUpperCase() : c.toLowerCase()
  );

  let out = input;
  for (const step of steps) {
    if (step === 'reverse') out = out.split('').reverse().join('');
    else if (step === 'rot13') out = rot13(out);
    else if (step === 'swapcase') out = swapcase(out);
  }
  return out;
}`,
        testCases: [
          { input: ['uryyb', ['rot13']], expected: 'hello', label: 'ROT13 is its own inverse' },
          { input: ['olleh', ['reverse']], expected: 'hello', label: 'Reverse' },
          { input: ['HELLO', ['swapcase']], expected: 'hello', label: 'Swap case' },
          {
            input: ['olleu', ['reverse', 'rot13']],
            expected: 'hryyb',
            label: 'Two steps applied in order',
          },
          { input: ['flag{x}', []], expected: 'flag{x}', label: 'No steps' },
        ],
        hints: [
          'ROT13 must leave digits and braces untouched — flags contain both.',
          'Handle upper and lower case with different base char codes.',
          'Apply the steps strictly in the given order.',
        ],
      },
      {
        id: 'sec-10-ex2',
        title: 'Check a Target Against an Authorised Scope',
        description: 'Staying in scope is the difference between research and a crime. isInScope(target, scope) returns true only when target appears in scope.allowed (exact match, or a wildcard entry like "*.example.com" matching any subdomain) AND is not listed in scope.excluded. Exclusions always win. A wildcard does not match the bare domain itself.',
        type: 'coding',
        starterCode: `function isInScope(target, scope) {
  // excluded always wins; allowed supports exact and *.domain wildcards
}`,
        solution: `function isInScope(target, scope) {
  if ((scope.excluded ?? []).includes(target)) return false;

  return (scope.allowed ?? []).some((entry) => {
    if (entry === target) return true;
    if (entry.startsWith('*.')) {
      const suffix = entry.slice(1);            // ".example.com"
      return target.endsWith(suffix) && target !== entry.slice(2);
    }
    return false;
  });
}`,
        testCases: [
          {
            input: ['app.example.com', { allowed: ['*.example.com'], excluded: [] }],
            expected: true,
            label: 'Subdomain covered by the wildcard',
          },
          {
            input: ['admin.example.com', { allowed: ['*.example.com'], excluded: ['admin.example.com'] }],
            expected: false,
            label: 'Explicit exclusion overrides the wildcard',
          },
          {
            input: ['example.com', { allowed: ['*.example.com'], excluded: [] }],
            expected: false,
            label: 'Wildcard does not cover the bare domain',
          },
          {
            input: ['other.com', { allowed: ['*.example.com'], excluded: [] }],
            expected: false,
            label: 'Out of scope entirely',
          },
          {
            input: ['example.com', { allowed: ['example.com'], excluded: [] }],
            expected: true,
            label: 'Exact match',
          },
        ],
        hints: [
          'Check exclusions first and return immediately.',
          'For "*.example.com", the suffix to match is ".example.com".',
          'Test 3 matters — bug bounty scopes routinely list subdomains but not the apex.',
        ],
      },
    ],
    quiz: [
      {
        question: 'What do CTF cryptography challenges usually require?',
        options: [
          'Breaking AES or RSA mathematically',
          'Exploiting MISUSE — a reused nonce, ECB mode, a tiny RSA exponent, a padding oracle. The primitives are sound; the implementation is not',
          'Brute-forcing keys',
          'Quantum computing techniques',
        ],
        correct: 1,
        explanation: 'Modern primitives are not breakable in a competition. What is breakable is how they were used, and that mirrors reality — real-world cryptographic failures are overwhelmingly implementation and mode-of-operation errors rather than broken algorithms.',
      },
      {
        question: 'You are stuck on a challenge for two hours with no progress. What is the best move?',
        options: [
          'Keep going until it breaks',
          'Move to another challenge and come back later — fresh perspective solves a surprising share, and you gain points elsewhere meanwhile',
          'Look up the answer immediately',
          'Attack the scoring server instead',
        ],
        correct: 1,
        explanation: 'Extended fixation produces tunnel vision, and you stop generating new hypotheses. Switching context and returning later is a genuinely effective technique. Reading the writeup afterwards is also valuable — but after you have exhausted your own ideas.',
      },
      {
        type: 'fill_blank',
        question: 'Practise only on systems you own or are explicitly [BLANK] to test — intent is not a legal defence. In a jeopardy CTF, [BLANK] thoroughly first, because most failures are missed information rather than missing cleverness.',
        blanks: ['authorised', 'enumerate'],
        explanation: 'Unauthorised access and scanning are criminal offences under laws such as the CFAA and the Computer Misuse Act. And in competition, the answer is usually visible in page source, headers, comments, or a challenge name — reading carefully beats reaching for tools.',
      },
      {
        question: 'What best demonstrates security skill to a hiring manager?',
        options: [
          'A long list of certifications',
          'A portfolio of CTF writeups, a tool you built, or documented research — they show reasoning, whereas a certificate only asserts a result',
          'Years of experience in any IT role',
          'A high ranking on a single platform',
        ],
        correct: 1,
        explanation: 'Certifications open doors and Security+ or OSCP are genuinely useful, but writeups let someone see how you think — the enumeration, the failed hypotheses, the reasoning. In this field that is read and valued, and development experience is a real advantage rather than a detour.',
      },
    ],
  },
];
