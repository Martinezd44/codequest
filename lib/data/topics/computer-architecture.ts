import type { Topic } from '../../types';
import { computerArchitectureExtraLessons } from './computer-architecture-expanded';

export const computerArchitectureTopic: Topic = {
  id: 'computer-architecture',
  title: 'Computer Architecture',
  description: 'How computers actually work at the hardware level — binary, CPUs, cache, assembly, and program execution. The foundation of everything.',
  icon: '⚙️',
  color: 'bg-rose-500/10',
  textColor: 'text-rose-400',
  borderColor: 'border-rose-500/30',
  difficulty: 'Intermediate',
  tags: ['Binary', 'CPU', 'Assembly', 'Cache', 'Hardware', 'Digital Logic', 'Pipelining', 'RISC vs CISC', 'Multicore', 'GPUs'],
  lessons: [
    {
      id: 'ca-binary-numbers',
      title: 'Binary & Number Systems',
      duration: '45 min',
      sections: [
        {
          type: 'text',
          content: 'At the lowest level, computers store everything as electrical signals: ON (1) or OFF (0). This binary system is not a design limitation — it\'s ideal for electronics because two states are easy to distinguish reliably even with noise. Every number, character, image, and program you\'ve ever used is ultimately just patterns of 1s and 0s.',
        },
        {
          type: 'code',
          language: 'text',
          title: 'Positional Number Systems',
          content: `Decimal (base 10):  digits 0-9
  1234 = 1×10³ + 2×10² + 3×10¹ + 4×10⁰
       = 1000  + 200   + 30    + 4

Binary (base 2):    digits 0-1
  1011 = 1×2³  + 0×2²  + 1×2¹  + 1×2⁰
       = 8     + 0     + 2     + 1     = 11

Hexadecimal (base 16): digits 0-9, A-F
  A = 10, B = 11, C = 12, D = 13, E = 14, F = 15
  0x1F = 1×16¹ + 15×16⁰ = 16 + 15 = 31

WHY HEX? One hex digit = exactly 4 bits (nibble)
  0000=0  0001=1  0010=2  0011=3
  0100=4  0101=5  0110=6  0111=7
  1000=8  1001=9  1010=A  1011=B
  1100=C  1101=D  1110=E  1111=F

So 0xFF = 1111 1111 = 255 (much more readable than binary!)
   0xDEADBEEF is a famous debug marker used in memory

Memory addresses in hex:
  0x00000000 to 0xFFFFFFFF = 4GB address space (32-bit)
  0x7FFE1234 ← typical stack pointer address`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Binary Arithmetic & Conversions',
          content: `# ── MANUAL CONVERSION ────────────────────────────────
def decimal_to_binary(n, bits=8):
    if n == 0: return '0' * bits
    result = []
    while n > 0:
        result.append(str(n % 2))
        n //= 2
    return ''.join(reversed(result)).zfill(bits)

def binary_to_decimal(b):
    return sum(int(bit) * (2 ** i)
               for i, bit in enumerate(reversed(b)))

print(decimal_to_binary(42))   # '00101010'
print(binary_to_decimal('101010'))  # 42

# ── BINARY ARITHMETIC ─────────────────────────────────
# Addition: same as decimal, but carry happens at 2 not 10
#   0101  (5)
# + 0011  (3)
# ──────
#   1000  (8)  ← no carry issues

# Overflow: result needs more bits than available
# In 4-bit unsigned:  1111 + 0001 = 10000 → overflows to 0000!

# ── TWO'S COMPLEMENT (signed integers) ───────────────
# Most elegant way to represent negative numbers in hardware
# Positive:  use normal binary  (MSB=0)
# Negative:  flip all bits + 1  (MSB=1)

def twos_complement(n, bits=8):
    if n >= 0:
        return format(n, f'0{bits}b')
    # For negative: work in modular arithmetic
    return format(2**bits + n, f'0{bits}b')

# 8-bit two's complement range: -128 to +127
print(twos_complement(5))    # '00000101'
print(twos_complement(-5))   # '11111011'
print(twos_complement(-128)) # '10000000'
print(twos_complement(127))  # '01111111'

# Why two's complement?
# -5 + 5 = 11111011 + 00000101 = 100000000 → drop carry → 00000000 = 0 ✓
# Hardware can use SAME adder circuit for both add and subtract!

# ── BITWISE OPERATIONS ────────────────────────────────
# AND  — mask bits (clear specific bits)
# OR   — set bits
# XOR  — toggle bits, swap without temp variable
# NOT  — invert all bits
# <<   — multiply by 2^n
# >>   — divide by 2^n (arithmetic: preserves sign)

flags = 0b00000000
READ    = 1 << 0   # 0b00000001
WRITE   = 1 << 1   # 0b00000010
EXECUTE = 1 << 2   # 0b00000100

flags |= READ | WRITE      # set READ and WRITE: 0b00000011
flags |= EXECUTE            # set EXECUTE: 0b00000111
flags &= ~WRITE             # clear WRITE: 0b00000101
has_read = bool(flags & READ)  # check READ bit: True`,
        },
        {
          type: 'code',
          language: 'text',
          title: 'IEEE 754 Floating Point Format',
          content: `32-bit float (single precision):
┌─┬────────┬───────────────────────┐
│S│ Exp(8) │    Mantissa (23)      │
└─┴────────┴───────────────────────┘
 1    8               23          bits

Value = (-1)^S × 1.Mantissa × 2^(Exponent - 127)

Example: -6.5
  6.5 = 110.1 in binary = 1.101 × 2²
  S = 1 (negative)
  Exponent = 2 + 127 = 129 = 10000001
  Mantissa = 101 0000 0000 0000 0000 0000
  Full: 1 10000001 10100000000000000000000
  Hex:  0xC0D00000

Special values:
  Exponent=0,   Mantissa=0   → ±0
  Exponent=255, Mantissa=0   → ±Infinity
  Exponent=255, Mantissa≠0   → NaN

Why 0.1 + 0.2 ≠ 0.3:
  0.1 = 0.0001100110011... (repeating binary)
  Cannot be stored exactly in 23 bits of mantissa
  → tiny rounding error accumulated in every float op

64-bit double has 52-bit mantissa → more precision but same issue`,
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'Binary is base 2. Hex is base 16. One hex digit = 4 bits. Use hex for memory addresses and byte values.',
            'Two\'s complement: negate by flipping bits + 1. Allows same hardware to add and subtract. Range: -2^(n-1) to 2^(n-1)-1.',
            'Bitwise ops: & (mask/clear), | (set), ^ (toggle/swap), ~ (invert), << (×2), >> (÷2).',
            'IEEE 754: float = sign × 1.mantissa × 2^(exp-bias). 32-bit has ~7 decimal digits of precision.',
            'Integer overflow wraps around. Unsigned overflow is defined; signed overflow is undefined behavior in C.',
          ],
        },
      ],
      exercises: [
        {
          id: 'ca-binary-converter',
          title: 'Binary ↔ Decimal ↔ Hex Converter',
          description: 'Implement a number converter that takes a value and its source base (2, 10, or 16) and returns an object with the value in all three bases.',
          type: 'coding',
          starterCode: `function convertNumber(value, fromBase) {
  // value: string or number, fromBase: 2, 10, or 16
  // Return: { binary: string, decimal: number, hex: string }

  const decimal = parseInt(String(value), fromBase);

  return {
    decimal,
    binary: decimal.toString(2).padStart(8, '0'),
    hex: '0x' + decimal.toString(16).toUpperCase().padStart(2, '0'),
  };
}`,
          testCases: [
            { input: ['42', 10], expected: { decimal: 42, binary: '00101010', hex: '0x2A' } },
            { input: ['FF', 16], expected: { decimal: 255, binary: '11111111', hex: '0xFF' } },
            { input: ['1010', 2], expected: { decimal: 10, binary: '00001010', hex: '0x0A' } },
          ],
          hints: [
            'parseInt(str, base) converts any base string to decimal',
            'num.toString(2) converts decimal to binary string',
            'num.toString(16).toUpperCase() converts to hex',
          ],
        },
        {
          id: 'ca-twos-complement',
          title: 'Two\'s Complement',
          description: 'Implement twosComplement(n, bits) that returns the two\'s complement binary string of a signed integer n using the given number of bits.',
          type: 'coding',
          starterCode: `function twosComplement(n, bits) {
  // n: signed integer (can be negative)
  // bits: number of bits (e.g. 8)
  // Return: binary string of length 'bits'

  if (n >= 0) {
    return n.toString(2).padStart(bits, '0');
  }
  // For negative: 2^bits + n (modular arithmetic)
  return (Math.pow(2, bits) + n).toString(2).padStart(bits, '0');
}`,
          testCases: [
            { input: [5, 8], expected: '00000101' },
            { input: [-5, 8], expected: '11111011' },
            { input: [-1, 8], expected: '11111111' },
            { input: [-128, 8], expected: '10000000' },
            { input: [127, 8], expected: '01111111' },
          ],
          hints: [
            'Positive numbers: pad with leading zeros to reach bit width',
            'Negative numbers: compute 2^bits + n (since -n mod 2^bits = 2^bits - n)',
            'Two\'s complement of -1 in 8 bits = 256 - 1 = 255 = 11111111',
          ],
        },
      ],
      quiz: [
        {
          question: 'What is the decimal value of the 8-bit two\'s complement number 11111011?',
          options: ['251', '-5', '-4', '123'],
          correct: 1,
          explanation: 'MSB=1 means negative. To find magnitude: flip bits (00000100=4) then add 1 = 5. So 11111011 = -5. Check: -5 + 5 = 11111011 + 00000101 = 100000000 → overflow bit dropped → 00000000 = 0. ✓',
        },
        {
          type: 'fill_blank' as const,
          question: 'In hex, one digit represents [BLANK] bits. The hex value 0xFF equals [BLANK] in decimal.',
          blanks: ['4', '255'],
          explanation: 'Each hex digit maps to exactly 4 binary bits (nibble). 0xFF = F×16 + F = 15×16 + 15 = 240 + 15 = 255. This is also the maximum value of an unsigned 8-bit integer (11111111 in binary).',
        },
        {
          type: 'code_predict' as const,
          question: 'What is the result of this bitwise operation?',
          code: `flags = 0b00000111  # READ=1, WRITE=2, EXECUTE=4 all set
WRITE = 1 << 1      # 0b00000010
flags &= ~WRITE
print(bin(flags))`,
          expected: '0b101',
          explanation: '~WRITE = ~0b00000010 = 0b11111101. ANDing with flags clears the WRITE bit: 0b00000111 & 0b11111101 = 0b00000101 = 5. bin(5) = "0b101".',
        },
        {
          type: 'debug' as const,
          question: 'This function to check if a number is a power of 2 has a bug:',
          code: `function isPowerOf2(n) {
  return n & (n - 1) === 0;  // should return true for 1,2,4,8...
}
// isPowerOf2(4) returns false?!`,
          language: 'javascript',
          options: [
            'Should use n && (n-1) instead of n & (n-1)',
            'Operator precedence: === binds tighter than &, so it evaluates n & (0) which is 0',
            'The bit trick only works for even numbers',
            'Should use n | (n-1) instead',
          ],
          correct: 1,
          explanation: 'JavaScript operator precedence: === (equality) has higher precedence than & (bitwise AND). So n & (n-1) === 0 parses as n & ((n-1) === 0). Fix: return (n & (n-1)) === 0 with explicit parentheses. Also should check n > 0.',
        },
      ],
    },
    {
      id: 'ca-cpu',
      title: 'CPU Architecture',
      duration: '50 min',
      sections: [
        {
          type: 'text',
          content: 'The CPU (Central Processing Unit) is the brain of the computer. It executes instructions: fetch an instruction from memory, decode what it means, execute it, then store the result. Modern CPUs do this billions of times per second, and use tricks like pipelining, out-of-order execution, and branch prediction to do more work per clock cycle.',
        },
        {
          type: 'code',
          language: 'text',
          title: 'CPU Components',
          content: `CPU Internal Structure:
┌─────────────────────────────────────────────────────┐
│                        CPU                          │
│  ┌─────────────────┐    ┌──────────────────────┐   │
│  │   Control Unit  │    │         ALU          │   │
│  │ (fetch/decode/  │    │  (arithmetic, logic) │   │
│  │  execute flow)  │    │  +, -, ×, &, |, <<  │   │
│  └────────┬────────┘    └──────────┬───────────┘   │
│           │                        │               │
│  ┌────────┴────────────────────────┴───────────┐   │
│  │              Register File                  │   │
│  │  PC (Program Counter) — address of next ins │   │
│  │  SP (Stack Pointer)   — top of stack        │   │
│  │  IR (Instruction Reg) — current instruction │   │
│  │  AX, BX, CX, DX      — general purpose (x86│   │
│  │  FLAGS                — zero, carry, overflow│   │
│  └─────────────────────────────────────────────┘   │
│                    ↕ memory bus                     │
└─────────────────────────────────────────────────────┘
           ↕
     L1 Cache (fastest, ~4KB, ~1ns)
           ↕
     L2 Cache (~256KB, ~4ns)
           ↕
     L3 Cache (shared, ~8MB, ~10ns)
           ↕
     RAM (Main Memory, ~8-64GB, ~60ns)
           ↕
     SSD/HDD (~100µs-10ms)

Key specs:
  Clock speed: 3.5 GHz = 3.5 billion cycles/second
  Cores: independent execution units (4, 8, 16 cores)
  Hyperthreading: 2 logical threads per physical core`,
        },
        {
          type: 'code',
          language: 'text',
          title: 'Fetch-Decode-Execute Cycle',
          content: `Every instruction the CPU executes goes through this pipeline:

1. FETCH
   PC → Memory Address Register (MAR)
   Memory[MAR] → Instruction Register (IR)
   PC = PC + instruction_size  (advance to next instruction)

2. DECODE
   Control Unit reads opcode from IR
   Determines: what operation? which registers? immediate value?
   Example: IR = 10110000 01100001
            Opcode = 10110000 (MOV AL, imm8)
            Operand = 01100001 (0x61 = 97 = 'a')

3. EXECUTE
   Control Unit signals ALU or memory subsystem
   ALU performs calculation → result in destination register
   Memory operation: load/store to cache/RAM

4. WRITEBACK
   Store result to register or memory

Then repeat for the NEXT instruction.

PIPELINING — overlap stages for throughput:
  Cycle 1:  F1
  Cycle 2:  D1  F2
  Cycle 3:  E1  D2  F3
  Cycle 4:  W1  E2  D3  F4
  → 4 instructions "in flight" at once!

Pipeline hazards:
  Data hazard:   instruction needs result of previous (stall or forward)
  Control hazard: branch changes PC (flush pipeline on mispredict)
  Structural:    two instructions need same hardware resource`,
        },
        {
          type: 'code',
          language: 'python',
          title: 'Simulating the Fetch-Decode-Execute Cycle',
          content: `class SimpleCPU:
    """Simulate a minimal 8-bit CPU with 4 registers."""

    OPCODES = {
        0x01: 'LOAD',   # LOAD  reg, addr  — load from memory
        0x02: 'STORE',  # STORE reg, addr  — store to memory
        0x03: 'ADD',    # ADD   reg1, reg2 — reg1 += reg2
        0x04: 'SUB',    # SUB   reg1, reg2 — reg1 -= reg2
        0x05: 'MOV',    # MOV   reg, imm   — load immediate value
        0x06: 'JMP',    # JMP   addr        — unconditional jump
        0x07: 'JZ',     # JZ    addr        — jump if zero flag set
        0x08: 'HALT',   # HALT              — stop execution
    }

    def __init__(self, memory_size=256):
        self.registers = [0] * 4    # R0, R1, R2, R3
        self.pc = 0                 # program counter
        self.zero_flag = False      # set when result is 0
        self.memory = [0] * memory_size
        self.halted = False
        self.cycles = 0

    def load_program(self, program, start=0):
        for i, byte in enumerate(program):
            self.memory[start + i] = byte & 0xFF

    def fetch(self):
        instruction = self.memory[self.pc]
        self.pc += 1
        return instruction

    def decode_and_execute(self, opcode):
        self.cycles += 1

        if opcode == 0x05:  # MOV reg, imm
            reg = self.memory[self.pc]; self.pc += 1
            imm = self.memory[self.pc]; self.pc += 1
            self.registers[reg] = imm

        elif opcode == 0x03:  # ADD reg1, reg2
            r1 = self.memory[self.pc]; self.pc += 1
            r2 = self.memory[self.pc]; self.pc += 1
            self.registers[r1] = (self.registers[r1] + self.registers[r2]) & 0xFF
            self.zero_flag = (self.registers[r1] == 0)

        elif opcode == 0x04:  # SUB reg1, reg2
            r1 = self.memory[self.pc]; self.pc += 1
            r2 = self.memory[self.pc]; self.pc += 1
            self.registers[r1] = (self.registers[r1] - self.registers[r2]) & 0xFF
            self.zero_flag = (self.registers[r1] == 0)

        elif opcode == 0x01:  # LOAD reg, addr
            reg  = self.memory[self.pc]; self.pc += 1
            addr = self.memory[self.pc]; self.pc += 1
            self.registers[reg] = self.memory[addr]

        elif opcode == 0x02:  # STORE reg, addr
            reg  = self.memory[self.pc]; self.pc += 1
            addr = self.memory[self.pc]; self.pc += 1
            self.memory[addr] = self.registers[reg]

        elif opcode == 0x06:  # JMP addr
            self.pc = self.memory[self.pc]

        elif opcode == 0x07:  # JZ addr
            addr = self.memory[self.pc]; self.pc += 1
            if self.zero_flag: self.pc = addr

        elif opcode == 0x08:  # HALT
            self.halted = True

    def run(self, max_cycles=1000):
        while not self.halted and self.cycles < max_cycles:
            opcode = self.fetch()
            self.decode_and_execute(opcode)
        return self.registers, self.memory

# Example: compute 5 + 3
cpu = SimpleCPU()
program = [
    0x05, 0, 5,    # MOV R0, 5
    0x05, 1, 3,    # MOV R1, 3
    0x03, 0, 1,    # ADD R0, R1  (R0 = 8)
    0x08           # HALT
]
cpu.load_program(program)
regs, mem = cpu.run()
print(f"R0 = {regs[0]}")  # R0 = 8`,
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'CPU components: ALU (arithmetic), Control Unit (orchestration), Registers (ultra-fast storage), PC (current instruction address).',
            'Fetch-Decode-Execute: fetch instruction from memory → decode opcode → execute → writeback result. Repeat.',
            'Pipelining overlaps stages: 4 instructions can be in different stages simultaneously. Improves throughput, not latency.',
            'Pipeline hazards: data (dependency), control (branch), structural (resource conflict). Stalls or forwarding resolve them.',
            'Clock speed = cycles/second. Multi-core = multiple independent CPUs on one chip. Hyperthreading = 2 threads per physical core.',
          ],
        },
      ],
      exercises: [
        {
          id: 'ca-cpu-simulator',
          title: 'Build an 8-bit CPU Simulator',
          description: 'Implement a minimal CPU simulator with 4 registers (R0-R3), a program counter, zero flag, and 256 bytes of memory. Support opcodes: MOV(5)=load immediate, ADD(3), SUB(4), HALT(8). Run the given program and return final register values.',
          type: 'coding',
          starterCode: `function runCPU(program) {
  const registers = [0, 0, 0, 0]; // R0-R3
  const memory = new Uint8Array(256);
  let pc = 0;
  let zeroFlag = false;
  let halted = false;

  // Load program into memory
  for (let i = 0; i < program.length; i++) {
    memory[i] = program[i] & 0xFF;
  }

  while (!halted && pc < 256) {
    const opcode = memory[pc++];

    if (opcode === 0x05) {        // MOV reg, imm
      const reg = memory[pc++];
      const imm = memory[pc++];
      registers[reg] = imm;
    } else if (opcode === 0x03) { // ADD reg1, reg2
      const r1 = memory[pc++];
      const r2 = memory[pc++];
      registers[r1] = (registers[r1] + registers[r2]) & 0xFF;
      zeroFlag = registers[r1] === 0;
    } else if (opcode === 0x04) { // SUB reg1, reg2
      const r1 = memory[pc++];
      const r2 = memory[pc++];
      registers[r1] = (registers[r1] - registers[r2] + 256) & 0xFF;
      zeroFlag = registers[r1] === 0;
    } else if (opcode === 0x08) { // HALT
      halted = true;
    }
  }

  return registers;
}`,
          testCases: [
            {
              input: [[0x05,0,5, 0x05,1,3, 0x03,0,1, 0x08]],
              expected: [8, 3, 0, 0],
              label: 'MOV R0,5; MOV R1,3; ADD R0,R1; HALT → R0=8',
            },
            {
              input: [[0x05,0,10, 0x05,1,4, 0x04,0,1, 0x08]],
              expected: [6, 4, 0, 0],
              label: 'MOV R0,10; MOV R1,4; SUB R0,R1; HALT → R0=6',
            },
            {
              input: [[0x05,0,255, 0x05,1,1, 0x03,0,1, 0x08]],
              expected: [0, 1, 0, 0],
              label: '255 + 1 = 256 → 0 (8-bit overflow)',
            },
          ],
          hints: [
            'Uint8Array automatically clamps values to 0-255, giving you 8-bit overflow for free',
            'Each opcode is followed by its operands — read them in sequence from memory using pc++',
            'ADD and SUB should update the zero flag (zeroFlag = result === 0)',
            'Use & 0xFF to ensure 8-bit arithmetic for add/sub in plain arrays',
          ],
        },
      ],
      quiz: [
        {
          question: 'What does the Program Counter (PC) register store?',
          options: [
            'The result of the last arithmetic operation',
            'The memory address of the NEXT instruction to execute',
            'The current instruction being decoded',
            'The base address of the current stack frame',
          ],
          correct: 1,
          explanation: 'The PC (also called Instruction Pointer, IP, on x86) always holds the address of the NEXT instruction to fetch. After each fetch, the CPU increments PC. Jump instructions change PC to redirect execution.',
        },
        {
          type: 'fill_blank' as const,
          question: 'CPU pipelining allows multiple instructions to be in different [BLANK] simultaneously. A branch instruction can cause a pipeline [BLANK] if the processor guessed the wrong path.',
          blanks: ['stages', 'flush'],
          explanation: 'The classic 5-stage pipeline: Fetch, Decode, Execute, Memory access, Writeback. With pipelining, 5 instructions can be in different stages at once. A mispredicted branch flushes the pipeline (discards in-progress instructions) and restarts from the correct address — costing 10-20 cycles.',
        },
      ],
    },
    {
      id: 'ca-cache-memory',
      title: 'Cache & Memory Hierarchy',
      duration: '45 min',
      sections: [
        {
          type: 'text',
          content: 'RAM is ~100x slower than the CPU. Without caches, the CPU would spend most of its time waiting for memory. Cache is small, fast SRAM sitting between the CPU and RAM that holds frequently-used data. The cache system exploits two key observations: temporal locality (recently used data will be used again soon) and spatial locality (data near recently-used data will be used soon).',
        },
        {
          type: 'code',
          language: 'text',
          title: 'Memory Hierarchy & Latency Numbers',
          content: `Storage Level      Size      Latency    Bandwidth   Cost/GB
─────────────────────────────────────────────────────────
CPU Registers      ~1 KB     <1 ns      ∞           N/A
L1 Cache           32-64 KB  ~1 ns      ~1 TB/s     Very High
L2 Cache           256 KB    ~4 ns      ~400 GB/s   High
L3 Cache           8-32 MB   ~10 ns     ~200 GB/s   Medium-High
DRAM (RAM)         8-128 GB  ~60 ns     ~50 GB/s    ~$5/GB
NVMe SSD           0.5-4 TB  ~100 µs    ~7 GB/s     ~$0.10/GB
SATA SSD           0.5-4 TB  ~200 µs    ~600 MB/s   ~$0.05/GB
HDD                1-20 TB   ~10 ms     ~200 MB/s   ~$0.02/GB

Key insight: L1 is 60,000× faster than SSD!
Missing cache (cache miss) → go to next level:
  L1 miss → check L2 (4ns penalty)
  L2 miss → check L3 (10ns penalty)
  L3 miss → go to RAM (60ns penalty) ← BIG STALL
  RAM miss (page fault) → go to disk (ms!) ← CATASTROPHIC

Cache hit rate matters enormously:
  99% hit rate: avg latency ≈ 0.99×1ns + 0.01×60ns = 1.6ns
  90% hit rate: avg latency ≈ 0.90×1ns + 0.10×60ns = 6.9ns (4.3× slower!)`,
        },
        {
          type: 'code',
          language: 'text',
          title: 'Direct-Mapped Cache — How It Works',
          content: `Direct-Mapped Cache with 4 lines, each holding 4 bytes (16 bytes total):

Memory address split into:
┌─────────────┬──────────┬────────┐
│    Tag      │  Index   │ Offset │
│  (rest)     │  (2 bits)│(2 bits)│
└─────────────┴──────────┴────────┘

Index  = which cache line (4 lines → 2 bits)
Offset = which byte within the line (4 bytes → 2 bits)
Tag    = remaining bits, stored in cache to identify which memory block

Access memory address 0b10_11_01 = 0x2D:
  Offset = 01 → byte 1 within the line
  Index  = 11 → cache line 3
  Tag    = 10

Cache line 3: [Valid=1, Tag=10, Data=[byte0,byte1,byte2,byte3]]
  If Tag matches: CACHE HIT → return data[offset]
  If Tag mismatch: CACHE MISS → fetch 4 bytes from memory, update line

Cache Conflict Miss:
  Address 0b00_00_xx (index=0, tag=00) and
  Address 0b01_00_xx (index=0, tag=01) compete for LINE 0!
  Alternating accesses → every access is a miss (thrashing)

Set-Associative Cache (better):
  2-way set associative: 2 "ways" per set
  Each set can hold 2 different tags → less conflict
  4-way = 4 slots per set. Full associativity = LRU replacement anywhere.`,
        },
        {
          type: 'code',
          language: 'javascript',
          title: 'Cache-Friendly vs Cache-Hostile Code',
          content: `// Cache performance is REAL and measurable.
// Column-major vs row-major traversal:

const N = 1000;
const matrix = Array.from({ length: N }, () => new Array(N).fill(1));

// ROW-MAJOR (cache friendly) — access consecutive memory
// Each row is contiguous in memory. Cache line loads next elements automatically.
function rowMajorSum(mat) {
  let sum = 0;
  for (let i = 0; i < N; i++)
    for (let j = 0; j < N; j++)
      sum += mat[i][j];  // accesses mat[i][0], mat[i][1], ... — sequential
  return sum;
}

// COLUMN-MAJOR (cache hostile) — skips entire rows between accesses
// Accesses mat[0][j], mat[1][j], mat[2][j], ... — stride = row size
function colMajorSum(mat) {
  let sum = 0;
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++)
      sum += mat[i][j];  // jumps N×4 bytes between each access
  return sum;
}

// rowMajorSum: ~100ms (cache hits)
// colMajorSum: ~800ms (cache misses — 8× slower for same N² operations!)

// PRACTICAL CACHE TIPS:
// 1. Use arrays of structs → prefer struct of arrays for hot paths
// 2. Keep hot data together (struct fields used in same loop)
// 3. Prefetch: access data in sequential order
// 4. Avoid pointer chasing (linked lists = cache nightmare)
// 5. False sharing: two threads writing to same cache line → contention`,
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'L1 cache: ~1ns. RAM: ~60ns. That 60× difference is why cache misses are so expensive.',
            'Temporal locality: recently used data will be used again. Spatial locality: data near recently-used data will be used.',
            'Cache line: minimum unit loaded from memory (64 bytes). Loading one byte loads 64 bytes into cache.',
            'Direct-mapped: each memory address maps to exactly one cache line. Fast but prone to conflicts. Set-associative: multiple slots per set, less thrashing.',
            'Write sequential, access arrays row-by-row, avoid pointer chasing — these are the secrets to cache-friendly code.',
          ],
        },
      ],
      exercises: [
        {
          id: 'ca-cache-simulator',
          title: 'Build a Cache Simulator',
          description: 'Implement a direct-mapped cache simulator. Given cache size in lines, line size in bytes, and a sequence of memory access addresses, return the total number of cache hits and misses.',
          type: 'coding',
          starterCode: `function simulateCache(numLines, lineSize, addresses) {
  // Direct-mapped cache
  // Each address maps to: line index = floor(addr/lineSize) % numLines
  // Tag = floor(addr/lineSize)
  // Return: { hits: number, misses: number }

  const cache = new Array(numLines).fill(null); // stores tags
  let hits = 0, misses = 0;

  for (const addr of addresses) {
    const blockIndex = Math.floor(addr / lineSize);
    const lineIndex = blockIndex % numLines;
    const tag = blockIndex;

    if (cache[lineIndex] === tag) {
      hits++;
    } else {
      misses++;
      cache[lineIndex] = tag; // evict and load new block
    }
  }

  return { hits, misses };
}`,
          testCases: [
            {
              input: [4, 4, [0, 1, 2, 3, 4, 5, 6, 7, 0, 1, 2, 3]],
              expected: { hits: 4, misses: 8 },
              label: '4-line cache, 4-byte lines: second pass of first 4 blocks hits',
            },
            {
              input: [2, 4, [0, 4, 8, 0, 4, 8]],
              expected: { hits: 0, misses: 6 },
              label: 'conflict: 0,4,8 all map to same lines in 2-line cache',
            },
            {
              input: [4, 4, [0, 0, 0, 0, 0]],
              expected: { hits: 4, misses: 1 },
              label: 'same address repeated: 1 miss then all hits',
            },
          ],
          hints: [
            'Block index = floor(address / lineSize) — which memory block does this address belong to?',
            'Line index = blockIndex % numLines — which cache line does this block map to?',
            'Tag = blockIndex — used to detect if the right block is currently in this line',
            'On a miss: store the new tag in cache[lineIndex], evicting whatever was there',
          ],
        },
      ],
      quiz: [
        {
          question: 'Why is traversing a 2D array column-by-column slower than row-by-row?',
          options: [
            'The CPU cannot process columns as fast as rows',
            'Column access skips memory locations, causing cache misses every access',
            'Columns require more index calculations',
            'The operating system uses row-first memory allocation',
          ],
          correct: 1,
          explanation: '2D arrays are stored row-by-row in memory (row-major order). When you access mat[i][j] then mat[i+1][j], you\'re jumping an entire row (thousands of bytes) between accesses. The cache loaded the bytes around mat[i][j] (spatial locality), but mat[i+1][j] is far away — a cache miss. Row-by-row access is sequential and stays in cached data.',
        },
        {
          type: 'fill_blank' as const,
          question: 'A cache line typically holds [BLANK] bytes. When any byte is accessed, the CPU loads the entire [BLANK] into cache (spatial locality).',
          blanks: ['64', 'cache line'],
          explanation: 'Modern CPUs always transfer data in 64-byte cache lines. Accessing byte 0 of a block loads bytes 0-63 into cache. This is why sequential access (arrays) is so much faster than random access — subsequent bytes are already in the loaded cache line.',
        },
        {
          type: 'code_predict' as const,
          question: 'With a 2-line, 4-byte direct-mapped cache, what happens with these addresses?',
          code: `# Cache: 2 lines, line size = 4 bytes
# Address 0: block 0, line 0
# Address 4: block 1, line 1
# Address 8: block 2, line 0  (conflict with address 0!)
accesses = [0, 4, 8, 0]
# What is the hit/miss pattern?`,
          expected: 'miss, miss, miss, miss',
          explanation: 'Address 0 → line 0 (miss, load block 0). Address 4 → line 1 (miss, load block 1). Address 8 → line 0 (miss! block 2 evicts block 0). Address 0 → line 0 (miss! block 0 evicts block 2). This is "cache thrashing" — 4 accesses to 3 addresses but zero hits.',
        },
      ],
    },
    {
      id: 'ca-assembly',
      title: 'Assembly Language Basics',
      duration: '50 min',
      sections: [
        {
          type: 'text',
          content: 'Assembly language is the lowest-level human-readable programming language. Each instruction maps 1:1 to machine code that the CPU executes directly. Modern high-level code (C, Python, JavaScript) eventually compiles down to machine code. Understanding assembly helps you: optimize hot paths, understand compiler output, debug crashes, and learn how security exploits work.',
        },
        {
          type: 'code',
          language: 'nasm',
          title: 'x86-64 Assembly — Registers & Basic Instructions',
          content: `; x86-64 Assembly (Intel syntax)
; Registers (64-bit names, 32-bit in parens):
;   RAX (EAX) - accumulator, return values
;   RBX (EBX) - base, general purpose
;   RCX (ECX) - counter (loops)
;   RDX (EDX) - data, multiply/divide helper
;   RSP (ESP) - stack pointer (top of stack)
;   RBP (EBP) - base pointer (frame pointer)
;   RSI (ESI) - source index (string ops)
;   RDI (EDI) - destination index, 1st argument
;   R8-R15    - extra general purpose (64-bit only)

; ── DATA MOVEMENT ────────────────────────────────────
MOV rax, 42          ; rax = 42  (immediate)
MOV rbx, rax         ; rbx = rax (register to register)
MOV rax, [rbx]       ; rax = Memory[rbx]  (load)
MOV [rax], rbx       ; Memory[rax] = rbx  (store)
MOV rax, [rbx + 8]   ; rax = Memory[rbx + 8] (indexed)

; ── ARITHMETIC ───────────────────────────────────────
ADD rax, rbx         ; rax = rax + rbx
SUB rax, 5          ; rax = rax - 5
IMUL rax, rbx       ; rax = rax * rbx (signed)
IDIV rcx            ; rdx:rax / rcx → quotient in rax, remainder in rdx
INC rax             ; rax++
DEC rbx             ; rbx--
NEG rax             ; rax = -rax

; ── BITWISE ──────────────────────────────────────────
AND rax, 0xFF       ; rax &= 0xFF  (mask to low byte)
OR  rax, 0x01       ; rax |= 1     (set bit 0)
XOR rax, rax        ; rax = 0      (fastest way to zero a register!)
SHL rax, 3          ; rax <<= 3    (multiply by 8)
SHR rax, 1          ; rax >>= 1    (divide by 2)

; ── CONTROL FLOW ─────────────────────────────────────
CMP rax, rbx        ; sets flags based on rax - rbx (doesn't change rax)
JE  label           ; jump if equal (ZF=1)
JNE label           ; jump if not equal (ZF=0)
JG  label           ; jump if greater (signed)
JL  label           ; jump if less (signed)
JMP label           ; unconditional jump

; ── STACK ────────────────────────────────────────────
PUSH rax            ; RSP -= 8; Memory[RSP] = rax
POP  rbx            ; rbx = Memory[RSP]; RSP += 8
CALL func           ; PUSH return_addr; JMP func
RET                 ; POP rip (return address)`,
        },
        {
          type: 'code',
          language: 'nasm',
          title: 'Writing a Simple Function in Assembly',
          content: `; Function: int add(int a, int b)
; Arguments: RDI=a, RSI=b (Linux/Mac calling convention)
; Return value: RAX

section .text
global add

add:
    MOV rax, rdi    ; rax = a (first argument)
    ADD rax, rsi    ; rax += b (second argument)
    RET             ; return rax

; ── A LOOP: sum array elements ───────────────────────
; int sum(int* arr, int len)
; RDI = arr pointer, RSI = len

sum:
    XOR  rax, rax   ; rax = 0 (result)
    XOR  rcx, rcx   ; rcx = 0 (index i)
.loop:
    CMP  rcx, rsi   ; if i >= len: done
    JGE  .done
    MOV  edx, [rdi + rcx*4]  ; edx = arr[i] (4 bytes per int)
    ADD  rax, rdx   ; result += arr[i]
    INC  rcx        ; i++
    JMP  .loop
.done:
    RET

; ── STACK FRAME (typical function prologue/epilogue) ─
; Necessary for local variables and calling other functions

my_func:
    PUSH rbp          ; save caller's base pointer
    MOV  rbp, rsp     ; rbp = current stack frame base
    SUB  rsp, 32      ; allocate 32 bytes for local vars

    ; local var at [rbp - 8]
    MOV  qword [rbp - 8], 42

    ; ... function body ...

    MOV  rsp, rbp     ; restore stack (deallocate locals)
    POP  rbp          ; restore caller's base pointer
    RET`,
        },
        {
          type: 'code',
          language: 'text',
          title: 'How C Code Becomes Assembly',
          content: `// C source code
int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

// Compiles to (approximately, gcc -O0):
factorial:
    PUSH  rbp
    MOV   rbp, rsp
    SUB   rsp, 16
    MOV   [rbp-4], edi      ; store n on stack

    CMP   dword [rbp-4], 1  ; if n <= 1
    JG    .recurse
    MOV   eax, 1            ; return 1
    JMP   .return

.recurse:
    MOV   eax, [rbp-4]      ; eax = n
    SUB   eax, 1            ; eax = n - 1
    MOV   edi, eax          ; arg1 = n - 1
    CALL  factorial          ; call factorial(n-1)
    IMUL  eax, [rbp-4]      ; eax = factorial(n-1) * n
    ; (result is in eax)

.return:
    LEAVE                   ; MOV rsp, rbp; POP rbp
    RET

; With -O2 (optimization), compiler converts to iterative loop!
; This is why optimization matters — recursive → loop transformation`,
        },
        {
          type: 'tip',
          title: 'Read Your Compiler\'s Output',
          content: 'Use Compiler Explorer (godbolt.org) to see exactly what assembly your C/C++/Rust code produces. Try different optimization flags (-O0, -O1, -O2, -O3). You\'ll be amazed how much the compiler transforms your code. This is also how you spot performance issues: if you see a memory read in a tight loop that should be a register, you have a missed optimization.',
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'x86-64 has 16 general-purpose registers (RAX-RDX, RSP, RBP, RSI, RDI, R8-R15). RAX = return value.',
            'Linux/Mac calling convention: args in RDI, RSI, RDX, RCX, R8, R9. Stack alignment must be 16 bytes.',
            'CMP sets flags without changing registers. JE/JNE/JG/JL branch based on flags.',
            'PUSH/POP manipulate the stack. CALL pushes return address then jumps. RET pops return address and jumps to it.',
            'XOR reg, reg is the fastest way to zero a register (single instruction, breaks false dependency).',
          ],
        },
      ],
      exercises: [
        {
          id: 'ca-assembler',
          title: 'Build an Assembler for a Tiny ISA',
          description: 'Implement an assembler that translates assembly mnemonics into machine code bytes for our 8-bit CPU. The ISA: MOV reg,imm → [0x05, reg, imm], ADD reg1,reg2 → [0x03, r1, r2], SUB reg1,reg2 → [0x04, r1, r2], HALT → [0x08]. Register names: R0=0, R1=1, R2=2, R3=3.',
          type: 'coding',
          starterCode: `function assemble(sourceCode) {
  // sourceCode: string of assembly instructions, one per line
  // Return: array of bytes (machine code)

  const lines = sourceCode.trim().split('\\n')
    .map(l => l.trim())
    .filter(l => l && !l.startsWith(';'));  // remove blanks and comments

  const OPCODES = { MOV: 0x05, ADD: 0x03, SUB: 0x04, HALT: 0x08 };
  const REGS = { R0: 0, R1: 1, R2: 2, R3: 3 };

  const bytes = [];

  for (const line of lines) {
    const parts = line.replace(/,/g, ' ').split(/\\s+/);
    const mnemonic = parts[0].toUpperCase();

    if (mnemonic === 'HALT') {
      bytes.push(OPCODES.HALT);
    } else if (mnemonic === 'MOV') {
      const reg = REGS[parts[1].toUpperCase()];
      const imm = parseInt(parts[2]);
      bytes.push(OPCODES.MOV, reg, imm);
    } else if (mnemonic === 'ADD') {
      const r1 = REGS[parts[1].toUpperCase()];
      const r2 = REGS[parts[2].toUpperCase()];
      bytes.push(OPCODES.ADD, r1, r2);
    } else if (mnemonic === 'SUB') {
      const r1 = REGS[parts[1].toUpperCase()];
      const r2 = REGS[parts[2].toUpperCase()];
      bytes.push(OPCODES.SUB, r1, r2);
    }
  }

  return bytes;
}`,
          testCases: [
            {
              input: ['MOV R0, 5\nMOV R1, 3\nADD R0, R1\nHALT'],
              expected: [0x05, 0, 5, 0x05, 1, 3, 0x03, 0, 1, 0x08],
            },
            {
              input: ['; Comment line\nMOV R2, 10\nSUB R2, R0\nHALT'],
              expected: [0x05, 2, 10, 0x04, 2, 0, 0x08],
            },
          ],
          hints: [
            'Split each line by whitespace, treat commas as separators',
            'Map mnemonic strings to opcodes, register names to numbers',
            'Build a flat array of bytes — push opcode, then operands',
            'Skip blank lines and lines starting with ; (comments)',
          ],
        },
      ],
      quiz: [
        {
          question: 'In x86-64 Linux calling convention, where is the first function argument passed?',
          options: ['On the stack', 'In the RAX register', 'In the RDI register', 'In the RBX register'],
          correct: 2,
          explanation: 'Linux/macOS (System V AMD64 ABI) passes the first 6 integer arguments in RDI, RSI, RDX, RCX, R8, R9. Additional arguments go on the stack. The return value is in RAX. Windows uses a different convention (RCX, RDX, R8, R9).',
        },
        {
          type: 'code_predict' as const,
          question: 'What does this assembly compute?',
          code: `; RAX = 5, RBX = 3
XOR  rcx, rcx    ; rcx = ?
ADD  rcx, rax    ; rcx = ?
ADD  rcx, rbx    ; rcx = ?
SHL  rcx, 1      ; rcx = ?`,
          expected: '16',
          explanation: 'XOR rcx,rcx → rcx=0. ADD rcx,rax → rcx=5. ADD rcx,rbx → rcx=8. SHL rcx,1 → rcx = 8<<1 = 16. SHL by 1 = multiply by 2. So this computes (5+3)*2=16.',
        },
        {
          type: 'fill_blank' as const,
          question: 'The [BLANK] instruction saves the current instruction address and jumps to a function. The [BLANK] instruction retrieves that address and returns to the caller.',
          blanks: ['CALL', 'RET'],
          explanation: 'CALL pushes the address of the next instruction (return address) onto the stack, then jumps to the target function. RET pops that return address and jumps to it, resuming execution after the original CALL instruction.',
        },
      ],
    },
    {
      id: 'ca-program-execution',
      title: 'How Programs Execute',
      duration: '45 min',
      sections: [
        {
          type: 'text',
          content: 'When you write `python script.py` or run a compiled binary, a complex chain of events happens before the first line of your code executes. Understanding this pipeline — from source text to running process — explains why compilation errors happen, how linking works, what shared libraries are, and why some bugs only appear at runtime.',
        },
        {
          type: 'code',
          language: 'text',
          title: 'The Compilation Pipeline (C)',
          content: `Source Code (.c)
      │
      ▼  Preprocessor (cpp)
Expanded Source — #include and #define resolved
  • #include <stdio.h> → copies stdio.h contents inline
  • #define MAX 100  → replaces MAX with 100 everywhere
  • #ifdef, #endif conditional compilation
      │
      ▼  Compiler (gcc frontend)
Assembly Code (.s)
  • Type checking, syntax validation
  • Optimization (constant folding, loop unrolling, inlining)
  • Generates architecture-specific assembly
      │
      ▼  Assembler (as)
Object File (.o) — Binary, but UNRESOLVED references
  • Machine code for this file's functions
  • Symbol table: "this file defines add(), needs printf()"
  • Relocation table: "patch these addresses when linked"
      │
      ▼  Linker (ld)
Executable (a.out / myprogram)
  • Combines ALL .o files
  • Resolves symbol references (finds printf in libc.a)
  • Static linking: copies library code into executable
  • Dynamic linking: records "need libpthread.so at runtime"
      │
      ▼  Loader (OS kernel)
Running Process
  • Reads ELF header to find program entry point
  • Maps sections to virtual memory (mmap)
  • Dynamic linker (ld.so) loads shared libraries
  • Sets up stack, initializes argc/argv
  • Jumps to _start → main()`,
        },
        {
          type: 'code',
          language: 'c',
          title: 'ELF Binary Format & Memory Sections',
          content: `// When compiled, your C code is organized into sections:

// .text section — machine code (read-only, executable)
int add(int a, int b) {
    return a + b;
}

// .rodata section — read-only constants
const char *msg = "Hello World";        // string literal → .rodata
const int TABLE[] = {1, 2, 3, 4, 5};   // const array → .rodata

// .data section — initialized global/static (read-write)
int global_counter = 100;              // initialized → .data
static float pi = 3.14f;              // initialized static → .data

// .bss section — uninitialized global/static (read-write)
// BSS = "Block Started by Symbol"
// The OS zeroes this at startup. NOT stored in the binary file!
int uninitialized_global;              // uninitialized → .bss
static char buffer[1024];             // → .bss (saves disk space!)

// Stack (runtime) — function call frames
// Heap (runtime) — malloc/new allocations

/*
Memory layout at runtime:

High address
┌──────────────────┐
│      Stack       │ ← grows down: local vars, return addrs
│        ↓         │
│                  │
│        ↑         │
│       Heap       │ ← grows up: malloc/new allocations
├──────────────────┤
│      .bss        │ ← zeroed by OS
├──────────────────┤
│      .data       │ ← from binary file
├──────────────────┤
│     .rodata      │ ← from binary file (read-only)
├──────────────────┤
│      .text       │ ← from binary file (read-only, executable)
└──────────────────┘
Low address (0x400000 typical start)
*/`,
        },
        {
          type: 'code',
          language: 'bash',
          title: 'Inspecting Binaries with Linux Tools',
          content: `# Examine an ELF binary:
file myprogram          # shows: ELF 64-bit LSB executable, x86-64, ...
size myprogram          # text/data/bss section sizes
readelf -h myprogram    # ELF header (entry point, architecture)
readelf -S myprogram    # all sections
nm myprogram            # symbol table (functions and global vars)
nm myprogram | grep -i undefined  # unresolved symbols

# Disassemble — convert machine code back to assembly
objdump -d myprogram                    # disassemble .text section
objdump -d myprogram | grep "<main>"    # just the main function

# Dynamic library dependencies
ldd myprogram           # what shared libraries are needed?
# Output: linux-vdso.so.1, libpthread.so.0, libc.so.6

# Examine running process memory
cat /proc/1234/maps    # virtual memory map of PID 1234
pmap 1234              # nicer format

# Compilation flags that affect execution:
# -O0  no optimization (default for debugging)
# -O2  standard optimization
# -O3  aggressive optimization (may change behavior!)
# -g   include debug symbols (for gdb)
# -static  bundle all libs into binary (no .so deps)
# -shared  build a shared library (.so)`,
        },
        {
          type: 'keypoints',
          content: '',
          items: [
            'Compilation pipeline: Source → Preprocessor → Assembly → Object files → Linker → Executable → Loader → Process.',
            'Static linking: library code copied into binary. Dynamic linking: shared library loaded at runtime (.so/.dll).',
            'ELF sections: .text (code), .rodata (constants), .data (init globals), .bss (uninit globals — not stored in file).',
            'Stack grows downward. Heap grows upward. They share the same virtual address space with a gap between them.',
            'The OS zeroes .bss at startup — that\'s why uninitialized global int arrays are 0 in C.',
          ],
        },
      ],
      exercises: [
        {
          id: 'ca-linker-simulator',
          title: 'Simulate Symbol Resolution',
          description: 'Given a list of object files (each with defined and required symbols), simulate a linker that resolves all symbol references. Return unresolved symbols (required but not defined anywhere) as an array.',
          type: 'coding',
          starterCode: `function simulateLinker(objectFiles) {
  // objectFiles: [{ name, defines: string[], requires: string[] }]
  // Return: array of unresolved symbol names (sorted)

  const defined = new Set();
  const required = new Set();

  for (const obj of objectFiles) {
    for (const sym of obj.defines)  defined.add(sym);
    for (const sym of obj.requires) required.add(sym);
  }

  // Unresolved = required but not defined in any object file
  const unresolved = [...required].filter(s => !defined.has(s));
  return unresolved.sort();
}`,
          testCases: [
            {
              input: [[
                { name: 'main.o',  defines: ['main'],  requires: ['printf', 'add'] },
                { name: 'math.o',  defines: ['add', 'sub'], requires: [] },
                { name: 'libc.a',  defines: ['printf', 'malloc', 'free'], requires: [] },
              ]],
              expected: [],
              label: 'all symbols resolved',
            },
            {
              input: [[
                { name: 'main.o',  defines: ['main'],  requires: ['printf', 'connect'] },
                { name: 'libc.a',  defines: ['printf', 'malloc'], requires: [] },
              ]],
              expected: ['connect'],
              label: 'connect is unresolved (need -lsocket)',
            },
          ],
          hints: [
            'Collect all defined symbols from all object files into a Set',
            'Collect all required symbols from all object files',
            'Unresolved = required.filter(sym => !defined.has(sym))',
          ],
        },
      ],
      quiz: [
        {
          question: 'Why is the .bss section NOT stored in the executable file on disk?',
          options: [
            'Because .bss contains read-only data',
            'Because uninitialized globals are all zeroed by the OS at startup, so only the size needs to be stored',
            'Because .bss is loaded from a separate file',
            'Because .bss is part of the stack',
          ],
          correct: 1,
          explanation: 'The OS guarantees that all uninitialized global memory starts as zero. So the executable only needs to record the SIZE of .bss (e.g., "reserve 4096 zero bytes here"). Storing 4096 actual zero bytes in the binary would waste disk space with no benefit.',
        },
        {
          type: 'fill_blank' as const,
          question: 'The [BLANK] resolves symbol references between object files and produces an executable. When using dynamic linking, the shared library is loaded at runtime by the [BLANK].',
          blanks: ['linker', 'dynamic linker (ld.so)'],
          explanation: 'The linker (ld) combines .o files, resolves calls between them (e.g., main.o calling add() in math.o), and produces the final binary. For shared libraries (.so/.dll), the dynamic linker (ld.so on Linux) loads them into the process\'s address space when the program starts.',
        },
        {
          type: 'debug' as const,
          question: 'A C program compiles fine but crashes at runtime with "undefined symbol: pthread_create". What is the problem?',
          code: `// main.c
#include <pthread.h>
int main() {
    pthread_t t;
    pthread_create(&t, NULL, my_thread, NULL);
}

// Compile command:
// gcc main.c -o myprogram
// ./myprogram → undefined symbol: pthread_create`,
          language: 'c',
          options: [
            'pthread.h is not installed on the system',
            'pthread_create is a macro, not a function',
            'Missing -lpthread linker flag — the pthreads shared library is not linked',
            'The function should be called posix_thread_create',
          ],
          correct: 2,
          explanation: 'pthread_create is defined in libpthread.so. The compiler finds the header (pthread.h) fine, but the linker can\'t find the implementation. Fix: gcc main.c -o myprogram -lpthread. The -l flag tells the linker to search libpthread.so for unresolved symbols.',
        },
      ],
    },
    ...computerArchitectureExtraLessons,
  ],
};
