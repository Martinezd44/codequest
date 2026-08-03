import type { Topic } from '../../types';

export const networkingTopic: Topic = {
  id: 'networking',
  title: 'Networking',
  description: 'Master how computers communicate — from physical signals to HTTP APIs. Build real networked applications using sockets, TCP, DNS, and HTTP from scratch.',
  icon: '📡',
  color: 'bg-yellow-500/10',
  textColor: 'text-yellow-400',
  borderColor: 'border-yellow-500/30',
  difficulty: 'Intermediate',
  tags: ['TCP/IP', 'HTTP', 'DNS', 'Sockets', 'Protocols', 'Subnetting'],
  lessons: [

    // ── LESSON 1: How Networks Work ──────────────────────────────────────────
    {
      id: 'net-1',
      title: 'How Networks Work',
      duration: '30 min',
      sections: [
        {
          type: 'text',
          content: 'A network is a collection of devices that can communicate with each other. When you open a website, data travels through a remarkable chain: your browser creates a message, it gets broken into small packets, each packet travels through your router, through your ISP\'s infrastructure, through internet exchange points, across undersea fiber cables, through data center switches, and finally reaches a web server — all in under 100 milliseconds.\n\nEvery device on a network has an address (IP), and data is broken into packets — small chunks with a source address, destination address, and a piece of the payload. Packets from the same data may take different paths through the network and are reassembled at the destination. This design makes the internet robust: if one path breaks, packets find another route.',
        },
        {
          type: 'code',
          language: 'bash',
          title: 'Seeing how data travels across the internet',
          content: `# Trace the path from your machine to a server (every hop shown)
traceroute google.com        # macOS/Linux
tracert google.com           # Windows

# Output example:
#  1  192.168.1.1 (your router)       1.2 ms
#  2  10.0.0.1    (ISP gateway)       5.4 ms
#  3  72.14.215.1 (ISP backbone)     12.1 ms
#  4  108.170.252.1 (Google network) 14.3 ms
#  5  216.239.62.21                  15.0 ms
#  6  142.250.82.78 (Google server)  14.8 ms

# Measure round-trip latency to a host
ping -c 4 google.com
# PING google.com: 64 bytes from 142.250.82.78: icmp_seq=0 time=15.2 ms

# See your network interfaces and IP addresses
ip addr show          # Linux
ifconfig              # macOS
ipconfig              # Windows

# See active connections (what your machine is currently talking to)
netstat -an           # all connections
ss -tuln              # listening ports (modern alternative)

# Check a specific port is reachable
nc -zv google.com 443    # test if port 443 is open (netcat)
telnet google.com 80     # raw TCP connection to port 80

# Key terms:
# Bandwidth: max data rate (Mbps/Gbps)
# Latency:   time for one packet to travel (ms)
# Packet loss: % of packets that never arrive
# RTT (Round-Trip Time): latency × 2 (ping measures this)`,
        },
        {
          type: 'tip',
          title: 'Latency vs Bandwidth',
          content: 'Bandwidth is how wide the pipe is; latency is how long it takes to travel through it. A 1Gbps connection with 200ms latency feels slower for interactive apps than a 10Mbps connection with 5ms latency. Real-time apps (games, video calls, trading) optimize for latency. Bulk transfer apps (file backup, streaming) optimize for bandwidth.',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'Data is broken into packets — small chunks routed independently and reassembled at the destination.',
            'Each packet has a source IP, destination IP, and payload. Routers forward packets toward the destination.',
            'Latency = time for one packet to travel. Bandwidth = max data rate. RTT = latency × 2.',
            'traceroute shows every hop (router) between you and a destination.',
            'netstat/ss shows active connections on your machine — useful for debugging and security.',
          ],
        },
      ],
      exercises: [
        {
          id: 'net-1-ex1',
          type: 'coding',
          title: 'RTT to Latency',
          description: `Write a function rttToLatency(rttMs) that converts a round-trip time in milliseconds to one-way latency.

RTT = latency × 2, so latency = RTT / 2.

Examples:
• rttToLatency(30)  → 15
• rttToLatency(100) → 50
• rttToLatency(1)   → 0.5`,
          starterCode: `function rttToLatency(rttMs) {
  // One-way latency is half the round-trip time
}`,
          solution: `function rttToLatency(rttMs) {
  return rttMs / 2;
}`,
          testCases: [
            { input: [30],  expected: 15 },
            { input: [100], expected: 50 },
            { input: [1],   expected: 0.5 },
            { input: [0],   expected: 0 },
          ],
          hints: ['RTT is the time for a packet to go there AND come back', 'One-way = RTT / 2'],
        },
        {
          id: 'net-1-ex2',
          type: 'coding',
          title: 'Bandwidth to Transfer Time',
          description: `Write a function transferTime(fileSizeMB, bandwidthMbps) that returns how many seconds it would take to transfer a file.

Formula: time = (fileSizeMB * 8) / bandwidthMbps
(Convert MB to megabits by multiplying by 8)

Examples:
• transferTime(100, 100) → 8    (100MB over 100Mbps = 8 seconds)
• transferTime(1000, 1000) → 8  (1GB over 1Gbps = 8 seconds)
• transferTime(50, 10) → 40`,
          starterCode: `function transferTime(fileSizeMB, bandwidthMbps) {
  // Convert MB to Mb (×8), then divide by bandwidth
}`,
          solution: `function transferTime(fileSizeMB, bandwidthMbps) {
  return (fileSizeMB * 8) / bandwidthMbps;
}`,
          testCases: [
            { input: [100,  100],  expected: 8 },
            { input: [1000, 1000], expected: 8 },
            { input: [50,   10],   expected: 40 },
            { input: [25,   100],  expected: 2 },
          ],
          hints: ['1 byte = 8 bits. 1 MB = 8 Mb', 'Time = bits / bits-per-second'],
        },
      ],
      quiz: [
        {
          question: 'What is the difference between bandwidth and latency?',
          options: [
            'They are the same thing measured in different units',
            'Bandwidth is the max data rate; latency is the time for a packet to travel',
            'Latency is the max data rate; bandwidth is packet travel time',
            'Bandwidth only applies to wireless networks',
          ],
          correct: 1,
          explanation: 'Bandwidth = how much data can flow per second (pipe width). Latency = how long it takes one packet to arrive (pipe length). A high-bandwidth, high-latency connection transfers files fast but feels sluggish for real-time apps.',
        },
      ],
    },

    // ── LESSON 2: OSI and TCP/IP Models ─────────────────────────────────────
    {
      id: 'net-2',
      title: 'OSI & TCP/IP Models',
      duration: '35 min',
      sections: [
        {
          type: 'text',
          content: 'Network protocols are organized into layers. Each layer has a specific job and only communicates with the layers directly above and below it. This separation of concerns means you can change Wi-Fi hardware without touching HTTP, and you can design a new application protocol without caring about routing.\n\nThe OSI model has 7 layers (a conceptual framework). The TCP/IP model is the practical implementation with 4 layers. When interviewing or debugging, knowing which layer a problem lives at immediately tells you what tools and protocols to look at.',
        },
        {
          type: 'code',
          language: 'bash',
          title: 'The OSI and TCP/IP layers with real protocols',
          content: `# OSI MODEL (7 layers — conceptual)           TCP/IP MODEL (4 layers — practical)
# ──────────────────────────────────────────    ─────────────────────────────────────
# 7 Application  HTTP, FTP, SMTP, DNS           4 Application  HTTP, DNS, FTP, SMTP
# 6 Presentation TLS/SSL, JPEG, MP4             (merged into Application)
# 5 Session      NetBIOS, RPC, SIP              (merged into Application)
# ──────────────────────────────────────────    ─────────────────────────────────────
# 4 Transport    TCP, UDP, SCTP                 3 Transport    TCP, UDP
# ──────────────────────────────────────────    ─────────────────────────────────────
# 3 Network      IP, ICMP, OSPF, BGP            2 Internet     IP, ICMP, ARP
# ──────────────────────────────────────────    ─────────────────────────────────────
# 2 Data Link    Ethernet, Wi-Fi (802.11)       1 Network      Ethernet, Wi-Fi
# 1 Physical     Cables, Radio, Fiber           Access         (physical medium)

# WHAT HAPPENS AT EACH LAYER WHEN YOU LOAD google.com:

# Layer 7 (Application): Browser creates HTTP GET request
# "GET / HTTP/1.1\r\nHost: google.com\r\n\r\n"

# Layer 6 (Presentation): TLS encrypts the HTTP request bytes

# Layer 4 (Transport): TCP breaks data into segments, adds port numbers
# Source port: 52341  Destination port: 443

# Layer 3 (Network): IP adds source/destination IP addresses
# Source: 192.168.1.100  Destination: 142.250.82.78

# Layer 2 (Data Link): Ethernet adds MAC addresses for local delivery
# Source MAC: aa:bb:cc:dd:ee:ff  Destination MAC: (router's MAC)

# Layer 1 (Physical): Bits sent as electrical signals / radio waves / light

# ENCAPSULATION: each layer wraps the data from the layer above
# HTTP data → TCP segment → IP packet → Ethernet frame → bits
# At destination, each layer unwraps (decapsulation) in reverse

# MNEMONIC for OSI layers (top to bottom):
# "All People Seem To Need Data Processing"
# Application, Presentation, Session, Transport, Network, Data Link, Physical`,
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'OSI has 7 layers; TCP/IP has 4. OSI is the conceptual reference; TCP/IP is what the internet actually uses.',
            'Each layer adds a header (encapsulation). At the destination, each layer removes its header (decapsulation).',
            'Layer 7 (Application): HTTP, DNS, SMTP. Layer 4 (Transport): TCP, UDP. Layer 3 (Network): IP. Layer 2: Ethernet.',
            'Troubleshooting: start at Layer 1 (is the cable plugged in?) and work up.',
            'TLS/SSL lives between Layer 4 and 7 — it encrypts data before the Transport layer sends it.',
          ],
        },
      ],
      exercises: [
        {
          id: 'net-2-ex1',
          type: 'coding',
          title: 'Protocol Layer Lookup',
          description: `Write a function getLayer(protocol) that returns the OSI layer number (1–7) for a given protocol name.

Protocols to handle: 'HTTP' (7), 'HTTPS' (7), 'FTP' (7), 'DNS' (7), 'SMTP' (7), 'TLS' (6), 'TCP' (4), 'UDP' (4), 'IP' (3), 'ICMP' (3), 'ARP' (2), 'Ethernet' (2).
Return 0 for unknown protocols.`,
          starterCode: `function getLayer(protocol) {
  const layers = {
    'HTTP': 7, 'HTTPS': 7,
    // add the rest
  };
  return layers[protocol] ?? 0;
}`,
          solution: `function getLayer(protocol) {
  const layers = {
    'HTTP': 7, 'HTTPS': 7, 'FTP': 7, 'DNS': 7, 'SMTP': 7,
    'TLS': 6,
    'TCP': 4, 'UDP': 4,
    'IP': 3, 'ICMP': 3,
    'ARP': 2, 'Ethernet': 2,
  };
  return layers[protocol] ?? 0;
}`,
          testCases: [
            { input: ['HTTP'],     expected: 7 },
            { input: ['TCP'],      expected: 4 },
            { input: ['IP'],       expected: 3 },
            { input: ['Ethernet'], expected: 2 },
            { input: ['UNKNOWN'],  expected: 0 },
            { input: ['DNS'],      expected: 7 },
          ],
          hints: ['Use an object as a lookup table', 'Use ?? 0 as the default for unknown protocols'],
        },
      ],
      quiz: [
        {
          question: 'At which OSI layer does a router primarily operate?',
          options: ['Layer 2 (Data Link)', 'Layer 3 (Network)', 'Layer 4 (Transport)', 'Layer 7 (Application)'],
          correct: 1,
          explanation: 'Routers operate at Layer 3 (Network) — they read IP addresses to forward packets between networks. Switches operate at Layer 2 (Data Link) using MAC addresses within a single network.',
        },
        {
          question: 'What is encapsulation in networking?',
          options: [
            'Encrypting data before sending',
            'Each layer wrapping the data from the layer above with its own header',
            'Breaking data into packets',
            'Compressing data to reduce bandwidth',
          ],
          correct: 1,
          explanation: 'Encapsulation is when each layer adds its own header around the data it receives from the layer above. HTTP data → TCP segment (adds ports) → IP packet (adds IPs) → Ethernet frame (adds MACs) → bits. Decapsulation reverses this at the destination.',
        },
      ],
    },

    // ── LESSON 3: IP Addressing and Subnetting ───────────────────────────────
    {
      id: 'net-3',
      title: 'IP Addressing & Subnetting',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'Every device on a network needs a unique address. IPv4 uses 32-bit addresses written as 4 octets (e.g., 192.168.1.100). We\'re running out of IPv4 addresses, which is why IPv6 (128-bit) was created. A subnet divides a network into smaller segments — this improves security (devices in different subnets can\'t directly talk to each other) and reduces broadcast traffic.\n\nCIDR notation (e.g., 192.168.1.0/24) specifies both the network address and how many bits are the "network part". /24 means 24 bits are fixed = 256 addresses, 254 usable. /16 means 65,536 addresses. Understanding subnetting is essential for cloud infrastructure, firewalls, and network design.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'IP addressing and subnet calculations in code',
          content: `// ── IPv4 structure ───────────────────────────────
// 192   .   168   .   1    .   100
// 11000000.10101000.00000001.01100100
// Each octet: 8 bits = 0 to 255

// ── Convert IP to 32-bit integer ──────────────────
function ipToInt(ip) {
  return ip.split('.').reduce((acc, octet) => (acc << 8) | parseInt(octet), 0) >>> 0;
}

// ── Convert integer back to IP ────────────────────
function intToIp(n) {
  return [(n >>> 24), (n >>> 16) & 0xff, (n >>> 8) & 0xff, n & 0xff].join('.');
}

// ── Subnet mask from CIDR prefix ─────────────────
function cidrToMask(prefix) {
  return prefix === 0 ? 0 : (~0 << (32 - prefix)) >>> 0;
}

// ── Subnet calculator ─────────────────────────────
function subnetInfo(cidr) {
  const [ipStr, prefix] = cidr.split('/');
  const prefixNum = parseInt(prefix);
  const ip   = ipToInt(ipStr);
  const mask = cidrToMask(prefixNum);

  const network   = (ip & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const firstHost = network + 1;
  const lastHost  = broadcast - 1;
  const hostCount = Math.pow(2, 32 - prefixNum) - 2;

  return {
    network:   intToIp(network),
    broadcast: intToIp(broadcast),
    firstHost: intToIp(firstHost),
    lastHost:  intToIp(lastHost),
    hostCount: hostCount > 0 ? hostCount : 0,
    mask:      intToIp(mask),
  };
}

// Example:
console.log(subnetInfo('192.168.1.0/24'));
// { network: '192.168.1.0', broadcast: '192.168.1.255',
//   firstHost: '192.168.1.1', lastHost: '192.168.1.254',
//   hostCount: 254, mask: '255.255.255.0' }

// ── Private IP ranges (RFC 1918) ──────────────────
// 10.0.0.0/8       → 10.x.x.x     (16M addresses, large enterprises)
// 172.16.0.0/12    → 172.16–31.x  (1M addresses, medium networks)
// 192.168.0.0/16   → 192.168.x.x  (65K addresses, home/small office)
// These are NOT routable on the public internet — NAT translates them

// ── Common CIDR sizes ─────────────────────────────
// /32  → 1 host   (single device)
// /30  → 2 hosts  (point-to-point links)
// /29  → 6 hosts
// /28  → 14 hosts
// /27  → 30 hosts
// /24  → 254 hosts (common home/office LAN)
// /16  → 65534 hosts (large enterprise)
// /8   → 16M hosts (huge ISP)`,
        },
        {
          type: 'tip',
          title: 'CIDR Quick Math',
          content: 'For a /N subnet: total addresses = 2^(32-N). Usable hosts = 2^(32-N) - 2 (subtract network and broadcast addresses). /24 → 2^8 = 256 total, 254 usable. /25 → 128 total, 126 usable. Each step down doubles the hosts.',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'IPv4: 32-bit address, 4 octets (0–255 each). Written as 192.168.1.1. ~4.3 billion total.',
            'CIDR /N: first N bits are the network part. /24 = 256 addresses, 254 usable.',
            'Subnet mask: /24 → 255.255.255.0. AND with IP to get network address.',
            'Private ranges (RFC 1918): 10.x.x.x, 172.16–31.x.x, 192.168.x.x — not routable on public internet.',
            'IPv6: 128-bit, written as 8 groups of 4 hex digits. Solves IPv4 exhaustion.',
          ],
        },
      ],
      exercises: [
        {
          id: 'net-3-ex1',
          type: 'coding',
          title: 'Hosts Per Subnet',
          description: `Write a function hostsPerSubnet(prefix) that returns the number of usable host addresses in a subnet with the given CIDR prefix length.

Formula: 2^(32 - prefix) - 2  (subtract network and broadcast addresses)

Examples:
• hostsPerSubnet(24) → 254
• hostsPerSubnet(25) → 126
• hostsPerSubnet(30) → 2
• hostsPerSubnet(32) → 0  (single host, no usable hosts)`,
          starterCode: `function hostsPerSubnet(prefix) {
  // 2^(32 - prefix) - 2, minimum 0
}`,
          solution: `function hostsPerSubnet(prefix) {
  return Math.max(0, Math.pow(2, 32 - prefix) - 2);
}`,
          testCases: [
            { input: [24], expected: 254 },
            { input: [25], expected: 126 },
            { input: [30], expected: 2 },
            { input: [32], expected: 0 },
            { input: [16], expected: 65534 },
          ],
          hints: ['Math.pow(2, 32 - prefix) gives total addresses', 'Subtract 2 for network and broadcast; use Math.max(0, ...) to floor at 0'],
        },
        {
          id: 'net-3-ex2',
          type: 'coding',
          title: 'Is Private IP?',
          description: `Write a function isPrivateIP(ip) that returns true if the IP is in a private range (RFC 1918).

Private ranges:
• 10.0.0.0 – 10.255.255.255    (first octet = 10)
• 172.16.0.0 – 172.31.255.255  (first = 172, second = 16–31)
• 192.168.0.0 – 192.168.255.255 (first = 192, second = 168)

Examples:
• isPrivateIP('192.168.1.1')  → true
• isPrivateIP('10.0.0.1')     → true
• isPrivateIP('172.20.0.1')   → true
• isPrivateIP('8.8.8.8')      → false`,
          starterCode: `function isPrivateIP(ip) {
  const [a, b] = ip.split('.').map(Number);
  // Check all three private ranges
}`,
          solution: `function isPrivateIP(ip) {
  const [a, b] = ip.split('.').map(Number);
  if (a === 10) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  return false;
}`,
          testCases: [
            { input: ['192.168.1.1'],  expected: true  },
            { input: ['10.0.0.1'],     expected: true  },
            { input: ['172.20.0.1'],   expected: true  },
            { input: ['8.8.8.8'],      expected: false },
            { input: ['172.15.0.1'],   expected: false },
            { input: ['172.32.0.1'],   expected: false },
          ],
          hints: ['Split the IP by "." and convert to numbers', 'Check each RFC 1918 range separately'],
        },
      ],
      quiz: [
        {
          question: 'How many usable host addresses does a /24 subnet have?',
          options: ['256', '255', '254', '253'],
          correct: 2,
          explanation: '2^(32-24) = 2^8 = 256 total addresses. Subtract 2: the network address (192.168.1.0) and broadcast address (192.168.1.255). That leaves 254 usable host addresses.',
        },
      ],
    },

    // ── LESSON 4: Ethernet, MAC Addresses & ARP ──────────────────────────────
    {
      id: 'net-4',
      title: 'Ethernet, MAC Addresses & ARP',
      duration: '30 min',
      sections: [
        {
          type: 'text',
          content: 'Ethernet is the dominant wired networking technology at Layer 2. While IP handles routing between networks, Ethernet handles delivery within a single local network segment. Every network interface card (NIC) has a MAC address — a 48-bit hardware identifier burned in at manufacturing (though it can be spoofed in software).\n\nARP (Address Resolution Protocol) solves a critical problem: you know the IP address of the machine you want to reach on the local network, but Ethernet needs a MAC address to actually deliver the frame. ARP broadcasts "Who has IP 192.168.1.5? Tell me your MAC" and the owner replies. The result is cached in the ARP table.',
        },
        {
          type: 'code',
          language: 'bash',
          title: 'Ethernet frames, MAC addresses, and ARP',
          content: `# ── MAC Address Structure ────────────────────────
# 48 bits = 6 bytes, written as hex pairs
# aa:bb:cc:dd:ee:ff
# First 3 bytes = OUI (Organizationally Unique Identifier) — identifies manufacturer
# Last  3 bytes = Device-specific identifier
#
# Special addresses:
# ff:ff:ff:ff:ff:ff  = Broadcast (sent to ALL devices on the segment)
# 01:xx:xx:xx:xx:xx  = Multicast
# 00:00:00:00:00:00  = Unspecified/Unknown

# View your MAC address
ip link show                           # Linux
ifconfig                               # macOS (look for "ether")
getmac /fo list /v                     # Windows

# ── ARP Table ─────────────────────────────────────
# View cached IP→MAC mappings
arp -a                                 # macOS / Windows
ip neigh show                          # Linux

# Output example:
# 192.168.1.1 dev eth0 lladdr aa:bb:cc:dd:ee:ff REACHABLE
# 192.168.1.5 dev eth0 lladdr 11:22:33:44:55:66 STALE

# Manually add/remove an ARP entry (useful for debugging)
sudo arp -s 192.168.1.100 aa:bb:cc:dd:ee:ff   # add static entry
sudo arp -d 192.168.1.100                       # delete entry

# ── Ethernet Frame Structure ──────────────────────
# | Preamble (8B) | Dest MAC (6B) | Src MAC (6B) | EtherType (2B) | Payload (46-1500B) | FCS (4B) |
#
# EtherType values:
# 0x0800 = IPv4
# 0x0806 = ARP
# 0x86DD = IPv6
# 0x8100 = VLAN tagged (802.1Q)
#
# MTU (Maximum Transmission Unit):
# Standard Ethernet MTU = 1500 bytes
# Jumbo frames (data center) = up to 9000 bytes
# If IP packet > MTU → fragmented into multiple frames

# ── ARP Security Issues ───────────────────────────
# ARP Spoofing: attacker sends fake ARP replies
# "I am 192.168.1.1 and my MAC is attacker:mac" → poisons ARP caches
# → All traffic meant for the router flows through attacker (MitM attack)
# Defense: Dynamic ARP Inspection (DAI) on managed switches, static ARP entries`,
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'MAC address: 48-bit hardware identifier. First 3 bytes = manufacturer OUI. Globally unique (can be spoofed).',
            'ARP: broadcasts "who has IP X?" on the local network. Owner replies with their MAC. Result cached in ARP table.',
            'Ethernet frame: Dest MAC + Src MAC + EtherType + Payload (up to 1500B) + FCS checksum.',
            'MTU = 1500 bytes for standard Ethernet. Larger IP packets are fragmented.',
            'ARP spoofing: attacker poisons ARP caches to intercept traffic (Man-in-the-Middle attack).',
          ],
        },
      ],
      exercises: [
        {
          id: 'net-4-ex1',
          type: 'coding',
          title: 'MAC Address Validator',
          description: `Write a function isValidMAC(mac) that returns true if the string is a valid MAC address.

A valid MAC has exactly 6 groups of 2 hex digits, separated by colons or hyphens.

Examples:
• isValidMAC('aa:bb:cc:dd:ee:ff') → true
• isValidMAC('AA-BB-CC-DD-EE-FF') → true
• isValidMAC('aa:bb:cc:dd:ee')    → false  (only 5 groups)
• isValidMAC('gg:bb:cc:dd:ee:ff') → false  (g is not hex)`,
          starterCode: `function isValidMAC(mac) {
  // 6 groups of 2 hex chars, separated by : or -
}`,
          solution: `function isValidMAC(mac) {
  return /^([0-9A-Fa-f]{2}[:\-]){5}[0-9A-Fa-f]{2}$/.test(mac);
}`,
          testCases: [
            { input: ['aa:bb:cc:dd:ee:ff'], expected: true  },
            { input: ['AA-BB-CC-DD-EE-FF'], expected: true  },
            { input: ['aa:bb:cc:dd:ee'],    expected: false },
            { input: ['gg:bb:cc:dd:ee:ff'], expected: false },
            { input: ['00:00:00:00:00:00'], expected: true  },
          ],
          hints: ['Use a regex: /^([0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}$/', 'The separator can be : or - but must be consistent'],
        },
      ],
      quiz: [
        {
          question: 'What problem does ARP solve?',
          options: [
            'Translating domain names to IP addresses',
            'Routing packets between different networks',
            'Finding the MAC address of a device given its IP address on the local network',
            'Encrypting network traffic',
          ],
          correct: 2,
          explanation: 'ARP (Address Resolution Protocol) maps IP addresses to MAC addresses within a local network. Ethernet needs a MAC address to deliver a frame, but higher-level protocols only know IP addresses. ARP bridges that gap.',
        },
      ],
    },

    // ── LESSON 5: Routing & Network Devices ──────────────────────────────────
    {
      id: 'net-5',
      title: 'Routing & Network Devices',
      duration: '35 min',
      sections: [
        {
          type: 'text',
          content: 'Routing is the process of forwarding packets from source to destination across multiple networks. Routers examine the destination IP of each packet and use a routing table to decide which interface to send it out. If no specific route matches, packets go to the default gateway (your home router).\n\nKey devices: Hubs (Layer 1 — broadcast everything, obsolete), Switches (Layer 2 — forward to correct MAC, dominate LANs today), Routers (Layer 3 — forward between networks using IP), Firewalls (filter traffic by rules), Load Balancers (distribute traffic across servers).',
        },
        {
          type: 'code',
          language: 'bash',
          title: 'Routing tables, BGP concepts, and network devices',
          content: `# ── View the routing table ───────────────────────
route -n           # Linux (legacy)
ip route show      # Linux (modern)
netstat -rn        # macOS / Linux
route print        # Windows

# Example output (ip route show):
# default via 192.168.1.1 dev eth0        ← default gateway (0.0.0.0/0)
# 192.168.1.0/24 dev eth0 proto kernel    ← local network (direct)
# 10.0.0.0/8 via 192.168.1.254 dev eth0  ← route to 10.x.x.x via specific router

# ── How routing decisions work ────────────────────
# For destination 8.8.8.8:
# 1. Check routing table for most specific match
# 2. No match for 8.8.8.8/32
# 3. No match for 8.8.0.0/16
# 4. Matches default route (0.0.0.0/0) → send to gateway 192.168.1.1
# The gateway (router) then repeats this process with its own routing table

# ── Static vs Dynamic Routing ─────────────────────
# Static:  manually configured routes. Simple but doesn't adapt to failures
# Dynamic: routers exchange routing info automatically
#   OSPF: used WITHIN a company/ISP (Interior Gateway Protocol)
#   BGP:  used BETWEEN ISPs on the internet (Exterior Gateway Protocol)
#         "The routing protocol of the internet" — 900K+ routes in the global table

# ── Network Devices Summary ───────────────────────
# Hub        Layer 1  Broadcasts to ALL ports. 10/100 Mbps. Obsolete.
# Switch     Layer 2  Learns MAC→port mapping. Forwards only to correct port.
#                     Full-duplex, per-port bandwidth. Dominates LANs.
# Router     Layer 3  Connects different networks. Uses IP routing table.
#                     NAT, DHCP, firewall features in home routers.
# Firewall   Layer 3-7 Filters by IP, port, protocol, application.
#                      Stateful: tracks connections. Stateless: per-packet rules.
# Load Balancer Layer 4/7 Distributes requests across server pool.
#                         Round-robin, least-connections, IP-hash algorithms.

# ── NAT (Network Address Translation) ────────────
# Your router has 1 public IP but many devices share it
# NAT rewrites source IP/port on outgoing packets, tracks connections,
# and rewrites destination IP/port on incoming reply packets
# This is why your phone is 192.168.1.x but the internet sees your router's IP`,
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'Routing: forward packets using routing table. Longest prefix match wins. Default route = 0.0.0.0/0.',
            'Switches (Layer 2): learn MAC→port mappings, forward frames only to the correct port.',
            'Routers (Layer 3): connect different networks, use IP routing tables, run BGP/OSPF.',
            'NAT: one public IP shared by many devices. Router rewrites IP/port on outgoing and incoming packets.',
            'BGP is the routing protocol of the internet — ISPs exchange 900K+ routes to know how to reach every IP.',
          ],
        },
      ],
      exercises: [
        {
          id: 'net-5-ex1',
          type: 'coding',
          title: 'Longest Prefix Match',
          description: `Write a function longestPrefixMatch(routes, destIp) that returns the route with the longest prefix that matches the destination IP.

Routes is an array of CIDR strings. Return the matching route string, or 'default' if only the default route matches.

For this exercise, use simple prefix string matching:
• '192.168.1.5' matches '192.168.1.0/24' if it starts with '192.168.1.'
• '10.0.5.1' matches '10.0.0.0/8' if it starts with '10.'

Examples:
• longestPrefixMatch(['10.0.0.0/8', '192.168.1.0/24'], '192.168.1.100') → '192.168.1.0/24'
• longestPrefixMatch(['10.0.0.0/8', '192.168.1.0/24'], '10.5.0.1')      → '10.0.0.0/8'
• longestPrefixMatch(['10.0.0.0/8'], '8.8.8.8')                         → 'default'`,
          starterCode: `function longestPrefixMatch(routes, destIp) {
  // The prefixes to check (simplified for this exercise):
  const prefixMap = {
    '10.0.0.0/8':       '10.',
    '192.168.0.0/16':   '192.168.',
    '192.168.1.0/24':   '192.168.1.',
    '172.16.0.0/12':    '172.',
  };
  // Find the matching route with the longest prefix
}`,
          solution: `function longestPrefixMatch(routes, destIp) {
  const prefixMap = {
    '10.0.0.0/8':       '10.',
    '192.168.0.0/16':   '192.168.',
    '192.168.1.0/24':   '192.168.1.',
    '172.16.0.0/12':    '172.',
  };
  let best = 'default';
  let bestLen = 0;
  for (const route of routes) {
    const prefix = prefixMap[route];
    if (prefix && destIp.startsWith(prefix) && prefix.length > bestLen) {
      best = route;
      bestLen = prefix.length;
    }
  }
  return best;
}`,
          testCases: [
            { input: [['10.0.0.0/8', '192.168.1.0/24'], '192.168.1.100'], expected: '192.168.1.0/24' },
            { input: [['10.0.0.0/8', '192.168.1.0/24'], '10.5.0.1'],      expected: '10.0.0.0/8' },
            { input: [['10.0.0.0/8'], '8.8.8.8'],                         expected: 'default' },
          ],
          hints: ['Check each route\'s prefix against the destination IP', 'Keep track of the longest match so far'],
        },
      ],
      quiz: [
        {
          question: 'What does NAT allow?',
          options: [
            'Multiple public IP addresses to share one private IP',
            'Many devices with private IPs to share a single public IP',
            'Faster routing between networks',
            'Encrypted communications between routers',
          ],
          correct: 1,
          explanation: 'NAT (Network Address Translation) lets many devices with private IP addresses (192.168.x.x) share a single public IP. The router translates private IPs to the public IP on outbound traffic and reverses it for responses.',
        },
      ],
    },

    // ── LESSON 6: TCP & UDP ──────────────────────────────────────────────────
    {
      id: 'net-6',
      title: 'TCP & UDP',
      duration: '35 min',
      sections: [
        {
          type: 'text',
          content: 'TCP (Transmission Control Protocol) and UDP (User Datagram Protocol) are the two workhorses of the Transport layer. TCP provides a reliable, ordered, error-checked byte stream — if a packet is lost, TCP retransmits it. UDP provides a fast, connectionless datagram service with no retransmission, no ordering, and no guarantees. The right choice depends entirely on whether correctness or speed matters more for your application.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'TCP vs UDP — concepts, handshake, and socket programming in Node',
          content: `// ── TCP 3-Way Handshake ───────────────────────────
// Client → Server:  SYN  (seq=x)
// Server → Client:  SYN-ACK (seq=y, ack=x+1)
// Client → Server:  ACK  (ack=y+1)
// ← Connection established. Data can now flow in both directions.
//
// TCP 4-Way Teardown:
// Either side → FIN → ACK → FIN → ACK

// ── TCP Features ──────────────────────────────────
// Reliability:    lost packets are retransmitted
// Ordering:       sequence numbers reassemble data in correct order
// Flow control:   receiver advertises window size — sender can't flood receiver
// Congestion control: TCP slows down when the network is congested (AIMD)
// Error detection: checksum on every segment

// ── UDP Features ──────────────────────────────────
// No handshake, no connection state
// Send and forget — no retransmission, no ordering
// Very low overhead (8-byte header vs TCP's 20+ byte header)
// Application must handle reliability if needed (e.g., QUIC, game protocols)

// ── When to use each ──────────────────────────────
// Use TCP: HTTP/HTTPS, email (SMTP), file transfer (FTP/SFTP),
//          SSH, databases — anywhere correctness matters
// Use UDP: DNS queries, video streaming, online gaming, VoIP,
//          DHCP — anywhere speed and low latency matter more than perfection

// ── Node.js: TCP server and client ───────────────
const net = require('net');

// TCP Server
const server = net.createServer(socket => {
  console.log('Client connected:', socket.remoteAddress);

  socket.on('data', data => {
    console.log('Received:', data.toString());
    socket.write('Echo: ' + data);  // send reply
  });

  socket.on('end', () => console.log('Client disconnected'));
  socket.on('error', err => console.error('Socket error:', err.message));
});

server.listen(3000, () => console.log('TCP server listening on port 3000'));

// TCP Client
const client = net.createConnection({ port: 3000, host: 'localhost' }, () => {
  client.write('Hello, server!');
});
client.on('data', data => { console.log('Reply:', data.toString()); client.end(); });

// ── Node.js: UDP socket ───────────────────────────
const dgram = require('dgram');

const udpServer = dgram.createSocket('udp4');
udpServer.on('message', (msg, rinfo) => {
  console.log(\`UDP from \${rinfo.address}:\${rinfo.port}: \${msg}\`);
  udpServer.send('Got it!', rinfo.port, rinfo.address);
});
udpServer.bind(4000, () => console.log('UDP server listening on 4000'));`,
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'TCP: reliable, ordered, connection-oriented. 3-way handshake (SYN/SYN-ACK/ACK) before data.',
            'UDP: connectionless, no guarantees. Fire and forget. Much lower overhead (8B header vs 20B+).',
            'Use TCP for: HTTP, email, SSH, databases. Use UDP for: DNS, gaming, video, VoIP.',
            'TCP flow control: receiver\'s window size limits how much sender can send without an ACK.',
            'TCP congestion control: AIMD — slow start, then back off when packets are dropped.',
          ],
        },
      ],
      exercises: [
        {
          id: 'net-6-ex1',
          type: 'coding',
          title: 'Protocol Selector',
          description: `Write a function chooseProtocol(useCase) that returns 'TCP' or 'UDP' for common use cases.

• 'http'      → 'TCP'
• 'dns'       → 'UDP'
• 'video'     → 'UDP'
• 'ssh'       → 'TCP'
• 'gaming'    → 'UDP'
• 'email'     → 'TCP'
• 'voip'      → 'UDP'
• 'file-transfer' → 'TCP'`,
          starterCode: `function chooseProtocol(useCase) {
  const tcp = ['http', 'ssh', 'email', 'file-transfer'];
  const udp = ['dns', 'video', 'gaming', 'voip'];
  // Return 'TCP' or 'UDP'
}`,
          solution: `function chooseProtocol(useCase) {
  const tcp = ['http', 'ssh', 'email', 'file-transfer'];
  const udp = ['dns', 'video', 'gaming', 'voip'];
  if (tcp.includes(useCase)) return 'TCP';
  if (udp.includes(useCase)) return 'UDP';
  return 'TCP';
}`,
          testCases: [
            { input: ['http'],          expected: 'TCP' },
            { input: ['dns'],           expected: 'UDP' },
            { input: ['video'],         expected: 'UDP' },
            { input: ['ssh'],           expected: 'TCP' },
            { input: ['gaming'],        expected: 'UDP' },
            { input: ['file-transfer'], expected: 'TCP' },
          ],
          hints: ['Use two arrays: one for TCP use cases, one for UDP', 'Array.includes() checks membership'],
        },
      ],
      quiz: [
        {
          question: 'What happens in the TCP 3-way handshake?',
          options: [
            'Client sends data, server acknowledges, client confirms',
            'Client sends SYN, server replies SYN-ACK, client replies ACK',
            'Server sends SYN, client replies ACK, server confirms',
            'Both sides exchange UDP datagrams to negotiate connection',
          ],
          correct: 1,
          explanation: 'The TCP 3-way handshake: (1) Client → SYN to initiate. (2) Server → SYN-ACK acknowledging and sending its own SYN. (3) Client → ACK acknowledging the server\'s SYN. After this, data can flow in both directions.',
        },
      ],
    },

    // ── LESSON 7: DNS Deep Dive ───────────────────────────────────────────────
    {
      id: 'net-7',
      title: 'DNS Deep Dive',
      duration: '30 min',
      sections: [
        {
          type: 'text',
          content: 'DNS (Domain Name System) is a distributed, hierarchical database that translates domain names to IP addresses. It\'s one of the most critical pieces of internet infrastructure — if DNS breaks, the internet effectively stops working for most users even though IP routing is fine.\n\nThe resolution process for "google.com": browser cache → OS cache → recursive resolver (your ISP or 8.8.8.8) → root nameservers → .com TLD nameservers → google\'s authoritative nameservers → answer returned and cached by TTL.',
        },
        {
          type: 'code',
          language: 'bash',
          title: 'DNS record types, resolution, and Node.js lookups',
          content: `# ── DNS Record Types ─────────────────────────────
# A     — domain → IPv4 address        dig google.com A
# AAAA  — domain → IPv6 address        dig google.com AAAA
# CNAME — domain → another domain      dig www.github.com CNAME
# MX    — mail exchange servers        dig gmail.com MX
# NS    — nameservers for domain       dig google.com NS
# TXT   — arbitrary text (SPF, DKIM)  dig google.com TXT
# PTR   — reverse: IP → domain         dig -x 8.8.8.8
# SOA   — zone authority / serial       dig google.com SOA
# SRV   — service location             dig _http._tcp.example.com SRV

# ── Querying DNS ──────────────────────────────────
dig google.com              # A record (default)
dig google.com MX           # mail servers
dig @8.8.8.8 google.com    # query specific resolver (Google's public DNS)
dig +trace google.com       # trace the full resolution chain

# ── Resolution Chain Example (dig +trace google.com):
# .              → root nameserver (e.g., a.root-servers.net)
# com.           → .com TLD nameserver
# google.com.    → google's authoritative nameservers (ns1.google.com, etc.)
# www.google.com → A record: 142.250.82.78  TTL 300

# ── /etc/hosts — local DNS override ──────────────
cat /etc/hosts
# 127.0.0.1  localhost
# ::1        localhost
# Add: 127.0.0.1  myapp.local  → overrides DNS for development

# ── Node.js DNS lookups ───────────────────────────
const dns = require('dns').promises;

async function dnsLookup(hostname) {
  // A record lookup
  const { address } = await dns.lookup(hostname);
  console.log('A record:', address);

  // All record types
  const mx = await dns.resolveMx(hostname);
  console.log('MX records:', mx);

  const txt = await dns.resolveTxt(hostname);
  console.log('TXT records:', txt);

  const ns = await dns.resolveNs(hostname);
  console.log('NS records:', ns);
}

dnsLookup('google.com');

# ── DNS Security ──────────────────────────────────
# DNS Spoofing: attacker sends fake DNS response with wrong IP
# DNS Cache Poisoning: poison resolver's cache → all users get wrong IP
# DNS Hijacking: ISP or malware redirects DNS queries
# DNSSEC: cryptographic signatures on records (verify authenticity)
# DoH (DNS over HTTPS): encrypts DNS — prevents ISP snooping
# DoT (DNS over TLS): same purpose, port 853`,
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'DNS resolution: browser cache → OS → recursive resolver → root → TLD → authoritative.',
            'A = IPv4, AAAA = IPv6, CNAME = alias, MX = mail, NS = nameservers, TXT = arbitrary text.',
            'TTL controls caching duration — lower TTL before making changes to minimize propagation delay.',
            '/etc/hosts overrides DNS locally — useful for development and testing.',
            'DNSSEC adds cryptographic signatures; DoH/DoT encrypt DNS queries to prevent snooping.',
          ],
        },
      ],
      exercises: [
        {
          id: 'net-7-ex1',
          type: 'coding',
          title: 'DNS Record Type Lookup',
          description: `Write a function dnsRecordPurpose(type) that returns a description of the DNS record type.

Types to handle:
• 'A'     → 'Maps domain to IPv4 address'
• 'AAAA'  → 'Maps domain to IPv6 address'
• 'CNAME' → 'Creates an alias to another domain'
• 'MX'    → 'Specifies mail exchange servers'
• 'NS'    → 'Specifies authoritative nameservers'
• 'TXT'   → 'Stores arbitrary text (SPF, DKIM, verification)'
• 'PTR'   → 'Reverse lookup: IP to domain'
• other   → 'Unknown record type'`,
          starterCode: `function dnsRecordPurpose(type) {
  const records = {
    'A': 'Maps domain to IPv4 address',
    // add the rest
  };
  return records[type] || 'Unknown record type';
}`,
          solution: `function dnsRecordPurpose(type) {
  const records = {
    'A':     'Maps domain to IPv4 address',
    'AAAA':  'Maps domain to IPv6 address',
    'CNAME': 'Creates an alias to another domain',
    'MX':    'Specifies mail exchange servers',
    'NS':    'Specifies authoritative nameservers',
    'TXT':   'Stores arbitrary text (SPF, DKIM, verification)',
    'PTR':   'Reverse lookup: IP to domain',
  };
  return records[type] || 'Unknown record type';
}`,
          testCases: [
            { input: ['A'],     expected: 'Maps domain to IPv4 address' },
            { input: ['MX'],    expected: 'Specifies mail exchange servers' },
            { input: ['CNAME'], expected: 'Creates an alias to another domain' },
            { input: ['PTR'],   expected: 'Reverse lookup: IP to domain' },
            { input: ['XYZ'],   expected: 'Unknown record type' },
          ],
          hints: ['Use an object as a lookup table', 'Return the fallback string for missing keys'],
        },
      ],
      quiz: [
        {
          question: 'What does a CNAME record do?',
          options: [
            'Maps a domain to an IPv4 address',
            'Creates an alias — maps one domain name to another domain name',
            'Specifies mail exchange servers',
            'Provides a reverse IP-to-domain lookup',
          ],
          correct: 1,
          explanation: 'CNAME (Canonical Name) creates an alias. www.example.com CNAME example.com means www is an alias for example.com. The resolver follows the CNAME to get the final A record.',
        },
      ],
    },

    // ── LESSON 8: HTTP, HTTPS & REST APIs ────────────────────────────────────
    {
      id: 'net-8',
      title: 'HTTP, HTTPS & REST APIs',
      duration: '35 min',
      sections: [
        {
          type: 'text',
          content: 'HTTP (HyperText Transfer Protocol) is the application-layer protocol that powers the web. Every API call, page load, and image request uses HTTP. HTTPS adds TLS encryption — the connection is encrypted end-to-end so ISPs, attackers, and anyone in between can\'t read or modify the traffic.\n\nREST (Representational State Transfer) is an architectural style built on HTTP that defines how APIs should be structured. REST maps the four CRUD operations (Create, Read, Update, Delete) to HTTP methods (POST, GET, PUT/PATCH, DELETE). Understanding HTTP deeply — not just fetch() — is essential for debugging, performance, and building servers.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'HTTP deep dive — headers, status codes, CORS, and REST design',
          content: `// ── HTTP Request Structure ───────────────────────
// Method  URL              Version
// GET     /api/users/123   HTTP/1.1
//
// Headers:
// Host: api.example.com
// Accept: application/json
// Authorization: Bearer eyJhbGc...
// Cookie: session=abc123
//
// Body: (empty for GET, JSON for POST/PUT/PATCH)

// ── HTTP Response Structure ───────────────────────
// HTTP/1.1 200 OK
//
// Headers:
// Content-Type: application/json
// Cache-Control: max-age=3600
// Set-Cookie: session=xyz; HttpOnly; Secure; SameSite=Strict
// X-Rate-Limit-Remaining: 99
//
// Body: {"id":123,"name":"Alice"}

// ── Status Codes (know these cold) ───────────────
// 1xx Informational: 100 Continue
// 2xx Success:       200 OK, 201 Created, 204 No Content
// 3xx Redirect:      301 Moved Permanently, 302 Found, 304 Not Modified
// 4xx Client error:  400 Bad Request, 401 Unauthorized, 403 Forbidden,
//                    404 Not Found, 409 Conflict, 422 Validation Error, 429 Too Many Requests
// 5xx Server error:  500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable

// ── REST API Design Principles ───────────────────
// GET    /users              list all users
// GET    /users/123          get user 123
// POST   /users              create new user (body: user data)
// PUT    /users/123          replace user 123 (whole object)
// PATCH  /users/123          update user 123 (partial update)
// DELETE /users/123          delete user 123
// GET    /users/123/orders   nested resource: user's orders

// ── Fetch API with full error handling ───────────
async function apiRequest(method, url, body) {
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' },
  };
  if (body) options.body = JSON.stringify(body);

  const res = await fetch(url, options);

  // fetch() only throws on network failure — check status manually
  if (res.status === 401) throw new Error('Not authenticated');
  if (res.status === 403) throw new Error('Forbidden');
  if (res.status === 404) throw new Error('Not found');
  if (res.status === 429) throw new Error('Rate limited — retry later');
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);

  if (res.status === 204) return null;  // No Content
  return res.json();
}

// ── TLS / HTTPS handshake (simplified) ───────────
// 1. Client hello: TLS version, cipher suites, random
// 2. Server hello: chosen cipher, server certificate (public key + domain)
// 3. Client verifies certificate against trusted CA list
// 4. Key exchange: client/server derive shared session key
// 5. Encrypted data flows both ways using symmetric key

// ── CORS (Cross-Origin Resource Sharing) ─────────
// Browser blocks fetch() to a different origin by default (security)
// Server must send: Access-Control-Allow-Origin: https://myapp.com
// Preflight: for non-simple requests, browser sends OPTIONS first
// Server must respond to OPTIONS with CORS headers before real request`,
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'REST maps CRUD to HTTP: GET=read, POST=create, PUT/PATCH=update, DELETE=delete.',
            'fetch() only throws on network failure. Always check response.ok or response.status.',
            'Status codes: 200=OK, 201=Created, 400=Bad Request, 401=Unauth, 403=Forbidden, 404=Not Found, 500=Server Error.',
            'HTTPS = HTTP + TLS. TLS encrypts the connection using asymmetric key exchange + symmetric encryption.',
            'CORS: browser blocks cross-origin requests. Server must send Access-Control-Allow-Origin header.',
          ],
        },
      ],
      exercises: [
        {
          id: 'net-8-ex1',
          type: 'coding',
          title: 'HTTP Status Category',
          description: `Write a function httpStatusCategory(code) that returns the category of an HTTP status code.

• 100–199 → 'Informational'
• 200–299 → 'Success'
• 300–399 → 'Redirect'
• 400–499 → 'Client Error'
• 500–599 → 'Server Error'
• other   → 'Unknown'`,
          starterCode: `function httpStatusCategory(code) {
  // Return the category string for the status code
}`,
          solution: `function httpStatusCategory(code) {
  if (code >= 100 && code < 200) return 'Informational';
  if (code >= 200 && code < 300) return 'Success';
  if (code >= 300 && code < 400) return 'Redirect';
  if (code >= 400 && code < 500) return 'Client Error';
  if (code >= 500 && code < 600) return 'Server Error';
  return 'Unknown';
}`,
          testCases: [
            { input: [200], expected: 'Success' },
            { input: [404], expected: 'Client Error' },
            { input: [500], expected: 'Server Error' },
            { input: [301], expected: 'Redirect' },
            { input: [101], expected: 'Informational' },
            { input: [999], expected: 'Unknown' },
          ],
          hints: ['Use if/else with range checks: code >= 200 && code < 300', 'Check ranges in order from lowest to highest'],
        },
        {
          id: 'net-8-ex2',
          type: 'coding',
          title: 'Query String Builder',
          description: `Write a function buildQuery(params) that converts an object to a URL query string.

Examples:
• buildQuery({ q: 'hello', page: 1 }) → '?q=hello&page=1'
• buildQuery({})                       → ''
• buildQuery({ name: 'John Doe' })    → '?name=John%20Doe'`,
          starterCode: `function buildQuery(params) {
  const entries = Object.entries(params);
  if (entries.length === 0) return '';
  // Build key=value pairs, URL-encode each, join with &
}`,
          solution: `function buildQuery(params) {
  const entries = Object.entries(params);
  if (entries.length === 0) return '';
  return '?' + entries.map(([k, v]) => encodeURIComponent(k) + '=' + encodeURIComponent(v)).join('&');
}`,
          testCases: [
            { input: [{ q: 'hello', page: 1 }], expected: '?q=hello&page=1' },
            { input: [{}],                       expected: '' },
            { input: [{ name: 'John Doe' }],     expected: '?name=John%20Doe' },
          ],
          hints: ['encodeURIComponent encodes spaces as %20', 'Join pairs with & and prepend ?'],
        },
      ],
      quiz: [
        {
          question: 'What HTTP method should you use to partially update a resource?',
          options: ['GET', 'PUT', 'PATCH', 'POST'],
          correct: 2,
          explanation: 'PATCH is for partial updates — send only the fields you want to change. PUT replaces the entire resource. POST creates a new resource. GET only retrieves (never modifies data).',
        },
      ],
    },

    // ── LESSON 9: Network Security Fundamentals ───────────────────────────────
    {
      id: 'net-9',
      title: 'Network Security Fundamentals',
      duration: '35 min',
      sections: [
        {
          type: 'text',
          content: 'Network security is not a separate discipline — it\'s built into every layer of the stack. Understanding attacks helps you build defenses. The most common network attacks are: Man-in-the-Middle (intercepting traffic between two parties), Denial of Service (flooding a target until it can\'t serve legitimate users), port scanning (discovering open services), and protocol-level exploits.\n\nFirewalls filter traffic by IP, port, and protocol. IDS/IPS systems detect and block suspicious patterns. TLS/HTTPS prevents eavesdropping. VPNs tunnel traffic through encrypted channels. Zero Trust Architecture treats every connection as untrusted regardless of network location.',
        },
        {
          type: 'code',
          language: 'bash',
          title: 'Common attacks, defenses, and security tools',
          content: `# ── Reconnaissance (legal: on your own systems only) ─
nmap -sV localhost              # scan open ports and service versions
nmap -sS -p 1-65535 target     # TCP SYN scan (stealth)
nmap --script vuln target       # check for known vulnerabilities

# ── Common Network Attacks ────────────────────────
# Man-in-the-Middle (MitM):
#   ARP Spoofing: send fake ARP replies to redirect LAN traffic through attacker
#   DNS Spoofing: return fake DNS responses to redirect to malicious server
#   SSL Stripping: downgrade HTTPS to HTTP (blocked by HSTS)
#   Defense: TLS everywhere, certificate pinning, HSTS, DNSSEC

# DoS / DDoS:
#   SYN Flood: send millions of SYN packets, exhaust server's connection table
#   Amplification: UDP DNS/NTP amplification (small query → large response)
#   Defense: SYN cookies, rate limiting, anycast, CDN/WAF, ingress filtering

# Port Scanning:
#   Attackers probe for open ports to find attack surfaces
#   Defense: close unused ports, use firewall, hide service banners

# ── Firewall Rules Example (iptables) ────────────
# Default: drop everything, then whitelist what's allowed
iptables -P INPUT   DROP
iptables -P FORWARD DROP
iptables -P OUTPUT  ACCEPT

# Allow established connections back in
iptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT

# Allow SSH from specific IP only
iptables -A INPUT -p tcp --dport 22 -s 203.0.113.5 -j ACCEPT

# Allow HTTP and HTTPS from anywhere
iptables -A INPUT -p tcp --dport 80  -j ACCEPT
iptables -A INPUT -p tcp --dport 443 -j ACCEPT

# Allow loopback
iptables -A INPUT -i lo -j ACCEPT

# ── TLS Certificate Chain ────────────────────────
# Root CA → Intermediate CA → Leaf certificate (your server)
# Browser has Root CAs pre-installed (OS/browser trust store)
# Certificate contains: public key, domain name, expiry, CA signature
# Pinning: app hardcodes expected cert/key hash (prevents fake CA attacks)

# ── VPN Concepts ─────────────────────────────────
# Tunnel: encrypted packet inside another packet
# Site-to-site VPN: connect two office networks
# Remote access VPN: employee → corporate network
# Protocols: OpenVPN, WireGuard (modern, faster), IPSec/IKEv2

# ── HSTS (HTTP Strict Transport Security) ─────────
# Header: Strict-Transport-Security: max-age=31536000; includeSubDomains
# Browser remembers: always use HTTPS for this domain (even if user types http)`,
        },
        {
          type: 'warning',
          content: '',
          title: 'Only Scan Systems You Own or Have Permission to Test',
          items: ['Running nmap, ARP spoofing tools, or port scanners against systems you don\'t own is illegal in most jurisdictions. Always get written permission before testing any system you don\'t personally own.'],
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'MitM attacks intercept traffic: ARP spoofing (LAN), DNS spoofing, SSL stripping. Defense: TLS + HSTS.',
            'DoS/DDoS: flood attack to exhaust resources. SYN flood targets TCP connection table.',
            'Firewalls: packet filtering (Layer 3/4) or stateful inspection (tracks connection state).',
            'TLS certificates: signed by a CA. Browser verifies signature using pre-installed root CAs.',
            'Zero Trust: never trust, always verify. Treat all network traffic as potentially hostile.',
          ],
        },
      ],
      exercises: [
        {
          id: 'net-9-ex1',
          type: 'coding',
          title: 'Port Risk Classification',
          description: `Write a function portRisk(port) that classifies a port as 'safe', 'caution', or 'high-risk'.

• 22 (SSH), 80 (HTTP), 443 (HTTPS), 53 (DNS), 25 (SMTP) → 'caution'  (legitimate but often targeted)
• 21 (FTP), 23 (Telnet), 3389 (RDP), 1433 (MSSQL), 3306 (MySQL) → 'high-risk' (frequently exploited or unencrypted)
• everything else → 'safe'  (unknown — neither well-known nor commonly attacked)`,
          starterCode: `function portRisk(port) {
  const caution   = [22, 80, 443, 53, 25];
  const highRisk  = [21, 23, 3389, 1433, 3306];
  // Return the risk level
}`,
          solution: `function portRisk(port) {
  const caution  = [22, 80, 443, 53, 25];
  const highRisk = [21, 23, 3389, 1433, 3306];
  if (highRisk.includes(port)) return 'high-risk';
  if (caution.includes(port))  return 'caution';
  return 'safe';
}`,
          testCases: [
            { input: [443],  expected: 'caution' },
            { input: [23],   expected: 'high-risk' },
            { input: [3306], expected: 'high-risk' },
            { input: [80],   expected: 'caution' },
            { input: [8080], expected: 'safe' },
          ],
          hints: ['Check high-risk ports first (more specific)', 'Array.includes() checks if a value is in the array'],
        },
      ],
      quiz: [
        {
          question: 'What is a SYN flood attack?',
          options: [
            'Sending large files to fill up disk space',
            'Sending millions of SYN packets to exhaust the server\'s TCP connection table',
            'Spoofing DNS responses to redirect users',
            'Intercepting HTTPS traffic using a fake certificate',
          ],
          correct: 1,
          explanation: 'A SYN flood sends massive numbers of TCP SYN packets without completing the 3-way handshake. The server allocates state for each half-open connection, eventually exhausting its connection table and refusing legitimate connections. Defenses include SYN cookies (don\'t allocate state until ACK is received).',
        },
      ],
    },

    // ── LESSON 10: Network Troubleshooting & Socket Programming ──────────────
    {
      id: 'net-10',
      title: 'Troubleshooting & Socket Programming',
      duration: '40 min',
      sections: [
        {
          type: 'text',
          content: 'Network troubleshooting follows the OSI model from bottom to top: start at Layer 1 (is there a physical connection?), work up through Layer 2 (can I reach the local gateway?), Layer 3 (can I ping an external IP?), Layer 4 (is the port open?), and Layer 7 (does the application-level response make sense?). This systematic approach eliminates entire layers of the stack at each step.\n\nSocket programming is writing code that directly uses TCP or UDP sockets — the API that all network applications (browsers, servers, databases) are built on. Understanding sockets means you understand how every networked application works under the hood.',
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Troubleshooting methodology and full socket server in Node.js',
          content: `// ── Network Troubleshooting Checklist ────────────
// Layer 1: Physical
//   - Is the cable plugged in? Is Wi-Fi connected?
//   - ip link show  → check interface is "UP"
//
// Layer 2: Data Link
//   - Can I reach the default gateway?
//   - ping 192.168.1.1  (your router)
//   - arp -a  → is the gateway MAC in the ARP table?
//
// Layer 3: Network
//   - Can I reach a known external IP (bypass DNS)?
//   - ping 8.8.8.8  (Google's DNS server by IP)
//   - ip route show  → is default route set?
//
// Layer 4: Transport
//   - Is the specific port open on the target?
//   - nc -zv hostname 443  (netcat port check)
//   - telnet hostname 80
//   - nmap -p 443 hostname
//
// Layer 7: Application
//   - Does the server respond correctly?
//   - curl -v https://hostname/api/health  (-v shows headers)
//   - httpie: http GET https://hostname/api/health

// ── Multi-Client TCP Chat Server ──────────────────
const net = require('net');

const clients = new Map();  // socket → username
let userCount = 0;

function broadcast(message, excludeSocket = null) {
  for (const [socket] of clients) {
    if (socket !== excludeSocket && !socket.destroyed) {
      socket.write(message + '\\n');
    }
  }
}

const server = net.createServer(socket => {
  const username = \`User\${++userCount}\`;
  clients.set(socket, username);

  socket.write(\`Welcome, \${username}! \${clients.size} users online.\\n\`);
  broadcast(\`\${username} joined the chat.\\n\`, socket);

  // Handle incoming data
  let buffer = '';
  socket.on('data', chunk => {
    buffer += chunk.toString();
    const lines = buffer.split('\\n');
    buffer = lines.pop();  // keep incomplete line in buffer

    for (const line of lines) {
      const msg = line.trim();
      if (!msg) continue;
      console.log(\`[\${username}]: \${msg}\`);
      broadcast(\`[\${username}]: \${msg}\`, socket);
    }
  });

  socket.on('end', () => {
    clients.delete(socket);
    broadcast(\`\${username} left the chat.\\n\`);
  });

  socket.on('error', () => {
    clients.delete(socket);
  });
});

server.listen(3000, () => {
  console.log('Chat server on port 3000');
  console.log('Connect: nc localhost 3000');
});

// ── UDP Socket with acknowledgment simulation ─────
const dgram = require('dgram');

const udp = dgram.createSocket('udp4');
const pending = new Map();  // msgId → {resolve, retryTimer}

function sendReliable(msg, port, host) {
  return new Promise((resolve, reject) => {
    const id = Date.now().toString();
    const packet = JSON.stringify({ id, msg });
    const buf = Buffer.from(packet);

    udp.send(buf, port, host);

    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error('Timeout: no ACK received'));
    }, 3000);

    pending.set(id, { resolve, timer });
  });
}

udp.on('message', data => {
  const { type, id } = JSON.parse(data.toString());
  if (type === 'ack' && pending.has(id)) {
    const { resolve, timer } = pending.get(id);
    clearTimeout(timer);
    pending.delete(id);
    resolve();
  }
});`,
        },
        {
          type: 'tip',
          title: 'curl -v Is Your Best Friend',
          content: 'curl -v shows you the entire HTTP conversation: DNS lookup time, TLS handshake, request headers, response headers, and body. For debugging an API that\'s not responding correctly, curl -v gives you far more information than a browser\'s network tab.',
        },
        {
          type: 'keypoints',
          content: '',
          title: 'Key Concepts',
          items: [
            'Troubleshoot bottom-up: Layer 1 (physical) → 2 (gateway ping) → 3 (external IP ping) → 4 (port check) → 7 (curl).',
            'Socket = endpoint for communication. TCP sockets are streams; UDP sockets are datagrams.',
            'Buffer incoming TCP data — messages may arrive split across multiple \'data\' events.',
            'Multi-client server: store sockets in a Map/Set, iterate to broadcast to all.',
            'curl -v shows the full HTTP conversation including headers and TLS info.',
          ],
        },
      ],
      exercises: [
        {
          id: 'net-10-ex1',
          type: 'coding',
          title: 'IP Validator',
          description: `Write a function isValidIPv4(ip) that returns true if the string is a valid IPv4 address.

Rules:
• Exactly 4 octets separated by dots
• Each octet is a number 0–255
• No leading zeros (e.g., '01' is invalid)

Examples:
• isValidIPv4('192.168.1.1') → true
• isValidIPv4('256.1.1.1')   → false
• isValidIPv4('01.1.1.1')    → false
• isValidIPv4('1.2.3')       → false`,
          starterCode: `function isValidIPv4(ip) {
  const parts = ip.split('.');
  if (parts.length !== 4) return false;
  // validate each octet
}`,
          solution: `function isValidIPv4(ip) {
  const parts = ip.split('.');
  if (parts.length !== 4) return false;
  return parts.every(p => {
    if (!/^\\d+$/.test(p)) return false;
    if (p.length > 1 && p[0] === '0') return false;
    const n = parseInt(p, 10);
    return n >= 0 && n <= 255;
  });
}`,
          testCases: [
            { input: ['192.168.1.1'], expected: true  },
            { input: ['256.1.1.1'],   expected: false },
            { input: ['01.1.1.1'],    expected: false },
            { input: ['1.2.3'],       expected: false },
            { input: ['0.0.0.0'],     expected: true  },
            { input: ['255.255.255.255'], expected: true },
          ],
          hints: ['Split on "." and check there are exactly 4 parts', 'Use regex /^\\d+$/ to check digits only, then parseInt for range'],
        },
      ],
      quiz: [
        {
          question: 'When troubleshooting a network issue, which step should you take FIRST?',
          options: [
            'Check if the application server is running',
            'Check physical connectivity — is the interface up, is the cable connected?',
            'Run curl to test the HTTP endpoint',
            'Check the DNS configuration',
          ],
          correct: 1,
          explanation: 'Always start at the lowest OSI layer and work up. Layer 1 (physical): is the cable plugged in, is the interface UP? If that\'s fine, ping the gateway (Layer 2/3). Then check external IPs (Layer 3). Then check ports (Layer 4). Then check application responses (Layer 7). This eliminates entire stacks at each step.',
        },
      ],
    },

  ],
};
