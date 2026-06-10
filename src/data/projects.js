// === REAL PROJECTS FROM RESUME ===
// To add report screenshots later: drop images in public/reports/<folder>/
// then list their filenames in the `reports` array of each project.

export const projects = [
  {
    id: 1,
    tag: 'UVM · RISC-V CPU',
    accent: 'red',
    title: 'RISC-V CPU Verification',
    description: 'SystemVerilog/UVM environment for a 32-bit RISC-V CPU prototype — drivers, monitors, scoreboards, instruction stimulus, SVA checks, and coverage models with lightweight C/C++ reference checks.',
    highlights: [
      'Verified instruction execution, branch behavior, load/store, register updates, reset & CPU-memory interaction',
      'C/C++ reference checks for arithmetic, branch decisions, memory access, x0 write-protection',
      'Debugged RAW dependencies, load-use stalls, branch flushes, reset sequencing, writeback mismatches',
    ],
    metrics: {
      label1: 'Func. Coverage', value1: '84.6%',
      label2: 'SVA Checks',     value2: '22+',
      label3: 'Regression Runs',value3: '86+',
    },
    tools: ['SystemVerilog', 'UVM', 'C/C++', 'VCS', 'SVA'],
    coverageNum: 84.6,
    github: 'https://github.com/Saikumar-Thota',
    // report screenshot folder under /public/reports/
    reportFolder: 'riscv',
    reports: [], // e.g. ['coverage.png', 'waveform.png', 'sim_log.png']
  },
  {
    id: 2,
    tag: 'PROTOCOL · AXI4',
    accent: 'blue',
    title: 'AXI4 / AXI4-Lite IP Verification',
    description: 'Reusable UVM verification components for AXI4/AXI4-Lite IP — sequences, monitors, scoreboards, protocol checks, and coverage collectors across read/write, burst, and backpressure scenarios.',
    highlights: [
      'Verified read/write, address decoding, response behavior, burst transfers, backpressure & invalid access',
      '18+ SVA checks for address/control channels, response paths, protocol timing, transaction completion',
      'Debugged protocol failures via waveform traces across memory-mapped transaction ordering',
    ],
    metrics: {
      label1: 'Func. Coverage', value1: '87.3%',
      label2: 'Code Coverage',  value2: '82.5%',
      label3: 'Regression Runs',value3: '92+',
    },
    tools: ['UVM', 'AXI4', 'AXI4-Lite', 'VCS', 'SVA'],
    coverageNum: 87.3,
    github: 'https://github.com/Saikumar-Thota',
    reportFolder: 'axi4',
    reports: [],
  },
  {
    id: 3,
    tag: 'RTL + DV · CDC',
    accent: 'gold',
    title: 'Dual-Clock Async FIFO',
    description: 'Designed & verified a parameterized dual-clock FIFO — binary/Gray-code pointers, two-flop synchronizers, full/empty flag logic, async reset, and CDC-safe read/write control across independent clock ratios.',
    highlights: [
      'Designed CDC-safe RTL with Gray-code pointers, two-flop synchronizers, full/empty logic',
      'Verified data ordering, overflow/underflow protection, pointer sync, reset across clock ratios',
      '14+ SVA assertions for boundary, reset, CDC synchronization & data-integrity scenarios',
    ],
    metrics: {
      label1: 'Func. Coverage', value1: '89.4%',
      label2: 'Code Coverage',  value2: '85.8%',
      label3: 'Sim Runs',       value3: '68+',
    },
    tools: ['SystemVerilog', 'Verilog', 'CDC', 'VCS', 'GTKWave'],
    coverageNum: 89.4,
    github: 'https://github.com/Saikumar-Thota',
    reportFolder: 'fifo',
    reports: [],
  },
];

// === COVERAGE TABLE (Reports section) ===
export const coverageRows = [
  { test: 'riscv_alu_arith_ops',      type: 'Functional', target: '85%', achieved: '88%', pass: true },
  { test: 'riscv_branch_taken',       type: 'Functional', target: '85%', achieved: '86%', pass: true },
  { test: 'riscv_load_use_hazard',    type: 'Structural', target: '80%', achieved: '83%', pass: true },
  { test: 'riscv_x0_write_protect',   type: 'Functional', target: '90%', achieved: '95%', pass: true },
  { test: 'axi4_write_burst_incr',    type: 'Protocol',   target: '90%', achieved: '91%', pass: true },
  { test: 'axi4_outstanding_txns',    type: 'Protocol',   target: '90%', achieved: '87%', pass: false },
  { test: 'axi4_backpressure',        type: 'Functional', target: '85%', achieved: '88%', pass: true },
  { test: 'fifo_cdc_pointer_sync',    type: 'CDC',        target: '85%', achieved: '89%', pass: true },
  { test: 'fifo_overflow_underflow',  type: 'Functional', target: '88%', achieved: '90%', pass: true },
  { test: 'fifo_async_reset',         type: 'Functional', target: '85%', achieved: '82%', pass: false },
];

// === UVM SIMULATION LOG (Reports section) ===
export const uvmLogs = [
  { level: 'INFO', text: 'UVM_INFO @ 0ns [RNTST] Running test riscv_alu_arith_ops...' },
  { level: 'INFO', text: 'UVM_INFO @ 10ns [DRV] Reset deasserted. CPU pipeline ready.' },
  { level: 'INFO', text: 'UVM_INFO @ 25ns [SEQ] Issuing constrained-random instruction stream — 512 instrs' },
  { level: 'PASS', text: 'UVM_INFO @ 140ns [SCB] REF MATCH: ADD x5,x1,x2 -> 0x0000002A ✓' },
  { level: 'PASS', text: 'UVM_INFO @ 240ns [SCB] REF MATCH: BEQ taken, PC=0x0040 ✓' },
  { level: 'PASS', text: 'UVM_INFO @ 310ns [SCB] x0 write-protection upheld ✓' },
  { level: 'INFO', text: 'UVM_INFO @ 600ns [COV] functional_cov = 84.6%' },
  { level: 'PASS', text: 'UVM_INFO @ 601ns [COV] branch_cov = 86.0%' },
  { level: 'WARN', text: 'UVM_WARNING @ 610ns [COV] axi4_outstanding below target: 87% < 90%' },
  { level: 'INFO', text: 'UVM_INFO @ 620ns [ENV] Switching to AXI4 burst sequence...' },
  { level: 'PASS', text: 'UVM_INFO @ 890ns [MON] AXI4 WRITE BURST INCR — PASS ✓' },
  { level: 'PASS', text: 'UVM_INFO @ 950ns [SCB] FIFO CDC pointer sync verified ✓' },
  { level: 'INFO', text: 'UVM_INFO @ 1000ns [RNTST] Simulation complete.' },
  { level: 'PASS', text: '--- UVM TEST PASSED --- Errors: 0  Warnings: 1 ---' },
];
