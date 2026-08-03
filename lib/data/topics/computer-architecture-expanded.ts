import type { Lesson } from '../../types';

/**
 * Additional Computer Architecture lessons, spread into
 * computerArchitectureTopic. Existing lessons cover binary and number
 * systems, CPU architecture, the cache hierarchy, assembly basics, and how
 * programs execute. These complete the hardware story from transistors
 * upward without repeating the Low-Level Programming topic.
 */
export const computerArchitectureExtraLessons: Lesson[] = [
  // ── 1. DIGITAL LOGIC ───────────────────────────────────────────────────────
  {
    id: 'ca-digital-logic',
    title: 'Digital Logic — From Transistors to an ALU',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Everything a computer does reduces to switches turning each other on and off. Following the path from a single transistor up to a circuit that can add two numbers is the moment computing stops being magic — and it takes about an hour.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Gates, and building arithmetic out of them',
        content: `A TRANSISTOR is a switch: a voltage on one terminal controls whether
current flows between the other two. Combine a few and you get a GATE.

  AND   1 only when BOTH inputs are 1
  OR    1 when EITHER input is 1
  NOT   inverts
  XOR   1 when the inputs DIFFER          <- the key to addition
  NAND  NOT AND        ⭐ UNIVERSAL: any circuit can be built from NAND
  NOR   NOT OR            alone, which is why chips are largely NAND

TRUTH TABLES define a gate completely:
    A B | AND  OR  XOR
    0 0 |  0    0   0
    0 1 |  0    1   1
    1 0 |  0    1   1
    1 1 |  1    1   0

── ADDING TWO BITS ──────────────────────────────────────────────
  HALF ADDER: sum = A XOR B, carry = A AND B
      0+0 = 0 carry 0
      1+1 = 0 carry 1     <- binary 10, which is why XOR gives the sum

  FULL ADDER adds a carry IN as well, so adders can be chained:
      sum   = A XOR B XOR Cin
      carry = (A AND B) OR (Cin AND (A XOR B))

  RIPPLE-CARRY ADDER: chain 32 full adders, each feeding its carry to
  the next. It works, and it is SLOW — the carry must physically
  propagate through all 32 stages before the answer is valid. This
  delay is a real limit on clock speed, which is why fast chips use a
  CARRY-LOOKAHEAD adder that computes the carries in parallel.

⚠ SUBTRACTION NEEDS NO NEW CIRCUIT. In two's complement, A - B is
  A + (NOT B) + 1. Invert B and set the carry-in to 1, and the same
  adder subtracts. This is a large part of why two's complement won.

── THE ALU ─────────────────────────────────────────────────────
An Arithmetic Logic Unit is those circuits side by side, with a
multiplexer selecting which result to output:
    opcode 000 -> ADD    011 -> OR
    opcode 001 -> SUB    100 -> XOR
    opcode 010 -> AND    101 -> shift
Plus FLAGS the rest of the CPU reads: zero, carry, negative, overflow.
Those flags are exactly what a conditional jump branches on.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Memory, clocks, and the datapath',
        content: `COMBINATIONAL logic (gates, adders) has no memory — the output is
purely a function of the current inputs.

SEQUENTIAL logic remembers. Feed a gate's output back into its input
and it can hold a value:
  SR LATCH      the simplest storage element: set, reset, hold
  D FLIP-FLOP   stores one bit, updating only on a CLOCK EDGE
  REGISTER      n flip-flops side by side, holding an n-bit value

THE CLOCK is a square wave that says "now". On each edge, every flip-
flop captures whatever its input settled to. Between edges, the
combinational logic computes the next value.

⚠ THIS IS WHAT SETS CLOCK SPEED. The cycle must be long enough for the
  SLOWEST path between two registers — the critical path — to settle.
  One slow circuit limits the whole chip, which is why architects
  obsess over the critical path and why deeper pipelines allow higher
  clocks (each stage is shorter).

  Propagation delay + setup time <= clock period.

── A MINIMAL DATAPATH ──────────────────────────────────────────
Putting it together, a simple CPU is:

  [ PC ] -> [ instruction memory ] -> [ decoder ]
                                          |
              [ register file ] <---------+
                    |    |
                    v    v
                  [   ALU   ] -> [ data memory ] -> back to registers
                       |
                  [ flags ] -> controls the next PC

  Each clock cycle: fetch the instruction the PC points at, decode it,
  read the registers it names, compute in the ALU, optionally touch
  memory, write the result back, and update the PC.

  The CONTROL UNIT is the circuit that turns an opcode into the right
  set of enable signals for everything above. Everything else follows
  from gates.

⚠ FROM HERE THE ABSTRACTIONS STACK: gates -> adders -> ALU -> datapath
  -> instruction set -> assembler -> compiler -> your language. Each
  layer hides the one beneath, and every one of them is built from the
  switch you started with.`,
      },
      {
        type: 'warning',
        title: 'The critical path limits the entire chip',
        content: 'A processor cannot be clocked faster than its slowest combinational path between registers. A single sluggish circuit — often the carry chain in an adder — caps the frequency for everything else on the die. This is why architects break work into more, shorter pipeline stages rather than making any one stage do more.',
      },
      {
        type: 'tip',
        title: 'Build one in a simulator',
        content: 'Digital, Logisim Evolution, or nandgame.com let you wire gates into a half adder, then a full adder, then a working ALU in an afternoon. Actually building the carry chain and watching it settle makes propagation delay concrete in a way that reading about it does not.',
      },
      {
        type: 'keypoints',
        items: [
          'Transistors form gates; NAND and NOR are universal, so any circuit can be built from either alone.',
          'XOR gives the sum bit and AND gives the carry — that is a half adder.',
          'Chaining full adders makes a ripple-carry adder, whose carry propagation limits speed.',
          'Two\'s complement means subtraction reuses the adder: invert and add one.',
          'An ALU is those circuits plus a multiplexer, producing zero/carry/negative/overflow flags.',
          'Flip-flops hold state and update on a clock edge; the clock period must exceed the critical path.',
          'The datapath is fetch, decode, read registers, compute, access memory, write back, update PC.',
        ],
      },
    ],
    exercises: [
      {
        id: 'ca-logic-ex1',
        title: 'Implement a Full Adder',
        description: 'Build addition from gates. fullAdder(a, b, carryIn) takes three bits (0 or 1) and returns { sum, carryOut } using only XOR, AND, and OR logic: sum is a XOR b XOR carryIn, and carryOut is (a AND b) OR (carryIn AND (a XOR b)). Return { sum: 0, carryOut: 0 } if any input is not 0 or 1.',
        type: 'coding',
        starterCode: `function fullAdder(a, b, carryIn) {
  // sum = a ^ b ^ carryIn
  // carryOut = (a & b) | (carryIn & (a ^ b))
}`,
        solution: `function fullAdder(a, b, carryIn) {
  const valid = (x) => x === 0 || x === 1;
  if (!valid(a) || !valid(b) || !valid(carryIn)) return { sum: 0, carryOut: 0 };

  const sum = a ^ b ^ carryIn;
  const carryOut = (a & b) | (carryIn & (a ^ b));
  return { sum, carryOut };
}`,
        testCases: [
          { input: [0, 0, 0], expected: { sum: 0, carryOut: 0 }, label: '0 + 0 = 0' },
          { input: [1, 0, 0], expected: { sum: 1, carryOut: 0 }, label: '1 + 0 = 1' },
          { input: [1, 1, 0], expected: { sum: 0, carryOut: 1 }, label: '1 + 1 = binary 10' },
          { input: [1, 1, 1], expected: { sum: 1, carryOut: 1 }, label: '1 + 1 + 1 = binary 11' },
          { input: [0, 1, 1], expected: { sum: 0, carryOut: 1 }, label: 'Carry in propagates' },
          { input: [2, 0, 0], expected: { sum: 0, carryOut: 0 }, label: 'Not a bit' },
        ],
        hints: [
          'JavaScript bitwise operators map directly onto the gates.',
          'XOR of all three inputs gives the sum bit.',
          'A carry out happens when at least two of the three inputs are 1.',
        ],
      },
      {
        id: 'ca-logic-ex2',
        title: 'Chain Adders Into a Ripple-Carry Adder',
        description: 'Chain full adders to add multi-bit numbers. rippleAdd(a, b) takes two equal-length arrays of bits, LEAST significant first, and returns { bits, overflow } — the sum in the same order and the final carry out. Return { bits: [], overflow: 0 } if the lengths differ.',
        type: 'coding',
        starterCode: `function rippleAdd(a, b) {
  // walk from the least significant bit, carrying into the next stage
}`,
        solution: `function rippleAdd(a, b) {
  if (a.length !== b.length) return { bits: [], overflow: 0 };

  const bits = [];
  let carry = 0;
  for (let i = 0; i < a.length; i++) {
    const sum = a[i] ^ b[i] ^ carry;
    carry = (a[i] & b[i]) | (carry & (a[i] ^ b[i]));
    bits.push(sum);
  }
  return { bits, overflow: carry };
}`,
        testCases: [
          {
            input: [[1, 0, 0, 0], [1, 0, 0, 0]],
            expected: { bits: [0, 1, 0, 0], overflow: 0 },
            label: '1 + 1 = 2 (bit 1 set)',
          },
          {
            input: [[1, 1, 1, 1], [1, 0, 0, 0]],
            expected: { bits: [0, 0, 0, 0], overflow: 1 },
            label: '15 + 1 overflows a 4-bit adder',
          },
          {
            input: [[0, 1, 0, 0], [0, 1, 0, 0]],
            expected: { bits: [0, 0, 1, 0], overflow: 0 },
            label: '2 + 2 = 4',
          },
          { input: [[1, 0], [1]], expected: { bits: [], overflow: 0 }, label: 'Mismatched widths' },
        ],
        hints: [
          'Least significant bit first means index 0 is the ones place.',
          'The carry from each stage becomes the carry-in of the next — that is the ripple.',
          'The final carry is the overflow flag the CPU exposes.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why is NAND described as a universal gate?',
        options: [
          'It is the fastest gate to build',
          'Any logic function can be constructed from NAND gates alone, so a chip can be fabricated from one repeated building block',
          'It uses the fewest transistors',
          'It is the only gate with two inputs',
        ],
        correct: 1,
        explanation: 'NOT, AND, OR, and everything built from them can be expressed purely in NAND. Manufacturing one gate type at enormous scale is far simpler than fabricating many, which is why NAND (and NOR) dominate real silicon.',
      },
      {
        question: 'In a half adder, why does XOR produce the sum bit?',
        options: [
          'XOR is faster than the alternatives',
          'The sum bit is 1 exactly when the inputs differ — 0+1 and 1+0 give 1, while 0+0 and 1+1 give 0 in that position',
          'XOR handles the carry as well',
          'It is a convention rather than logic',
        ],
        correct: 1,
        explanation: 'Adding 1+1 in binary is 10, so the sum bit is 0 and the carry is 1. That pattern — 1 only when the inputs differ — is exactly XOR, while the carry is exactly AND.',
      },
      {
        type: 'fill_blank',
        question: 'The clock period must be longer than the [BLANK] path, the slowest combinational route between two registers. Because of two\'s complement, subtraction reuses the adder by inverting one operand and setting the carry-in to [BLANK].',
        blanks: ['critical', '1'],
        explanation: 'One slow path caps the frequency of the entire chip, which is why work is split into more, shorter pipeline stages. Inverting B and adding one produces its two\'s complement negation, so A + (NOT B) + 1 computes A - B with no subtractor circuit at all.',
      },
      {
        question: 'What distinguishes sequential logic from combinational logic?',
        options: [
          'Sequential logic is faster',
          'Combinational output depends only on current inputs; sequential logic feeds output back to store state and updates on a clock edge',
          'Combinational logic requires a clock',
          'Sequential logic cannot use gates',
        ],
        correct: 1,
        explanation: 'An adder produces the same result for the same inputs every time, with no memory. Feeding a gate\'s output back to its input allows it to hold a value, which is how latches, flip-flops, and registers store state between clock cycles.',
      },
    ],
  },

  // ── 2. PIPELINING ──────────────────────────────────────────────────────────
  {
    id: 'ca-pipelining',
    title: 'Pipelining & Instruction-Level Parallelism',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'A CPU that finished one instruction before starting the next would waste most of its circuitry most of the time. Pipelining overlaps them the way an assembly line does — and the complications that creates are the reason modern processors are as complex as they are.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'The pipeline, and the hazards it creates',
        content: `A CLASSIC FIVE-STAGE PIPELINE
  IF  fetch      ID  decode/read registers     EX  execute
  MEM memory access                            WB  write back

  Without pipelining, one instruction at a time:
    I1: IF ID EX MEM WB
    I2:                IF ID EX MEM WB       5 cycles each

  Pipelined, one starts every cycle:
    I1: IF ID EX MEM WB
    I2:    IF ID EX MEM WB
    I3:       IF ID EX MEM WB

  LATENCY per instruction is unchanged — still 5 stages. THROUGHPUT
  approaches one instruction per cycle. That distinction matters: a
  deeper pipeline raises the clock and the throughput while making each
  individual instruction take longer in absolute terms.

── HAZARDS: why it is not that simple ──────────────────────────

DATA HAZARD — an instruction needs a result that is not ready
    add r1, r2, r3      ; r1 written in WB
    sub r4, r1, r5      ; needs r1 in EX, two stages earlier
  FIX 1 FORWARDING (bypassing): route the ALU output directly to the
        next instruction's input instead of waiting for the register
        write. Handles most cases with no stall at all.
  FIX 2 STALL (a bubble): when forwarding cannot help — notably a load
        followed immediately by a use of the loaded value, because the
        data only exists after MEM. Compilers reorder to avoid this.

CONTROL HAZARD — a branch, and the next address is not yet known
  The pipeline has already fetched instructions that may be wrong.
  A mispredict discards them, costing the depth of the pipeline —
  roughly 15-20 cycles on a modern deep design.

STRUCTURAL HAZARD — two stages want the same hardware at once.
  Solved by duplicating the resource (separate instruction and data
  caches is exactly this).`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Branch prediction, superscalar, and out-of-order',
        content: `BRANCH PREDICTION guesses the outcome and speculatively executes.
  If right, no cost. If wrong, flush and restart — a full pipeline
  refill.

  static     always predict taken (backward branches usually loop)
  1-bit      remember what it did last time
  2-bit      requires two consecutive misses to change its mind, which
             stops a single loop exit flipping the prediction
  correlating / TAGE
             predict from a history of recent branches
  Modern predictors exceed 95% accuracy, which is why deep pipelines
  are viable at all.

  ⚠ THIS IS WHY SORTED DATA CAN RUN FASTER. A loop containing
    "if (value > threshold)" over sorted input branches the same way
    for long runs and predicts almost perfectly; over shuffled input it
    mispredicts constantly. Same instructions, same data, several times
    the runtime.

SUPERSCALAR: multiple execution units, so several instructions issue in
  the SAME cycle. IPC (instructions per cycle) can exceed 1.

OUT-OF-ORDER EXECUTION: rather than stalling on a slow instruction,
  execute later independent instructions that are ready, then RETIRE
  results in program order so the visible behaviour is unchanged.
  This is what hides much of a cache miss.

SPECULATION is the underlying idea in all of it: do work that is
  probably needed, and discard it if not.
  ⚠ Speculation is also the root of Spectre and Meltdown — discarded
    work still leaves traces in the cache, and timing those traces
    leaks data across security boundaries. Mitigations for this cost
    real performance, which is why they were controversial.

WHAT THIS MEANS FOR CODE YOU WRITE
  • predictable branches are cheap; unpredictable ones are not
  • branchless alternatives can win in hot loops
  • independent instructions let the CPU overlap work — long dependency
    chains serialise everything
  • the compiler already schedules for this; your job is mostly not to
    obstruct it`,
      },
      {
        type: 'warning',
        title: 'A mispredicted branch costs the whole pipeline',
        content: 'When speculation is wrong, every instruction fetched after the branch is discarded and the pipeline refills from scratch — roughly 15-20 cycles on modern designs, comparable to an L2 cache access. This is why an unpredictable conditional inside a hot loop can dominate runtime even though the arithmetic is trivial.',
      },
      {
        type: 'tip',
        title: 'Measure branch misses, do not guess',
        content: '`perf stat` reports branch-misses alongside instructions and cycles. A high miss rate points at an unpredictable conditional, and the fix is usually restructuring the data or going branchless rather than optimising the arithmetic — which is often where people look first and find nothing.',
      },
      {
        type: 'keypoints',
        items: [
          'Pipelining overlaps instructions to raise throughput; per-instruction latency does not fall.',
          'Data hazards are mostly solved by forwarding; a load followed by an immediate use still stalls.',
          'A mispredicted branch flushes the pipeline, costing roughly its depth in cycles.',
          'Modern branch predictors exceed 95% accuracy, which makes deep pipelines practical.',
          'Sorted data can run several times faster purely because branches become predictable.',
          'Superscalar issues several instructions per cycle; out-of-order hides stalls and retires in order.',
          'Speculation leaves cache traces, which is the basis of Spectre and Meltdown.',
        ],
      },
    ],
    exercises: [
      {
        id: 'ca-pipeline-ex1',
        title: 'Compute Pipelined Execution Time',
        description: 'Compare pipelined and sequential timing. pipelineCycles(instructions, stages, stalls) returns { pipelined, sequential, speedup } where sequential is instructions × stages, pipelined is stages + (instructions - 1) + stalls, and speedup is sequential / pipelined rounded to 2 decimals. Return all zeros if instructions or stages is 0 or less.',
        type: 'coding',
        starterCode: `function pipelineCycles(instructions, stages, stalls) {
  // pipelined = fill the pipe once, then one instruction per cycle, plus stalls
}`,
        solution: `function pipelineCycles(instructions, stages, stalls) {
  if (instructions <= 0 || stages <= 0) {
    return { pipelined: 0, sequential: 0, speedup: 0 };
  }
  const sequential = instructions * stages;
  const pipelined = stages + (instructions - 1) + stalls;
  const speedup = Math.round((sequential / pipelined) * 100) / 100;
  return { pipelined, sequential, speedup };
}`,
        testCases: [
          {
            input: [100, 5, 0],
            expected: { pipelined: 104, sequential: 500, speedup: 4.81 },
            label: 'Near the theoretical 5x for a 5-stage pipeline',
          },
          {
            input: [1, 5, 0],
            expected: { pipelined: 5, sequential: 5, speedup: 1 },
            label: 'One instruction gains nothing',
          },
          {
            input: [100, 5, 50],
            expected: { pipelined: 154, sequential: 500, speedup: 3.25 },
            label: 'Stalls erode the benefit substantially',
          },
          { input: [0, 5, 0], expected: { pipelined: 0, sequential: 0, speedup: 0 }, label: 'No work' },
        ],
        hints: [
          'The first instruction pays the full pipeline depth to fill it.',
          'After that, one instruction completes per cycle.',
          'Compare tests 1 and 3 — stalls are why real IPC falls short of the ideal.',
        ],
      },
      {
        id: 'ca-pipeline-ex2',
        title: 'Simulate a Two-Bit Branch Predictor',
        description: 'Implement the saturating counter. predictBranches(outcomes, initialState) processes actual branch outcomes (true = taken) starting from a 2-bit state (0 strongly not taken, 1 weakly not taken, 2 weakly taken, 3 strongly taken). Predict taken when the state is 2 or 3. After each branch, move the state one step toward the actual outcome, clamped to 0..3. Return { predictions, mispredictions } — the predicted booleans in order and how many were wrong.',
        type: 'coding',
        starterCode: `function predictBranches(outcomes, initialState) {
  // predict taken when state >= 2; then saturate toward the real outcome
}`,
        solution: `function predictBranches(outcomes, initialState) {
  let state = initialState;
  const predictions = [];
  let mispredictions = 0;

  for (const taken of outcomes) {
    const predicted = state >= 2;
    predictions.push(predicted);
    if (predicted !== taken) mispredictions++;
    state = taken ? Math.min(3, state + 1) : Math.max(0, state - 1);
  }
  return { predictions, mispredictions };
}`,
        testCases: [
          {
            input: [[true, true, true, true], 3],
            expected: { predictions: [true, true, true, true], mispredictions: 0 },
            label: 'A consistently taken loop branch',
          },
          {
            input: [[true, true, false, true], 3],
            expected: { predictions: [true, true, true, true], mispredictions: 1 },
            label: 'A single loop exit does not flip the prediction',
          },
          {
            input: [[false, false, false], 3],
            expected: { predictions: [true, true, false], mispredictions: 2 },
            label: 'Two consecutive misses are needed to change its mind',
          },
          { input: [[], 3], expected: { predictions: [], mispredictions: 0 }, label: 'No branches' },
        ],
        hints: [
          'Predict from the state BEFORE updating it.',
          'Saturating means clamping at 0 and 3 rather than wrapping.',
          'Test 2 is the whole point of two bits rather than one.',
        ],
      },
    ],
    quiz: [
      {
        question: 'What does pipelining actually improve?',
        options: [
          'The latency of each individual instruction',
          'Throughput — instructions complete far more often, while each one still passes through every stage',
          'Cache hit rate',
          'Memory bandwidth',
        ],
        correct: 1,
        explanation: 'An instruction still traverses all five stages, so its own latency is unchanged or slightly worse. Overlapping many instructions means one completes almost every cycle. Deeper pipelines push this further by shortening each stage, which allows a higher clock.',
      },
      {
        question: 'Why can the same loop run several times faster over sorted data than shuffled data?',
        options: [
          'Sorted data compresses better in cache',
          'A conditional over sorted values branches the same way for long runs, so the branch predictor is almost always right — over shuffled data it mispredicts constantly and each miss flushes the pipeline',
          'Sorting removes duplicate work',
          'The compiler vectorises sorted data only',
        ],
        correct: 1,
        explanation: 'This is a well-known and genuinely surprising result. The instructions and data volume are identical; only predictability changes. Each mispredict costs roughly the pipeline depth, so on unpredictable data those penalties dominate the loop.',
      },
      {
        type: 'fill_blank',
        question: '[BLANK] routes an ALU result straight to the next instruction instead of waiting for the register write, removing most data-hazard stalls. [BLANK]-order execution runs later independent instructions while an earlier one waits, then retires results in program order.',
        blanks: ['Forwarding', 'Out-of'],
        explanation: 'Forwarding (bypassing) handles most dependencies with no bubble, though a load immediately followed by a use still stalls because the data only exists after the memory stage. Out-of-order execution hides much of a cache miss while preserving the illusion of sequential execution.',
      },
      {
        question: 'What is the connection between speculative execution and Spectre?',
        options: [
          'Spectre disables speculation',
          'Speculatively executed work is discarded architecturally but still leaves traces in the cache, and timing those traces can leak data across security boundaries',
          'Spectre is a branch predictor design',
          'They are unrelated',
        ],
        correct: 1,
        explanation: 'The CPU discards the results of mispredicted work, but the cache state it touched persists. Measuring access times afterwards reveals which addresses were touched, leaking information the program was never permitted to read. Mitigations constrain speculation and cost measurable performance.',
      },
    ],
  },

  // ── 3. ISA ─────────────────────────────────────────────────────────────────
  {
    id: 'ca-isa',
    title: 'Instruction Set Architectures — RISC, CISC & ARM vs x86',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'An instruction set is the contract between hardware and software: the vocabulary a processor understands and the promise it makes to every compiler. It is the most consequential and least changeable decision in computer architecture, and the RISC/CISC argument has quietly been settled in an unexpected way.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'What an ISA specifies, and the two philosophies',
        content: `AN ISA DEFINES
  • the instructions and what each does
  • the registers: how many, how wide, what they are for
  • addressing modes — how an operand's location is expressed
  • the memory model, including ordering guarantees between cores
  • how interrupts, exceptions, and privilege levels behave
  • the binary ENCODING of every instruction

  Everything above it — assemblers, compilers, operating systems —
  targets this contract. Change it and nothing runs, which is why ISAs
  outlive the hardware by decades.

── CISC (x86) ──────────────────────────────────────────────────
  Complex Instruction Set. Many instructions, some doing a great deal.
    Variable length: 1 to 15 bytes
    Memory operands allowed directly in arithmetic
      add [rbx+rcx*4], 5     ; load, add, and store in one instruction
    Hundreds of instructions accumulated over forty years
  + dense code, so better instruction-cache utilisation
  + a single instruction can replace several
  - decoding variable-length instructions is genuinely hard, and that
    decoder costs area and power

── RISC (ARM, RISC-V, MIPS) ────────────────────────────────────
  Reduced Instruction Set. Few, simple, uniform instructions.
    Fixed length: usually 4 bytes — trivial to decode and to fetch
                  several at once
    LOAD/STORE architecture: only load and store touch memory;
                  arithmetic works purely on registers
      ldr r1, [r2]
      add r1, r1, #5
      str r1, [r2]
    More registers (typically 32) so fewer values spill to memory
  + simple decode, easier to pipeline deeply and to make superscalar
  + far better performance per watt, which is why phones are ARM
  - more instructions for the same work, so slightly larger code

⚠ THE ARGUMENT IS EFFECTIVELY OVER, AND BOTH WON. Modern x86 chips
  decode their CISC instructions into internal RISC-like MICRO-OPS and
  execute those out of order. So x86 keeps decades of binary
  compatibility while running a RISC engine underneath. The visible
  ISA and the actual execution model are now different things.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'x86 vs ARM in practice, and RISC-V',
        content: `WHERE EACH SITS TODAY
  x86-64 (Intel, AMD)   desktops, laptops, most servers. Enormous
                        existing software base; that compatibility is
                        the moat.
  ARM (ARM Holdings licences the design)
                        essentially all phones and tablets, Apple
                        silicon, and a fast-growing share of servers
                        (AWS Graviton). Licensable, so many vendors
                        build custom chips.
  RISC-V                an OPEN, royalty-free ISA. Anyone may implement
                        or extend it without a licence fee, which is
                        why it is spreading rapidly in embedded and
                        research, and increasingly beyond.

WHY ARM WON MOBILE, AND IS TAKING SERVERS
  Performance per watt. Simple fixed-length decoding costs less power
  than x86's variable-length decoder, and in a phone battery life is
  the product. In a datacentre, power is the operating cost — so the
  same advantage shows up on the electricity bill at scale.

WHAT THIS MEANS PRACTICALLY
  • BINARIES ARE NOT PORTABLE ACROSS ISAs. An x86 executable does not
    run on ARM. Recompile, or use emulation (Rosetta 2, QEMU) which
    translates at a real performance cost.
  • Docker images are architecture-specific. Running "docker build" on an Apple
    Silicon Mac produces an arm64 image that will not run on an x86
    server unless you build multi-arch.
  • Byte order and alignment rules can differ, which matters when
    binary data crosses machines.
  • Memory models differ: x86 is relatively strongly ordered, ARM is
    weaker. Concurrent code that happens to work on x86 can genuinely
    fail on ARM because reordering that x86 forbids is permitted there.
    This is a real and unpleasant class of portability bug.

ENDIANNESS AND WIDTH are also ISA-level decisions — 64-bit means
  64-bit registers and a vastly larger address space, not simply
  "twice as fast".`,
      },
      {
        type: 'warning',
        title: 'Concurrent code that works on x86 can fail on ARM',
        content: 'x86 has a comparatively strong memory model that forbids many reorderings; ARM permits them. Lock-free code that appeared correct for years on Intel can break on Apple Silicon or Graviton, because the hardware is now allowed to reorder operations the programmer implicitly assumed were ordered. Use proper atomics with explicit ordering rather than relying on what one processor happens to do.',
      },
      {
        type: 'tip',
        title: 'Build multi-arch container images',
        content: 'A Docker image built on an Apple Silicon laptop is arm64 and will not start on an x86_64 server — usually discovered at deploy time. `docker buildx build --platform linux/amd64,linux/arm64` produces a manifest covering both, and it is worth setting up once rather than debugging an exec format error under pressure.',
      },
      {
        type: 'keypoints',
        items: [
          'An ISA is the hardware/software contract: instructions, registers, addressing, memory model, and encoding.',
          'CISC has variable-length instructions and memory operands; RISC is fixed-length load/store with more registers.',
          'Modern x86 decodes to RISC-like micro-ops internally, so both philosophies effectively won.',
          'ARM leads on performance per watt, which is why it dominates mobile and is growing in servers.',
          'RISC-V is open and royalty-free, which is driving rapid adoption in embedded and research.',
          'Binaries are not portable across ISAs; container images are architecture-specific.',
          'ARM has a weaker memory model than x86, so lock-free code can break when ported.',
        ],
      },
    ],
    exercises: [
      {
        id: 'ca-isa-ex1',
        title: 'Classify Instructions by Architecture Style',
        description: 'Recognise the load/store discipline. classifyInstruction(instruction) takes { operation, operands } where each operand is "register", "immediate", or "memory", and returns "risc-compatible" when at most one operand is memory AND (if any operand is memory) the operation is "load" or "store"; otherwise "cisc-only". An instruction with no memory operands is always risc-compatible.',
        type: 'coding',
        starterCode: `function classifyInstruction(instruction) {
  // RISC: only load/store touch memory, and at most one memory operand
}`,
        solution: `function classifyInstruction(instruction) {
  const memoryCount = instruction.operands.filter(o => o === 'memory').length;
  if (memoryCount === 0) return 'risc-compatible';
  if (memoryCount > 1) return 'cisc-only';
  return instruction.operation === 'load' || instruction.operation === 'store'
    ? 'risc-compatible'
    : 'cisc-only';
}`,
        testCases: [
          {
            input: [{ operation: 'add', operands: ['register', 'register', 'register'] }],
            expected: 'risc-compatible',
            label: 'Pure register arithmetic',
          },
          {
            input: [{ operation: 'add', operands: ['memory', 'immediate'] }],
            expected: 'cisc-only',
            label: 'Arithmetic directly on memory is a CISC feature',
          },
          {
            input: [{ operation: 'load', operands: ['register', 'memory'] }],
            expected: 'risc-compatible',
            label: 'Load is how RISC reaches memory',
          },
          {
            input: [{ operation: 'move', operands: ['memory', 'memory'] }],
            expected: 'cisc-only',
            label: 'Two memory operands in one instruction',
          },
        ],
        hints: [
          'Count the memory operands first.',
          'Only load and store may touch memory in a load/store architecture.',
          'This restriction is what makes RISC pipelines simpler.',
        ],
      },
      {
        id: 'ca-isa-ex2',
        title: 'Check Container Image Compatibility',
        description: 'Catch the arm64-on-x86 deploy failure. canRun(image, host) takes { architecture, variants } (variants may be undefined) and a host architecture string, returning "runs natively" when the image architecture matches the host or variants includes it; "needs emulation" when the host is "amd64" and the image is "arm64", or vice versa; otherwise "incompatible".',
        type: 'coding',
        starterCode: `function canRun(image, host) {
  // exact match or multi-arch manifest -> native
  // amd64 <-> arm64 -> emulation; anything else -> incompatible
}`,
        solution: `function canRun(image, host) {
  const variants = image.variants ?? [];
  if (image.architecture === host || variants.includes(host)) return 'runs natively';

  const emulatable =
    (host === 'amd64' && image.architecture === 'arm64') ||
    (host === 'arm64' && image.architecture === 'amd64');
  return emulatable ? 'needs emulation' : 'incompatible';
}`,
        testCases: [
          {
            input: [{ architecture: 'amd64' }, 'amd64'],
            expected: 'runs natively',
            label: 'Matching architecture',
          },
          {
            input: [{ architecture: 'arm64' }, 'amd64'],
            expected: 'needs emulation',
            label: 'Built on an Apple Silicon Mac, deployed to an x86 server',
          },
          {
            input: [{ architecture: 'arm64', variants: ['amd64', 'arm64'] }, 'amd64'],
            expected: 'runs natively',
            label: 'A multi-arch manifest covers both',
          },
          {
            input: [{ architecture: 'riscv64' }, 'amd64'],
            expected: 'incompatible',
            label: 'No emulation path assumed',
          },
        ],
        hints: [
          'A multi-arch manifest lists every architecture it supports.',
          'Emulation works between amd64 and arm64 but costs real performance.',
          'This is the exec format error people hit at deploy time.',
        ],
      },
    ],
    quiz: [
      {
        question: 'How did the RISC versus CISC argument actually resolve?',
        options: [
          'RISC won completely and x86 was abandoned',
          'Both won — modern x86 chips decode CISC instructions into RISC-like micro-ops internally, keeping binary compatibility while executing a RISC engine underneath',
          'CISC won because of code density',
          'It remains unresolved',
        ],
        correct: 1,
        explanation: 'x86 preserved decades of software compatibility at the ISA level while adopting RISC principles internally. The visible instruction set and the actual execution model are now separate things, which is why the debate as originally framed no longer applies.',
      },
      {
        question: 'Why does ARM dominate mobile devices?',
        options: [
          'ARM chips have higher clock speeds',
          'Performance per watt — simple fixed-length decoding costs less power than x86\'s variable-length decoder, and in a battery-powered device that is the product',
          'ARM is cheaper to manufacture',
          'x86 cannot run mobile operating systems',
        ],
        correct: 1,
        explanation: 'Energy efficiency is the binding constraint in a phone, and the same advantage now matters in datacentres where power is the operating cost. That is why ARM is expanding into servers through designs like AWS Graviton and Apple silicon.',
      },
      {
        type: 'fill_blank',
        question: 'RISC uses a [BLANK]/store architecture, meaning arithmetic operates only on registers and just two instruction types touch memory. [BLANK]-V is an open, royalty-free ISA that anyone may implement or extend.',
        blanks: ['load', 'RISC'],
        explanation: 'Restricting memory access to two instruction types keeps every other instruction uniform in length and timing, which is what makes deep pipelining and superscalar execution tractable. RISC-V removes licensing as a barrier entirely, which is driving adoption in embedded systems and research.',
      },
      {
        question: 'Lock-free code has worked correctly on Intel for years, then fails on Apple Silicon. Why?',
        options: [
          'Apple Silicon is faster so races appear more often',
          'ARM has a weaker memory model — it permits reorderings x86 forbids, so code that implicitly relied on x86 ordering is now genuinely incorrect',
          'The compiler is different',
          'ARM does not support atomics',
        ],
        correct: 1,
        explanation: 'x86 provides relatively strong ordering guarantees, so code missing proper synchronisation can appear correct indefinitely. ARM allows the hardware to reorder more aggressively, exposing the latent bug. The fix is explicit atomics with the ordering you actually require, not relying on one processor\'s behaviour.',
      },
    ],
  },

  // ── 4. PARALLEL HARDWARE ───────────────────────────────────────────────────
  {
    id: 'ca-parallel-hardware',
    title: 'Multicore, Cache Coherence & GPUs',
    duration: '50 min',
    sections: [
      {
        type: 'text',
        content: 'Clock speeds stopped rising around 2005, so processors got wider instead of faster. Everything about modern hardware — multiple cores, hyperthreading, GPUs — follows from that one constraint, and so does the fact that using it well is now the programmer\'s problem rather than the chip designer\'s.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'Cores, threads, and keeping caches honest',
        content: `MULTICORE: several complete processors on one die, each with its own
L1 and usually L2 cache, typically sharing L3 and the memory
controller.

SIMULTANEOUS MULTITHREADING (Intel calls it Hyper-Threading): one
physical core presents as two logical cores, sharing the execution
units. When one thread stalls on memory, the other uses the idle
units.
  ⚠ Two logical cores are NOT two cores. Typical gain is 20-30%, not
    100%, and for a workload that already saturates the execution units
    it can be slightly negative. Benchmark rather than assuming.

── THE COHERENCE PROBLEM ───────────────────────────────────────
Each core caches memory independently. Core 0 has x = 5 in its L1;
core 1 writes x = 6. Core 0 must not keep returning 5.

MESI is the classic protocol. Every cache line is in one state:
  MODIFIED   this cache has the only copy and it is dirty
  EXCLUSIVE  only copy, clean and matching memory
  SHARED     several caches hold identical clean copies
  INVALID    stale; must be re-fetched

  Writing to a SHARED line requires invalidating every other copy
  first, which is a message to every other core. Coherence is
  maintained in hardware and you never see it — but you pay for it.

⚠ THIS IS WHY FALSE SHARING HURTS. Two cores updating two DIFFERENT
  variables that happen to sit on the SAME 64-byte cache line
  invalidate each other constantly. The data is unrelated; the cache
  line is not. Padding each to its own line can be a several-fold
  improvement for a one-line change.

NUMA (Non-Uniform Memory Access): on large multi-socket servers, each
  CPU has memory attached directly to it. Reaching another socket's
  memory is meaningfully slower. Pinning a thread near the memory it
  uses matters, and the numactl tool exists precisely for this.

AMDAHL'S LAW bounds what parallelism can achieve:
    speedup = 1 / ((1 - p) + p/n)
  With p = 0.95 parallel and infinite cores, the ceiling is 20x. The
  5% serial portion dominates. This is why "just add cores" stops
  helping, and why reducing the serial fraction beats adding hardware.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'GPUs, SIMD, and choosing the right hardware',
        content: `CPU vs GPU — a genuine difference in philosophy
  CPU   a few powerful cores, large caches, sophisticated branch
        prediction and out-of-order execution. Optimised for LATENCY:
        finish one complex task quickly.
  GPU   thousands of simple cores in lockstep groups, small caches,
        enormous memory bandwidth. Optimised for THROUGHPUT: do the
        same simple operation to a great deal of data at once.

  A GPU runs threads in groups (a warp or wavefront, typically 32) that
  execute the SAME instruction together.
  ⚠ DIVERGENCE IS THE KEY LIMITATION. If threads in a group take
    different branches, the hardware executes BOTH paths with the
    inapplicable threads masked off. A branch splitting a warp can
    halve throughput, so data-dependent branching is expensive in a way
    it is not on a CPU.

WHAT SUITS A GPU
  ✓ the same operation over a large array, with little branching, and
    predictable memory access — graphics, matrix multiplication, neural
    networks, simulation
  ✗ branchy logic, pointer chasing, small datasets, anything needing
    low latency on a single item
  ⚠ Transferring data across PCIe costs real time. For a small job the
    transfer dominates and the GPU is slower overall.

SIMD ON THE CPU: one instruction operating on several values at once.
  SSE (128-bit), AVX2 (256-bit), AVX-512, ARM NEON.
  A 256-bit register holds eight 32-bit floats, so one add does eight
  additions.
  ⚠ Prefer AUTO-VECTORISATION: compile with -O3 -march=native and write
    simple, contiguous, branch-free loops the compiler can prove are
    safe. Hand-written intrinsics are a last resort — they are
    unreadable and tie you to one instruction set.

SPECIALISED HARDWARE is where the industry has gone as general
  speed-ups ran out: TPUs and NPUs for matrix operations, video
  encoders, cryptographic accelerators. Doing one thing extremely
  efficiently now beats doing everything moderately well.`,
      },
      {
        type: 'warning',
        title: 'Amdahl\'s Law caps parallel speedup harder than people expect',
        content: 'A workload that is 95% parallelisable cannot exceed a 20x speedup no matter how many cores you add — the remaining 5% dominates. Before buying more hardware, measure the serial fraction. Reducing it is usually the higher-leverage change, and sometimes the only one that helps at all.',
      },
      {
        type: 'tip',
        title: 'Pad shared counters to a cache line',
        content: 'Two threads incrementing adjacent counters can run dramatically slower than two threads incrementing counters 64 bytes apart, purely because of coherence traffic on a shared cache line. If a multithreaded benchmark scales badly for no visible reason, check the layout of anything the threads write to.',
      },
      {
        type: 'keypoints',
        items: [
          'Clock speeds plateaued, so processors went wide — using cores well is now a software problem.',
          'SMT shares execution units and typically gains 20-30%, not 100%.',
          'MESI keeps caches coherent in hardware; writing to a shared line invalidates every other copy.',
          'False sharing makes unrelated variables on one cache line contend — pad them apart.',
          'Amdahl\'s Law: a 5% serial fraction caps speedup at 20x regardless of core count.',
          'GPUs optimise throughput with lockstep thread groups; branch divergence executes both paths.',
          'Prefer auto-vectorisation with simple contiguous loops over hand-written SIMD intrinsics.',
        ],
      },
    ],
    exercises: [
      {
        id: 'ca-parallel-ex1',
        title: 'Apply Amdahl\'s Law',
        description: 'Compute the parallel ceiling. amdahlSpeedup(parallelFraction, cores) returns the speedup 1 / ((1 - p) + p/cores), rounded to 2 decimals. Return 0 if parallelFraction is outside 0 to 1 inclusive, or cores is less than 1. A cores value of Infinity should give the theoretical maximum.',
        type: 'coding',
        starterCode: `function amdahlSpeedup(parallelFraction, cores) {
  // 1 / ((1 - p) + p/cores)
}`,
        solution: `function amdahlSpeedup(parallelFraction, cores) {
  if (parallelFraction < 0 || parallelFraction > 1 || cores < 1) return 0;

  const serial = 1 - parallelFraction;
  const denominator = serial + parallelFraction / cores;
  if (denominator === 0) return 0;
  return Math.round((1 / denominator) * 100) / 100;
}`,
        testCases: [
          { input: [0.95, 8], expected: 5.93, label: '95% parallel on 8 cores' },
          {
            input: [0.95, Infinity],
            expected: 20,
            label: 'Infinite cores still caps at 20x — the serial 5% dominates',
          },
          { input: [0.5, 8], expected: 1.78, label: 'Half serial gains very little' },
          { input: [1, 8], expected: 8, label: 'Perfectly parallel scales linearly' },
          { input: [1.5, 8], expected: 0, label: 'Invalid fraction' },
        ],
        hints: [
          'The serial portion is 1 minus the parallel fraction.',
          'With infinite cores the parallel term goes to zero, leaving 1/serial.',
          'Compare tests 1 and 2 — eight cores already gets most of what is achievable.',
        ],
      },
      {
        id: 'ca-parallel-ex2',
        title: 'Detect False Sharing',
        description: 'Find variables that will contend. falseSharingRisk(variables, lineSize) takes { name, offset, size, writtenByThread } and returns the names of variables that share a cache line with a variable written by a DIFFERENT thread, in input order. A variable occupies the line at Math.floor(offset / lineSize). Only variables with a writtenByThread value participate.',
        type: 'coding',
        starterCode: `function falseSharingRisk(variables, lineSize) {
  // group by cache line; flag any line written by more than one thread
}`,
        solution: `function falseSharingRisk(variables, lineSize) {
  const lineThreads = new Map();

  for (const v of variables) {
    if (v.writtenByThread === undefined || v.writtenByThread === null) continue;
    const line = Math.floor(v.offset / lineSize);
    if (!lineThreads.has(line)) lineThreads.set(line, new Set());
    lineThreads.get(line).add(v.writtenByThread);
  }

  return variables
    .filter(v => {
      if (v.writtenByThread === undefined || v.writtenByThread === null) return false;
      const line = Math.floor(v.offset / lineSize);
      return (lineThreads.get(line)?.size ?? 0) > 1;
    })
    .map(v => v.name);
}`,
        testCases: [
          {
            input: [[
              { name: 'counterA', offset: 0, size: 4, writtenByThread: 0 },
              { name: 'counterB', offset: 4, size: 4, writtenByThread: 1 },
            ], 64],
            expected: ['counterA', 'counterB'],
            label: 'Adjacent counters on one line — classic false sharing',
          },
          {
            input: [[
              { name: 'counterA', offset: 0, size: 4, writtenByThread: 0 },
              { name: 'counterB', offset: 64, size: 4, writtenByThread: 1 },
            ], 64],
            expected: [],
            label: 'Padded to separate lines — no contention',
          },
          {
            input: [[
              { name: 'a', offset: 0, size: 4, writtenByThread: 0 },
              { name: 'b', offset: 8, size: 4, writtenByThread: 0 },
            ], 64],
            expected: [],
            label: 'Same thread writes both — not false sharing',
          },
          {
            input: [[
              { name: 'readOnly', offset: 0, size: 4 },
              { name: 'w', offset: 4, size: 4, writtenByThread: 1 },
            ], 64],
            expected: [],
            label: 'Read-only data does not cause invalidation',
          },
        ],
        hints: [
          'floor(offset / lineSize) identifies the cache line.',
          'Contention requires two DIFFERENT threads writing the same line.',
          'Test 2 is the fix: pad each counter to its own line.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Why did processors stop getting faster and start getting more cores?',
        options: [
          'Multicore is simpler to design',
          'Clock speed increases hit power and heat limits around 2005, so adding cores became the way to add capability — which pushed the problem of using it onto software',
          'Software demanded parallelism first',
          'Memory could not keep up with faster clocks',
        ],
        correct: 1,
        explanation: 'Power consumption rises sharply with frequency and the heat became impractical to remove. Widening the chip sidesteps that, but a single-threaded program gains nothing from extra cores — which is why concurrency moved from a specialist concern to a mainstream one.',
      },
      {
        question: 'Two threads increment separate counters and the program scales badly. What is the likely cause?',
        options: [
          'A missing lock',
          'False sharing — the counters occupy the same 64-byte cache line, so each write invalidates the other core\'s copy despite the variables being unrelated',
          'Insufficient memory bandwidth',
          'Hyper-threading is disabled',
        ],
        correct: 1,
        explanation: 'Coherence operates on whole cache lines, not variables. Two independent counters within 64 bytes cause constant invalidation traffic between cores. Padding each to its own line is a one-line change that can yield a several-fold improvement.',
      },
      {
        type: 'fill_blank',
        question: '[BLANK]\'s Law shows that a 5% serial fraction limits speedup to 20x no matter how many cores you add. On a GPU, threads in a group taking different branches cause [BLANK], which forces the hardware to execute both paths.',
        blanks: ['Amdahl', 'divergence'],
        explanation: 'The serial portion becomes the bottleneck as cores increase, so reducing it beats adding hardware. GPU threads execute in lockstep groups, so a data-dependent branch runs both sides with the inapplicable threads masked — which is why branchy logic suits a CPU far better.',
      },
      {
        question: 'When is a GPU the wrong choice?',
        options: [
          'For matrix multiplication',
          'For branchy logic on a small dataset with low-latency requirements — the PCIe transfer alone can exceed the computation, and divergence destroys throughput',
          'For neural network training',
          'For image processing',
        ],
        correct: 1,
        explanation: 'GPUs win on throughput for large, uniform, branch-light workloads. For a small job the data transfer dominates, and unpredictable branching forces both paths to execute. Latency-sensitive work on a single item belongs on a CPU.',
      },
    ],
  },

  // ── 5. LIMITS ──────────────────────────────────────────────────────────────
  {
    id: 'ca-performance-limits',
    title: 'Performance, Power & the Limits of Moore\'s Law',
    duration: '45 min',
    sections: [
      {
        type: 'text',
        content: 'For decades hardware simply got faster and slow software became fast by waiting. That stopped. Understanding which trends ended, which continue, and why the industry turned to specialised hardware explains the shape of everything being built now.',
      },
      {
        type: 'code',
        language: 'text',
        title: 'What ended, and what did not',
        content: `MOORE'S LAW (1965): transistor COUNT per chip roughly doubles every
  two years. Note it says nothing about speed — a persistent
  misquotation. Transistor counts have continued to rise, though more
  slowly and at rapidly increasing cost per node.

DENNARD SCALING is what actually ended, around 2005-2007, and it is
  the change that mattered. It held that as transistors shrank, power
  density stayed constant — so you could raise the clock for free.
  Below roughly 65nm, leakage current stopped cooperating. Shrinking no
  longer reduced power proportionally.

  THE CONSEQUENCE: clock speeds plateaued at around 3-5 GHz and have
  stayed there for close to two decades. A 2005 chip ran at 3 GHz and
  so does a 2026 one. Everything since has come from doing more per
  cycle and from parallelism, not from faster cycles.

THE THREE WALLS
  POWER WALL      you cannot dissipate the heat. Power scales roughly
                  with frequency times voltage squared, so a modest
                  clock increase costs disproportionate power.
  MEMORY WALL     CPU speed outpaced memory speed for decades, so a
                  main memory access now costs hundreds of cycles.
                  This is why caches occupy most of a modern die.
  ILP WALL        there is only so much instruction-level parallelism
                  to extract from sequential code. Wider superscalar
                  designs hit diminishing returns.

DARK SILICON: you can now fit more transistors on a die than you can
  power simultaneously within the thermal budget. Parts of the chip
  must stay off. This directly motivates specialised accelerators — if
  you cannot run everything at once, make each region extremely
  efficient at one job and power only what you need.

⚠ THE PRACTICAL POINT FOR A PROGRAMMER: hardware will not rescue slow
  code any more. Between roughly 1990 and 2005 an inefficient program
  became acceptable by waiting eighteen months. That has not been true
  for twenty years, which is why algorithmic complexity and memory
  layout matter more now than they did to the previous generation.`,
      },
      {
        type: 'code',
        language: 'text',
        title: 'Measuring honestly, and where the industry went',
        content: `HOW TO COMPARE PROCESSORS — clock speed alone tells you very little
  A 3 GHz chip can be slower than a 2.5 GHz one with better IPC,
  larger caches, or more cores. The equation that matters:

    time = instructions x cycles-per-instruction x clock-period

  Improve any factor: fewer instructions (better algorithm or
  compiler), lower CPI (better architecture, fewer stalls and misses),
  or shorter period (higher clock — the one that stopped improving).

⚠ BENCHMARK PITFALLS
  • SPEC and similar suites measure specific workloads, not "speed"
  • marketing numbers use ideal conditions and short bursts
  • THERMAL THROTTLING means sustained performance is often well below
    peak, and a laptop may hold peak clocks for only seconds
  • single-core and multi-core results answer different questions
  • the only honest benchmark is YOUR workload on the candidate machine

WHERE THE INDUSTRY WENT INSTEAD
  SPECIALISATION   GPUs, TPUs and NPUs, video codecs, crypto engines.
                   Doing one thing at very high efficiency now beats
                   general-purpose improvement.
  HETEROGENEOUS CORES  performance cores plus efficiency cores on one
                   die (ARM big.LITTLE, Apple silicon, Intel P/E
                   cores). The scheduler places work by need.
  CHIPLETS         several smaller dies packaged together rather than
                   one large one, which improves manufacturing yield
                   and allows mixing process nodes.
  3D STACKING and HBM  put memory physically closer to the compute to
                   attack the memory wall directly.
  NEAR-MEMORY COMPUTE  move the computation to the data rather than
                   moving data to the processor.

⚠ WHAT THIS MEANS FOR YOU
  Efficiency is now a first-class engineering concern rather than an
  optional polish step. Algorithmic complexity, cache-friendly data
  layout, and using parallelism deliberately are the levers that remain
  — and unlike waiting for faster hardware, they are entirely within
  your control.`,
      },
      {
        type: 'warning',
        title: 'Clock speed is a poor comparison between different designs',
        content: 'Time equals instruction count times cycles-per-instruction times clock period, and only the last is frequency. A lower-clocked processor with better IPC, larger caches, or more cores routinely outperforms a higher-clocked one. Comparing GHz across architectures — particularly ARM against x86 — is close to meaningless.',
      },
      {
        type: 'tip',
        title: 'Benchmark your own workload',
        content: 'Published benchmarks measure someone else\'s program. If a purchase or an instance-type decision matters, run your actual workload on both candidates for long enough to pass any thermal boost window. The result frequently contradicts the marketing comparison, and it is the only number that applies to you.',
      },
      {
        type: 'keypoints',
        items: [
          'Moore\'s Law concerns transistor count, not speed — the misquotation is extremely common.',
          'Dennard scaling ended around 2005, which is why clock speeds have been flat for two decades.',
          'The power, memory, and ILP walls each independently limit single-thread improvement.',
          'Dark silicon means you cannot power every transistor at once, motivating specialised accelerators.',
          'Time = instructions x CPI x clock period; frequency is only one of three factors.',
          'Thermal throttling makes sustained performance well below advertised peak.',
          'Hardware no longer rescues slow code, so algorithms and memory layout matter more than before.',
        ],
      },
    ],
    exercises: [
      {
        id: 'ca-limits-ex1',
        title: 'Compare Processors Properly',
        description: 'Use the real performance equation. executionTime(instructions, cpi, clockGhz) returns the execution time in milliseconds, rounded to 3 decimals: time = instructions × cpi × (1 / (clockGhz × 1e9)), converted to milliseconds. Return 0 if clockGhz is 0 or less, or instructions is negative.',
        type: 'coding',
        starterCode: `function executionTime(instructions, cpi, clockGhz) {
  // seconds = instructions * cpi / (clockGhz * 1e9); return milliseconds
}`,
        solution: `function executionTime(instructions, cpi, clockGhz) {
  if (clockGhz <= 0 || instructions < 0) return 0;
  const seconds = (instructions * cpi) / (clockGhz * 1e9);
  return Math.round(seconds * 1000 * 1000) / 1000;
}`,
        testCases: [
          {
            input: [1e9, 1, 3],
            expected: 333.333,
            label: 'A billion instructions at CPI 1 on 3 GHz',
          },
          {
            input: [1e9, 1, 2.5],
            expected: 400,
            label: 'Lower clock, same CPI — slower',
          },
          {
            input: [1e9, 0.5, 2.5],
            expected: 200,
            label: 'Better IPC beats the higher clock in test 1',
          },
          { input: [1e9, 1, 0], expected: 0, label: 'Invalid clock' },
        ],
        hints: [
          'CPI below 1 means a superscalar processor completing several instructions per cycle.',
          'Convert seconds to milliseconds before rounding.',
          'Compare tests 1 and 3 — the slower-clocked chip wins on IPC.',
        ],
      },
      {
        id: 'ca-limits-ex2',
        title: 'Model Thermal Throttling',
        description: 'Sustained performance differs from peak. sustainedClock(boostGhz, baseGhz, boostSeconds, totalSeconds) returns the average effective clock over totalSeconds, rounded to 2 decimals: the chip runs at boostGhz for boostSeconds then drops to baseGhz for the remainder. If totalSeconds is at most boostSeconds the average is boostGhz. Return 0 if totalSeconds is 0 or less.',
        type: 'coding',
        starterCode: `function sustainedClock(boostGhz, baseGhz, boostSeconds, totalSeconds) {
  // weighted average of the boost window and the throttled remainder
}`,
        solution: `function sustainedClock(boostGhz, baseGhz, boostSeconds, totalSeconds) {
  if (totalSeconds <= 0) return 0;
  if (totalSeconds <= boostSeconds) return Math.round(boostGhz * 100) / 100;

  const boosted = boostSeconds * boostGhz;
  const throttled = (totalSeconds - boostSeconds) * baseGhz;
  return Math.round(((boosted + throttled) / totalSeconds) * 100) / 100;
}`,
        testCases: [
          {
            input: [5, 3, 10, 10],
            expected: 5,
            label: 'A short benchmark never leaves the boost window',
          },
          {
            input: [5, 3, 10, 60],
            expected: 3.33,
            label: 'A sustained run sits near the base clock',
          },
          {
            input: [5, 3, 10, 20],
            expected: 4,
            label: 'Half boosted, half throttled',
          },
          { input: [5, 3, 10, 0], expected: 0, label: 'No duration' },
        ],
        hints: [
          'A benchmark shorter than the boost window reports the peak clock.',
          'Weight each period by its duration.',
          'Test 2 is why short benchmarks flatter laptops so badly.',
        ],
      },
    ],
    quiz: [
      {
        question: 'What does Moore\'s Law actually state?',
        options: [
          'Processor speed doubles every two years',
          'The number of transistors on a chip roughly doubles every two years — it says nothing about speed, which is the most common misquotation',
          'Memory capacity doubles every 18 months',
          'Cost per chip halves every two years',
        ],
        correct: 1,
        explanation: 'Transistor counts have continued rising, if more slowly and more expensively. What ended was Dennard scaling, which meant shrinking transistors also reduced power density — and that is why performance stopped tracking transistor count around 2005.',
      },
      {
        question: 'Why have clock speeds been essentially flat since about 2005?',
        options: [
          'Manufacturers agreed to stop competing on frequency',
          'Dennard scaling ended — shrinking transistors no longer reduces power proportionally, so higher clocks produce heat that cannot be dissipated',
          'Software cannot use faster clocks',
          'Memory speed limits the clock',
        ],
        correct: 1,
        explanation: 'Power scales roughly with frequency times voltage squared, and leakage stopped falling with process size. Beyond a few GHz the thermal cost becomes impractical, so gains had to come from more cores, better IPC, and specialised hardware instead.',
      },
      {
        type: 'fill_blank',
        question: 'The end of [BLANK] scaling, not Moore\'s Law, is why clock speeds plateaued. [BLANK] silicon describes having more transistors on a die than can be powered simultaneously within the thermal budget.',
        blanks: ['Dennard', 'Dark'],
        explanation: 'Dennard scaling promised constant power density as transistors shrank, which is what made free clock increases possible. Once it failed, chips could contain more transistors than they could energise at once — which is precisely the argument for specialised accelerators that are powered only when needed.',
      },
      {
        question: 'A 2.5 GHz processor outperforms a 3 GHz one on your workload. How is that possible?',
        options: [
          'The benchmark is faulty',
          'Time equals instructions times CPI times clock period — better IPC, larger caches, or more cores can more than compensate for a lower frequency',
          'The 3 GHz chip is defective',
          'Clock speed is measured differently by each vendor',
        ],
        correct: 1,
        explanation: 'Frequency is only one of three factors. A processor completing more instructions per cycle, or suffering fewer cache misses, does more work per second at a lower clock. This is why cross-architecture GHz comparisons — ARM against x86 especially — are close to meaningless.',
      },
    ],
  },
];
