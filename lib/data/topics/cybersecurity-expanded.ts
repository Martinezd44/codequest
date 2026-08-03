import type { Topic } from '../../types';
import { cybersecurityAdvancedExtraLessons } from './cybersecurity-advanced-expanded';

export const cybersecurityAdvancedTopic: Topic = {
  id: 'cybersecurity-advanced',
  title: 'Cybersecurity: Crypto & Reverse Engineering',
  description: 'Go deep into cryptographic systems, break classical ciphers, understand modern encryption, and reverse engineer compiled binaries.',
  icon: '🔐',
  color: 'bg-violet-500/10',
  textColor: 'text-violet-400',
  borderColor: 'border-violet-500/30',
  difficulty: 'Advanced',
  tags: ['Cryptography', 'Reverse Engineering', 'Assembly', 'CTF', 'Web Exploitation', 'Forensics', 'Malware Analysis', 'Cloud Security', 'Threat Modelling'],
  lessons: [

    // ── LESSON 1: CRYPTOGRAPHY FUNDAMENTALS ──────────────────────────────────
    {
      id: 'cyb-adv-1',
      title: 'Cryptography Fundamentals',
      duration: '45 min',
      sections: [
        {
          type: 'text',
          content: 'Cryptography is the mathematics of keeping secrets. Every HTTPS connection, every password hash, every signed software update, and every end-to-end encrypted message relies on cryptographic primitives that took decades of research to develop. Understanding how they work — and more importantly, how they break — is the foundation of real security engineering.',
        },
        {
          type: 'text',
          content: 'There are three families of cryptographic primitives: symmetric encryption (same key for encrypt and decrypt), hash functions (one-way, fixed-size output), and asymmetric encryption (public/private key pair). Each has a specific role, and combining them correctly is what real cryptosystems do.',
        },
        {
          type: 'code',
          language: 'python',
          title: 'Classical ciphers — and why they all break',
          content: `# ── Caesar Cipher — shift every letter by N ──────────────────────────
def caesar_encrypt(text, shift):
    result = []
    for c in text:
        if c.isalpha():
            base = ord('A') if c.isupper() else ord('a')
            result.append(chr((ord(c) - base + shift) % 26 + base))
        else:
            result.append(c)
    return ''.join(result)

def caesar_decrypt(text, shift):
    return caesar_encrypt(text, -shift)

# Breaking Caesar: only 25 possible keys — brute force in microseconds
def caesar_crack(ciphertext):
    for shift in range(26):
        plain = caesar_decrypt(ciphertext, shift)
        print(f"Shift {shift:2d}: {plain}")

# ── Vigenère Cipher — repeating key XOR in alphabet space ────────────
def vigenere_encrypt(text, key):
    key = key.upper()
    result, ki = [], 0
    for c in text:
        if c.isalpha():
            shift = ord(key[ki % len(key)]) - ord('A')
            base = ord('A') if c.isupper() else ord('a')
            result.append(chr((ord(c.upper()) - ord('A') + shift) % 26 + base))
            ki += 1
        else:
            result.append(c)
    return ''.join(result)

# Breaking Vigenère: Kasiski test finds key length, then frequency analysis per column
# Still trivially broken by a computer — polyalphabetic ≠ secure

# ── XOR Cipher — the simplest modern cipher ───────────────────────────
def xor_cipher(data: bytes, key: bytes) -> bytes:
    return bytes(b ^ key[i % len(key)] for i, b in enumerate(data))

msg = b"Hello, crypto!"
key = b"\\x42"   # single-byte key — trivially broken by trying all 256 values
enc = xor_cipher(msg, key)
dec = xor_cipher(enc, key)   # XOR is its own inverse
assert dec == msg

# Breaking single-byte XOR: try all 256 keys, score English-ness of plaintext
def break_single_byte_xor(ciphertext: bytes) -> tuple:
    english_freq = " etaoinshrdlu"
    best_score, best_key, best_plain = 0, 0, b""
    for key in range(256):
        plain = xor_cipher(ciphertext, bytes([key]))
        score = sum(chr(b).lower() in english_freq for b in plain)
        if score > best_score:
            best_score, best_key, best_plain = score, key, plain
    return best_key, best_plain`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Hashing — one-way functions, password storage, integrity',
          content: `import hashlib
import hmac
import secrets

# ── Cryptographic hash functions ──────────────────────────────────────
# Properties: deterministic, fast, one-way (pre-image resistant),
# collision resistant (hard to find two inputs with same hash)

data = b"hello world"
print(hashlib.md5(data).hexdigest())      # 5eb63bbbe...  (BROKEN — don't use)
print(hashlib.sha1(data).hexdigest())     # 2aae6c69...   (BROKEN for security)
print(hashlib.sha256(data).hexdigest())   # b94d27b9...   (SECURE — use this)
print(hashlib.sha512(data).hexdigest())   # 309ecc48...   (SECURE, longer)
print(hashlib.sha3_256(data).hexdigest()) # Different design, also secure

# Hashing files — never load the whole file at once
def hash_file(path: str) -> str:
    h = hashlib.sha256()
    with open(path, 'rb') as f:
        for chunk in iter(lambda: f.read(65536), b''):
            h.update(chunk)   # update incrementally
    return h.hexdigest()

# ── WRONG: storing passwords as plain SHA-256 ─────────────────────────
# Attackers pre-compute SHA-256 of every common password (rainbow tables)
# This is how millions of passwords from breached databases are cracked

# ── CORRECT: bcrypt / Argon2 for passwords ────────────────────────────
# pip install bcrypt argon2-cffi
import bcrypt

password = b"s3cr3t!"
hashed = bcrypt.hashpw(password, bcrypt.gensalt(rounds=12))
# hashed looks like: $2b$12$...  (includes salt + work factor)

# To verify at login:
assert bcrypt.checkpw(password, hashed)       # True
assert not bcrypt.checkpw(b"wrong", hashed)   # False

# Why bcrypt? It is deliberately SLOW (0.1–1 second per hash).
# An attacker cracking offline can only try 1–10 hashes/second/GPU,
# vs SHA-256 which runs at 10+ BILLION hashes/second.

# ── HMAC — authenticated hash (proves who created it) ─────────────────
secret_key = secrets.token_bytes(32)    # 32 random bytes
message = b"transfer $100 to Alice"
mac = hmac.new(secret_key, message, hashlib.sha256).hexdigest()
# Verifying:
expected = hmac.new(secret_key, message, hashlib.sha256).hexdigest()
assert hmac.compare_digest(mac, expected)   # use compare_digest, NOT ==
# compare_digest prevents timing attacks (== short-circuits on first mismatch)`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Symmetric encryption — AES and why mode matters',
          content: `from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from cryptography.hazmat.backends import default_backend
import os

# ── WHY ECB MODE IS BROKEN ────────────────────────────────────────────
# AES-ECB encrypts each 16-byte block INDEPENDENTLY.
# Same plaintext block → same ciphertext block.
# An attacker can see patterns in the ciphertext (the famous ECB penguin).

# ── AES-CBC (better, but tricky) ─────────────────────────────────────
# Each block XORed with previous ciphertext before encrypting.
# Requires padding (PKCS7) and careful IV handling.
# Vulnerable to padding oracle attacks if MAC is not checked first.

# ── AES-GCM (the right choice for almost everything) ──────────────────
# GCM = Galois/Counter Mode
# Provides BOTH confidentiality AND authenticity in one operation.
# If the ciphertext is tampered with, decryption raises an exception.

key = AESGCM.generate_key(bit_length=256)   # 32 random bytes
aesgcm = AESGCM(key)

# Encrypt
nonce = os.urandom(12)   # 12 bytes, NEVER reuse with same key
plaintext = b"Top secret message"
aad = b"header data (authenticated but not encrypted)"
ciphertext = aesgcm.encrypt(nonce, plaintext, aad)

# Decrypt (raises InvalidTag if tampered)
recovered = aesgcm.decrypt(nonce, ciphertext, aad)
assert recovered == plaintext
print("Decrypted:", recovered.decode())

# What to store: nonce + ciphertext + aad (the key stays secret)
# Format: nonce (12 bytes) || ciphertext+tag (len+16 bytes)
stored = nonce + ciphertext

# ── Key derivation from a password ────────────────────────────────────
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
import base64

password = b"user-password"
salt = os.urandom(16)
kdf = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32,
                  salt=salt, iterations=600_000)
key = kdf.derive(password)   # 32 bytes suitable for AES-256
# Store salt alongside ciphertext; derive same key at decrypt time`,
        },
        {
          type: 'warning',
          content: 'Never implement AES, RSA, or SHA from scratch. Cryptographic implementations contain subtle timing, padding, and side-channel vulnerabilities that are invisible to non-experts. Always use a well-audited library: cryptography (Python), libsodium (C), or the Web Crypto API (browser). The rule: "Don\'t Roll Your Own Crypto" (DRYOC).',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Cryptography Fundamentals',
          items: [
            'Classical ciphers (Caesar, Vigenère, XOR) are all broken. Use AES-256-GCM for symmetric encryption.',
            'Hash functions are one-way. MD5 and SHA-1 are broken for security (collision attacks). Use SHA-256 or SHA-3.',
            'NEVER store passwords as plain hashes — rainbow tables crack them instantly. Use bcrypt, scrypt, or Argon2.',
            'AES-GCM provides both encryption and authentication. If you need confidentiality, you almost always also need integrity.',
            'HMAC authenticates messages. Use hmac.compare_digest() for comparison — never == (timing attack vulnerability).',
          ],
        },
      ],
      exercises: [
        {
          id: 'cyb-adv-1-ex1',
          title: 'Break Single-Byte XOR',
          description: 'A message was encrypted with a single-byte XOR key. Given the hex-encoded ciphertext, find the key by scoring each of the 256 possible decryptions by English letter frequency. Return the key (number 0-255).',
          type: 'coding',
          starterCode: `function breakSingleByteXOR(hexCiphertext) {
  // hex string → array of byte values (Buffer doesn't exist in the browser)
  const bytes = [];
  for (let i = 0; i < hexCiphertext.length; i += 2) {
    bytes.push(parseInt(hexCiphertext.slice(i, i + 2), 16));
  }
  const ENGLISH = ' etaoinshrdlucmfwypvbgkjqxz';
  // Try all 256 keys, score each decryption by frequency of common English chars
  // Return the key (0-255) that produces the most English-looking plaintext
}`,
          solution: `function breakSingleByteXOR(hexCiphertext) {
  const bytes = [];
  for (let i = 0; i < hexCiphertext.length; i += 2) {
    bytes.push(parseInt(hexCiphertext.slice(i, i + 2), 16));
  }
  const ENGLISH = ' etaoinshrdlucmfwypvbgkjqxz';
  let bestScore = -1, bestKey = 0;
  for (let key = 0; key < 256; key++) {
    let score = 0;
    for (const b of bytes) {
      if (ENGLISH.includes(String.fromCharCode(b ^ key).toLowerCase())) score++;
    }
    if (score > bestScore) { bestScore = score; bestKey = key; }
  }
  return bestKey;
}`,
          testCases: [
            { input: ['1b37373331363f78151b7f2b783431333d78397828372d363c78373e783a393b3736'], expected: 88, label: 'Cryptopals set 1 challenge 3' },
            { input: ['4b5e5e4b49410a4b5e0a4e4b5d44'], expected: 42, label: '"attack at dawn" XOR 42' },
          ],
          hints: ['XOR each byte with the candidate key', 'Score = count of bytes that decode to common English characters'],
        },
        {
          id: 'cyb-adv-1-ex2',
          title: 'Timing-Safe Comparison',
          description: 'Implement a timing-safe string comparison that always takes the same amount of time regardless of where strings differ — preventing timing oracle attacks. Return true only if both strings are identical.',
          type: 'coding',
          starterCode: `function timingSafeEqual(a, b) {
  // Must NOT short-circuit on first differing character
  // Must take the same time whether strings differ at position 0 or position 99
}`,
          solution: `function timingSafeEqual(a, b) {
  if (a.length !== b.length) {
    // Still do the full comparison to avoid length-based timing leak
    b = a; // compare a against itself — always false below due to length check
    let result = 1; // 1 = not equal
    for (let i = 0; i < a.length; i++) result |= 0; // dummy work
    return false;
  }
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}`,
          testCases: [
            { input: ['abc', 'abc'], expected: true },
            { input: ['abc', 'abd'], expected: false },
            { input: ['hello', 'hell'], expected: false },
            { input: ['', ''], expected: true },
          ],
          hints: ['Use XOR to compare characters — XOR is 0 only when bytes are equal', 'OR all differences together — if any bit is set, strings differ'],
        },
      ],
      quiz: [
        {
          type: 'multiple_choice',
          question: 'Why is it dangerous to use AES in ECB (Electronic Codebook) mode even though AES itself is secure?',
          options: [
            'ECB mode uses a weaker version of AES',
            'ECB encrypts each 16-byte block independently with the same key, so identical plaintext blocks produce identical ciphertext blocks. Patterns in the plaintext are preserved in the ciphertext — this is demonstrated by the "ECB penguin" where an image encrypted in ECB mode still shows the penguin outline.',
            'ECB mode does not support key lengths above 128 bits',
            'ECB mode is slower than other modes',
          ],
          correct: 1,
          explanation: 'AES-ECB\'s fatal flaw: block independence. A 1MB file consists of thousands of 16-byte blocks. If two blocks have the same content (like padding or repeated headers), they produce the same ciphertext block. An attacker can detect these patterns, identify repeated content, and in some cases manipulate individual blocks without knowledge of the key. AES-CBC, CTR, and GCM modes chain blocks together so each block\'s ciphertext depends on all previous blocks.',
        },
        {
          type: 'multiple_choice',
          question: 'Why is SHA-256(password) an insecure way to store passwords, even though SHA-256 itself is a secure hash function?',
          options: [
            'SHA-256 can be reversed to recover the original password',
            'SHA-256 is too slow for password hashing',
            'SHA-256 is extremely fast — attackers can compute billions of hashes per second using GPUs, enabling them to precompute hashes for all common passwords (rainbow tables) or brute-force all short passwords in hours. Password hashing algorithms like bcrypt are deliberately slow (0.1–1 second each), limiting attackers to thousands of attempts per second instead of billions.',
            'SHA-256 outputs are too short to be secure',
          ],
          correct: 2,
          explanation: 'Security is about making attacks impractical. A modern GPU can compute 10+ billion SHA-256 hashes per second. An attacker who steals a password database can try every password under 8 characters in hours. Bcrypt with cost factor 12 takes ~100ms per hash — the same GPU can only try ~10 per second. That is a 1,000,000,000x slowdown. This is why password hashing deliberately uses slow algorithms with configurable work factors that you increase as hardware gets faster.',
        },
      ],
    },

    // ── LESSON 2: PUBLIC-KEY CRYPTOGRAPHY & PKI ──────────────────────────────
    {
      id: 'cyb-adv-2',
      title: 'Public-Key Cryptography & TLS',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'Public-key cryptography solves the key distribution problem: how do two parties who have never met securely establish a shared secret over a public channel? The answer is a mathematical trapdoor: operations that are easy to perform but computationally infeasible to reverse. This underpins HTTPS, SSH, code signing, cryptocurrencies, and email encryption.',
        },
        {
          type: 'code',
          language: 'python',
          title: 'RSA — the mathematics of public-key encryption',
          content: `# RSA works on the difficulty of factoring the product of two large primes.
# NEVER implement RSA from scratch — this is for conceptual understanding ONLY.
# In practice, always use RSA-OAEP for encryption, RSA-PSS for signatures.

# The RSA "recipe" (simplified, small numbers for illustration):
# 1. Choose two large primes p and q
p, q = 61, 53
n = p * q           # n = 3233  (the modulus, public)
phi = (p-1) * (q-1) # phi = 3120

# 2. Choose e: small number coprime to phi (65537 is standard in production)
e = 17

# 3. Compute d: modular inverse of e mod phi  (private key)
# d * e ≡ 1 (mod phi)
from math import gcd
def mod_inverse(e, phi):
    for d in range(2, phi):
        if (d * e) % phi == 1:
            return d
d = mod_inverse(e, phi)   # d = 2753

print(f"Public key:  (e={e}, n={n})")
print(f"Private key: (d={d}, n={n})")

# Encrypt:  c = m^e mod n
# Decrypt:  m = c^d mod n
m = 65    # message (must be < n)
c = pow(m, e, n)       # c = 2790
recovered = pow(c, d, n)  # m = 65
assert recovered == m

# Why factoring n is hard at real key sizes:
# n = p * q, but p and q are each ~2048 bits (617 decimal digits).
# Best known factoring algorithms on a 2048-bit n:
# Would take longer than the age of the universe on current computers.

# ── RSA in practice with the cryptography library ─────────────────────
from cryptography.hazmat.primitives.asymmetric import rsa, padding
from cryptography.hazmat.primitives import hashes, serialization

# Generate a key pair
private_key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
public_key = private_key.public_key()

# Encrypt with public key (only private key can decrypt)
ciphertext = public_key.encrypt(
    b"Secret message",
    padding.OAEP(mgf=padding.MGF1(hashes.SHA256()), algorithm=hashes.SHA256(), label=None)
)
plaintext = private_key.decrypt(ciphertext, padding.OAEP(
    mgf=padding.MGF1(hashes.SHA256()), algorithm=hashes.SHA256(), label=None
))`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Digital signatures — proving authenticity and integrity',
          content: `from cryptography.hazmat.primitives.asymmetric import rsa, padding, ec
from cryptography.hazmat.primitives import hashes, serialization

# ── RSA Signature ──────────────────────────────────────────────────────
private_key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
public_key = private_key.public_key()

message = b"Deploy v2.3.1 to production — authorized by Alice"

# Sign: private key signs the HASH of the message (not the message itself)
signature = private_key.sign(
    message,
    padding.PSS(mgf=padding.MGF1(hashes.SHA256()), salt_length=padding.PSS.MAX_LENGTH),
    hashes.SHA256()
)
print(f"Signature: {signature.hex()[:32]}...")

# Verify: anyone with the public key can verify the signature
try:
    public_key.verify(
        signature,
        message,
        padding.PSS(mgf=padding.MGF1(hashes.SHA256()), salt_length=padding.PSS.MAX_LENGTH),
        hashes.SHA256()
    )
    print("Signature VALID — message is authentic and unmodified")
except Exception:
    print("Signature INVALID — message was tampered or wrong key")

# ── ECDSA — faster, smaller keys (used by TLS, SSH, Bitcoin) ──────────
# EC keys are much smaller for equivalent security:
# RSA-3072 ≈ EC-256 in security level
private_key_ec = ec.generate_private_key(ec.SECP256R1())
signature_ec = private_key_ec.sign(message, ec.ECDSA(hashes.SHA256()))

# What signatures prove:
# 1. AUTHENTICITY: message came from whoever holds the private key
# 2. INTEGRITY: message has not been modified since signing
# What signatures do NOT prove:
# - That the private key holder is who they claim to be (that needs a certificate)`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Diffie-Hellman key exchange & TLS handshake',
          content: `# Diffie-Hellman: two parties establish a shared secret
# over a public channel without ever sending the secret itself.

# The math (simplified):
# Public: prime p, generator g (everyone knows these)
p, g = 23, 5

# Alice picks a secret a, sends A = g^a mod p
a = 6         # Alice's secret
A = pow(g, a, p)   # A = 8  (Alice sends this publicly)

# Bob picks a secret b, sends B = g^b mod p
b = 15        # Bob's secret
B = pow(g, b, p)   # B = 19  (Bob sends this publicly)

# Alice computes shared secret: B^a mod p
alice_secret = pow(B, a, p)   # 19^6 mod 23 = 2

# Bob computes shared secret: A^b mod p
bob_secret = pow(A, b, p)     # 8^15 mod 23 = 2

assert alice_secret == bob_secret  # Both compute 2!
# An attacker who sees p, g, A, B must solve the discrete log problem
# to find a or b — computationally infeasible at real key sizes.

# ── TLS 1.3 Handshake (simplified) ────────────────────────────────────
# Step 1: Client sends ClientHello
#   - Supported cipher suites: [TLS_AES_256_GCM_SHA384, ...]
#   - Supported key exchange groups: [X25519, secp256r1, ...]
#   - Client random (32 bytes)
#   - Client's DH public key share

# Step 2: Server sends ServerHello
#   - Chosen cipher suite
#   - Server random
#   - Server's DH public key share

# Step 3: Both sides compute the shared secret using ECDH
# Step 4: Server sends Certificate (public key + signature chain to root CA)
# Step 5: Server sends CertificateVerify (signs transcript with its private key)
# Step 6: Both derive session keys from shared secret + randoms
# Step 7: All subsequent traffic encrypted with AES-256-GCM

# Inspect a real TLS handshake:
import subprocess
# openssl s_client -connect google.com:443 -tls1_3 shows the full handshake
# Wireshark can decode TLS if you provide the session keys`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'PKI and Certificates — the web of trust',
          content: `# A certificate answers: "I trust that this public key belongs to example.com"
# It is a public key + metadata + a signature by a Certificate Authority (CA)
# Your browser ships with ~150 trusted root CAs built in

# Certificate chain for https://github.com:
# Root CA (DigiCert Global Root CA)
#   ↓ signs
# Intermediate CA (DigiCert TLS Hybrid ECC SHA384 2020 CA1)
#   ↓ signs
# Leaf cert (github.com) — expires every 90 days

# Inspect a real certificate:
import ssl, socket

def inspect_cert(hostname, port=443):
    context = ssl.create_default_context()
    with socket.create_connection((hostname, port)) as sock:
        with context.wrap_socket(sock, server_hostname=hostname) as ssock:
            cert = ssock.getpeercert()
            print(f"Subject: {cert['subject']}")
            print(f"Issuer:  {cert['issuer']}")
            print(f"Expires: {cert['notAfter']}")
            print(f"SANs:    {cert.get('subjectAltName', [])}")
            print(f"Cipher:  {ssock.cipher()}")

inspect_cert("github.com")

# Certificate Transparency (CT) — public log of all issued certs
# Every cert must be logged in a public append-only log.
# Anyone can check if a cert was issued for their domain.
# Search: crt.sh/?q=github.com shows every cert ever issued for github.com

# HSTS — HTTP Strict Transport Security
# Response header: Strict-Transport-Security: max-age=31536000; includeSubDomains
# Tells browsers: ONLY connect via HTTPS for the next 365 days
# Prevents SSL stripping attacks`,
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Public-Key Cryptography',
          items: [
            'RSA security relies on the difficulty of factoring large numbers. Use 2048-bit minimum. Use OAEP padding for encryption, PSS for signatures.',
            'ECDSA / Ed25519 gives equivalent security to RSA with much smaller keys — preferred for new systems.',
            'Digital signatures prove authenticity (who signed) and integrity (not modified). They do NOT prove identity without a certificate.',
            'TLS 1.3 uses ECDH for key exchange (perfect forward secrecy), AES-GCM for bulk encryption, and certificates for authentication.',
            'Certificates are public keys signed by CAs. The browser trusts a cert because it chains to a built-in root CA it already trusts.',
          ],
        },
      ],
      exercises: [
        {
          id: 'cyb-adv-2-ex1',
          title: 'Diffie-Hellman Shared Secret',
          description: 'Simulate a Diffie-Hellman key exchange. Given a public prime p, generator g, Alice\'s secret a, and Bob\'s secret b, compute both public values (A and B) and the shared secret.',
          type: 'coding',
          starterCode: `function diffieHellman(p, g, a, b) {
  // Compute A = g^a mod p (Alice's public value)
  // Compute B = g^b mod p (Bob's public value)
  // Compute sharedSecret = B^a mod p (= A^b mod p)
  // Return { A, B, sharedSecret }
  // Use modPow helper for large exponentiation
}

function modPow(base, exp, mod) {
  let result = 1n;
  base = BigInt(base) % BigInt(mod);
  exp = BigInt(exp);
  mod = BigInt(mod);
  while (exp > 0n) {
    if (exp % 2n === 1n) result = result * base % mod;
    exp = exp / 2n;
    base = base * base % mod;
  }
  return Number(result);
}`,
          solution: `function diffieHellman(p, g, a, b) {
  const A = modPow(g, a, p);
  const B = modPow(g, b, p);
  const sharedSecret = modPow(B, a, p);
  return { A, B, sharedSecret };
}

function modPow(base, exp, mod) {
  let result = 1n;
  base = BigInt(base) % BigInt(mod);
  exp = BigInt(exp);
  mod = BigInt(mod);
  while (exp > 0n) {
    if (exp % 2n === 1n) result = result * base % mod;
    exp = exp / 2n;
    base = base * base % mod;
  }
  return Number(result);
}`,
          testCases: [
            { input: [23, 5, 6, 15], expected: { A: 8, B: 19, sharedSecret: 2 } },
            { input: [97, 3, 12, 34], expected: { A: modPow(3,12,97), B: modPow(3,34,97), sharedSecret: modPow(modPow(3,34,97),12,97) } },
          ],
          hints: ['A = g^a mod p, B = g^b mod p', 'Alice computes B^a mod p, Bob computes A^b mod p — both equal the same shared secret'],
        },
        {
          id: 'cyb-adv-2-ex2',
          title: 'Certificate Chain Validator',
          description: 'Simulate certificate chain validation. Given a chain of certificates (leaf → intermediate → root) and a set of trusted roots, return true if the chain is valid: each cert is signed by the next, and the root is trusted.',
          type: 'coding',
          starterCode: `function validateCertChain(chain, trustedRoots) {
  // chain: [{ subject, issuer, valid }] from leaf to root
  // trustedRoots: array of trusted root subject names
  // Return true if: chain[0].issuer == chain[1].subject,
  //                 chain[1].issuer == chain[2].subject,
  //                 chain[last].subject is in trustedRoots,
  //                 all certs have valid: true
}`,
          solution: `function validateCertChain(chain, trustedRoots) {
  if (chain.length === 0) return false;
  for (const cert of chain) {
    if (!cert.valid) return false;
  }
  for (let i = 0; i < chain.length - 1; i++) {
    if (chain[i].issuer !== chain[i + 1].subject) return false;
  }
  return trustedRoots.includes(chain[chain.length - 1].subject);
}`,
          testCases: [
            { input: [[{ subject: 'github.com', issuer: 'DigiCert Intermediate', valid: true }, { subject: 'DigiCert Intermediate', issuer: 'DigiCert Root', valid: true }, { subject: 'DigiCert Root', issuer: 'DigiCert Root', valid: true }], ['DigiCert Root']], expected: true, label: 'Valid trusted chain' },
            { input: [[{ subject: 'evil.com', issuer: 'FakeCA', valid: true }, { subject: 'FakeCA', issuer: 'FakeCA', valid: true }], ['DigiCert Root']], expected: false, label: 'Untrusted root' },
            { input: [[{ subject: 'site.com', issuer: 'TrustedCA', valid: false }, { subject: 'TrustedCA', issuer: 'TrustedCA', valid: true }], ['TrustedCA']], expected: false, label: 'Expired/invalid leaf' },
          ],
          hints: ['Check every cert has valid: true', 'Check each cert\'s issuer matches the next cert\'s subject', 'Check the last cert\'s subject is in trustedRoots with .includes()'],
        },
      ],
      quiz: [
        {
          type: 'multiple_choice',
          question: 'What is "Perfect Forward Secrecy" (PFS) and why does TLS 1.3 require it?',
          options: [
            'PFS means all messages are encrypted twice for extra security',
            'PFS means each TLS session uses a fresh, ephemeral key pair for the key exchange. Even if the server\'s long-term private key is later compromised, past recorded sessions cannot be decrypted because those session keys were never stored and cannot be recomputed.',
            'PFS means the server never stores any session data',
            'PFS prevents man-in-the-middle attacks by using certificates',
          ],
          correct: 1,
          explanation: 'In older TLS versions, the server\'s RSA private key was used directly for key exchange. An attacker who recorded encrypted traffic and later obtained the private key could decrypt ALL past sessions. With PFS (using ECDHE), each session generates a fresh temporary key pair. The session key is derived from both the ephemeral keys and discarded after use. Past sessions are safe even if the long-term key is eventually stolen — which is why TLS 1.3 made PFS mandatory.',
        },
        {
          type: 'fill_blank',
          question: 'A digital signature is created using the [BLANK] key and verified using the [BLANK] key. This is the opposite of encryption, where you encrypt with the public key and decrypt with the private key.',
          blanks: ['private', 'public'],
          explanation: 'Signing uses the private key (only you can sign, proving it came from you). Verification uses the public key (anyone can verify). Encryption uses the public key (anyone can encrypt a message to you). Decryption uses the private key (only you can read it). The asymmetry is what makes the whole system work — you keep one key secret and share the other freely.',
        },
      ],
    },

    // ── LESSON 3: REVERSE ENGINEERING ────────────────────────────────────────
    {
      id: 'cyb-adv-3',
      title: 'Reverse Engineering',
      duration: '50 min',
      sections: [
        {
          type: 'text',
          content: 'Reverse engineering (RE) is the process of analyzing a compiled binary to understand what it does without access to source code. It is used in malware analysis, vulnerability research, CTF competitions, interoperability research, and game hacking. The core skill is reading assembly language and using specialized tools to reconstruct the program\'s logic.',
        },
        {
          type: 'code',
          language: 'c',
          title: 'What you are reversing — the compilation pipeline',
          content: `// This C source code:
int check_password(const char *input) {
    const char *correct = "s3cr3t";
    int i = 0;
    while (correct[i] != '\\0') {
        if (input[i] != correct[i]) return 0;
        i++;
    }
    return input[i] == '\\0';
}

int main(int argc, char *argv[]) {
    if (argc != 2) { puts("Usage: crack <password>"); return 1; }
    if (check_password(argv[1])) {
        puts("Access granted!");
        return 0;
    }
    puts("Access denied.");
    return 1;
}

// Compile: gcc -O0 -o crackme crackme.c
// A reverser gets ONLY the "crackme" binary.
// Their job: find "s3cr3t" without running the program.

// What the reverser sees in Ghidra / IDA (pseudo-C after decompilation):
/*
undefined8 main(int param_1, long param_2) {
  int iVar1;
  if (param_1 != 2) {
    puts("Usage: crack <password>");
    return 1;
  }
  iVar1 = check_password(*(char **)(param_2 + 8));
  if (iVar1 == 0) {
    puts("Access denied.");
    return 1;
  }
  puts("Access granted!");
  return 0;
}
*/`,
        },
        {
          type: 'code',
          language: 'nasm',
          title: 'Reading the disassembly — x86-64 of the crackme',
          content: `; objdump -d -M intel crackme   or   Ghidra   or   gdb disassemble

; check_password function — what the reverser reads:
check_password:
    push   rbp
    mov    rbp, rsp
    mov    QWORD PTR [rbp-0x18], rdi    ; save 'input' arg to stack
    lea    rax, [rip+0xe50]             ; load address of string literal
    mov    QWORD PTR [rbp-0x8], rax     ; correct = "s3cr3t"
    mov    DWORD PTR [rbp-0xc], 0       ; i = 0

.loop:
    mov    eax, DWORD PTR [rbp-0xc]     ; eax = i
    movsx  rdx, eax
    mov    rax, QWORD PTR [rbp-0x8]     ; rax = correct
    add    rax, rdx                      ; rax = &correct[i]
    movzx  eax, BYTE PTR [rax]          ; eax = correct[i]
    test   al, al                        ; correct[i] == 0?
    je     .done                         ; if yes, exit loop

    mov    eax, DWORD PTR [rbp-0xc]     ; eax = i
    movsx  rdx, eax
    mov    rax, QWORD PTR [rbp-0x18]    ; rax = input
    add    rax, rdx
    movzx  eax, BYTE PTR [rax]          ; eax = input[i]
    mov    ecx, eax
    mov    eax, DWORD PTR [rbp-0xc]
    movsx  rdx, eax
    mov    rax, QWORD PTR [rbp-0x8]
    add    rax, rdx
    movzx  eax, BYTE PTR [rax]          ; eax = correct[i]
    cmp    cl, al                        ; input[i] vs correct[i]
    je     .match                        ; if equal, continue
    mov    eax, 0                        ; return 0 (wrong)
    jmp    .return
.match:
    add    DWORD PTR [rbp-0xc], 1       ; i++
    jmp    .loop

; KEY INSIGHT: at rip+0xe50 we find the string "s3cr3t" in the .rodata section
; strings crackme | grep -E '.{4,}'   → reveals "s3cr3t" immediately`,
        },
        {
          type: 'code',
          language: 'bash',
          title: 'Static analysis toolkit — tools every reverser uses',
          content: `# ── Information gathering (without running the binary) ───────────────

# file: identify binary type
file crackme
# crackme: ELF 64-bit LSB pie executable, x86-64, dynamically linked

# strings: extract all printable strings
strings crackme
# "Usage: crack <password>"
# "s3cr3t"             ← found it immediately for naive binaries
# "Access granted!"
# "Access denied."

# objdump: disassemble
objdump -d -M intel crackme | head -50

# nm: list symbols (function names, global variables)
nm crackme
# Shows: check_password, main, puts, etc.

# readelf: inspect ELF sections, imports, exports
readelf -s crackme      # symbol table
readelf -d crackme      # dynamic section (shared libraries)
readelf --sections crackme  # .text, .rodata, .data, .bss sections

# ltrace: trace library calls (runtime)
ltrace ./crackme wrong_password
# puts("Access denied.")

# strace: trace system calls
strace ./crackme test
# Shows: execve, read, write("Access denied.", ...), exit

# ── Ghidra (free, by NSA) — the industry standard ─────────────────────
# 1. Download from ghidra-sre.org
# 2. File → Import → crackme
# 3. Analysis → Auto Analyze
# 4. Functions list → click main → see decompiled C
# 5. Find the string "s3cr3t" in Defined Strings → cross-reference to code
# 6. Rename variables and functions to make the decompiled code readable

# ── GDB — dynamic analysis (debugging the running binary) ─────────────
# gdb ./crackme
# (gdb) break check_password    # set breakpoint
# (gdb) run testpassword        # run with argument
# (gdb) info registers          # dump all registers
# (gdb) x/s $rax                # print string at address in rax
# (gdb) x/20i $rip              # show next 20 instructions
# (gdb) stepi                   # single-step one instruction`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Anti-reversing techniques — what malware does to slow you down',
          content: `# Reverse engineers encounter these defenses in the wild.
# Understanding them lets you defeat them.

# ── 1. String obfuscation ─────────────────────────────────────────────
# Instead of: const char *key = "s3cr3t";
# Malware does: build the string at runtime from XOR-encoded bytes

def deobfuscate(encoded, xor_key):
    return ''.join(chr(b ^ xor_key) for b in encoded)

encoded = [0x71, 0x4e, 0x44, 0x4e, 0x55, 0x55]  # "s3cr3t" XOR'd with 0x41
key = deobfuscate(encoded, 0x41)   # recovers "s3cr3t"
# RE technique: set a breakpoint after the deobfuscation loop to read the string

# ── 2. Anti-debugging ─────────────────────────────────────────────────
# Programs can detect if they are being debugged and behave differently
import ctypes

# On Linux: check /proc/self/status for TracerPid
def is_debugged_linux():
    with open('/proc/self/status') as f:
        for line in f:
            if 'TracerPid' in line:
                return int(line.split()[1]) != 0
    return False

# On Windows: IsDebuggerPresent() WinAPI call
# RE technique: patch the anti-debug check to always return False
# In Ghidra: find the check, NOP out the conditional jump

# ── 3. Packing / compression ──────────────────────────────────────────
# UPX packs a binary so strings and code are not visible until runtime.
# upx --pack malware → compressed binary
# upx --decompress malware → recover original
# Without the tool: dump the unpacked binary from memory after it self-extracts

# ── 4. Control flow obfuscation ───────────────────────────────────────
# Replace direct calls with computed function pointers
# Add junk code that never executes but confuses disassemblers
# Use opaque predicates: conditions that always evaluate the same way
# but look complex to a static analyzer

# ── Practical RE workflow ──────────────────────────────────────────────
# 1. strings / file / readelf — quick triage
# 2. Ghidra import + auto-analysis
# 3. Find main() → trace execution flow
# 4. Rename variables as you understand them
# 5. Set GDB breakpoints at interesting calls
# 6. Modify binary with hex editor or binary patching to bypass checks`,
        },
        {
          type: 'tip',
          content: 'Start with CTF challenges on picoctf.com and crackmes.one — they are designed to be educational. For every challenge you solve, read another player\'s writeup afterward. You will see techniques you had not thought of and build your toolkit much faster. Always work in a VM when analyzing unknown binaries.',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Reverse Engineering Essentials',
          items: [
            'Static analysis: examine the binary without running it. Tools: strings, file, objdump, Ghidra, IDA Free.',
            'Dynamic analysis: run the binary under a debugger to observe behavior. Tools: GDB, x64dbg (Windows), ltrace, strace.',
            'strings command is always the first step — naive programs store secrets in plaintext in the binary.',
            'Ghidra decompiles assembly back into readable C pseudocode. Learn to use it — it saves hours of reading raw assembly.',
            'Anti-RE techniques: string obfuscation, packing (UPX), anti-debugging, control flow obfuscation. Defeat them by patching or dynamic analysis.',
          ],
        },
      ],
      exercises: [
        {
          id: 'cyb-adv-3-ex1',
          title: 'XOR String Deobfuscation',
          description: 'A piece of malware stores its C2 server address as XOR-encoded bytes to defeat the strings command. Given the encoded byte array and the single-byte XOR key, decode and return the original string.',
          type: 'coding',
          starterCode: `function deobfuscateString(encodedBytes, xorKey) {
  // XOR each byte with xorKey and convert to a string
  // This is the most common string obfuscation technique in malware
}`,
          solution: `function deobfuscateString(encodedBytes, xorKey) {
  return encodedBytes.map(b => b ^ xorKey).map(b => String.fromCharCode(b)).join('');
}`,
          testCases: [
            { input: [[36, 55, 40, 45, 111, 34, 46, 44], 0x41], expected: 'evil.com', label: 'Hidden C2 address' },
            { input: [[72 ^ 0x20, 101 ^ 0x20, 108 ^ 0x20, 108 ^ 0x20, 111 ^ 0x20], 0x20], expected: 'Hello' },
            { input: [[0], 0], expected: '\0' },
          ],
          hints: ['XOR is its own inverse: if a ^ key = b, then b ^ key = a', 'Map each byte through String.fromCharCode after XOR'],
        },
        {
          id: 'cyb-adv-3-ex2',
          title: 'Stack Frame Reconstruction',
          description: 'A reverse engineer reads a function prologue and epilogue. Given a list of push/pop/sub/add operations on rsp, simulate the stack pointer changes and return the final rsp value (starting at 0x7ffe0000).',
          type: 'coding',
          starterCode: `function traceStackPointer(operations) {
  // Start rsp = 0x7ffe0000
  // Operations: { op: 'push'|'pop'|'sub'|'add', value?: number }
  // push: rsp -= 8
  // pop:  rsp += 8
  // sub:  rsp -= value
  // add:  rsp += value
  // Return final rsp value
}`,
          solution: `function traceStackPointer(operations) {
  let rsp = 0x7ffe0000;
  for (const { op, value } of operations) {
    if (op === 'push') rsp -= 8;
    else if (op === 'pop') rsp += 8;
    else if (op === 'sub') rsp -= value;
    else if (op === 'add') rsp += value;
  }
  return rsp;
}`,
          testCases: [
            { input: [[{ op: 'push' }, { op: 'sub', value: 32 }, { op: 'add', value: 32 }, { op: 'pop' }]], expected: 0x7ffe0000 },
            { input: [[{ op: 'push' }, { op: 'sub', value: 16 }]], expected: 0x7ffe0000 - 24 },
          ],
          hints: ['push decrements rsp by 8 (64-bit register)', 'function prologue: push rbp + sub rsp, N; epilogue: add rsp, N + pop rbp'],
        },
      ],
      quiz: [
        {
          type: 'multiple_choice',
          question: 'Why is the "strings" command the first tool a reverse engineer runs on an unknown binary?',
          options: [
            'It decompiles the binary to C source code',
            'It extracts all printable ASCII/Unicode strings embedded in the binary — often revealing passwords, URLs, error messages, registry keys, and other indicators of compromise without running any code or spending time in a disassembler.',
            'It tells you what programming language the binary was written in',
            'It removes obfuscation and anti-debugging techniques',
          ],
          correct: 1,
          explanation: '"strings" scans the raw bytes of a binary for sequences of printable characters above a minimum length (default 4). In 30 seconds it often reveals: hardcoded passwords, C2 server URLs, file paths, encryption keys, API keys, and function names. Most malware and naive CTF binaries store at least some strings in plaintext. It is the lowest-effort, highest-reward first step in any binary analysis.',
        },
        {
          type: 'debug',
          question: 'A reverser finds this check in a crackme\'s assembly. The binary calls IsDebuggerPresent() and then does this. How would you patch the binary to always pass the check?',
          code: `; After calling IsDebuggerPresent():
; eax = 1 if debugger present, 0 if not

test   eax, eax      ; set ZF if eax == 0
jnz    .exit_fail    ; jump to failure if debugger detected (eax != 0)
; ... continue to success path`,
          options: [
            'Change "test eax, eax" to "mov eax, 0"',
            'Replace "jnz .exit_fail" with "jmp .exit_fail" — this always jumps to failure',
            'NOP out the "jnz .exit_fail" instruction (replace with 0x90 bytes) so the jump never executes, or change it to "jz .exit_fail" to invert the condition — now it fails only when no debugger is present, which is the opposite of what the protection wants.',
            'Add a "not eax" instruction before the test',
          ],
          correct: 2,
          explanation: 'Binary patching is one of the most powerful RE techniques. "jnz" (jump if not zero) is encoded as the bytes 0x75 followed by the offset. Replacing 0x75 with 0x74 changes it to "jz" (jump if zero) — inverting the logic. Or replace both bytes with 0x90 0x90 (NOP NOP) to completely remove the jump. In Ghidra: right-click the instruction → Patch Instruction. In a hex editor: find the bytes and overwrite.',
        },
      ],
    },
    ...cybersecurityAdvancedExtraLessons,
  ],
};

function modPow(base: number, exp: number, mod: number): number {
  let result = BigInt(1);
  let b = BigInt(base) % BigInt(mod);
  let e = BigInt(exp);
  const m = BigInt(mod);
  const zero = BigInt(0);
  const one = BigInt(1);
  const two = BigInt(2);
  while (e > zero) {
    if (e % two === one) result = result * b % m;
    e = e / two;
    b = b * b % m;
  }
  return Number(result);
}
