---
sources: [summaries/visual-set-synthesizer-198b0576.md, summaries/counting-ltl-synthesis-67655544.md, summaries/koopman-bilinear-control-030ddaf9.md, summaries/linear-algebraic-hypervisor-837f8c4a.md, summaries/novel-neural-architectures-64a96e99.md, summaries/language-to-silicon-bottleneck-0401d587.md]
brief: Choosing the most effective internal representation for synthesis and optimization systems.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2246
focusopia_cluster_tags:
  - focusopia/cluster/e-graphs-2246
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/e-graphs-1621
  - focusopia/cluster/e-graphs-1949
  - focusopia/cluster/e-graphs-1980
  - focusopia/cluster/e-graphs-2219
  - focusopia/cluster/e-graphs-2246
---

# Intermediate Representation Selection

## Definition
Intermediate Representation Selection is the practice of choosing the most effective internal language or format for a system to express, transform, verify, optimize, and execute a task. In LLM-driven, synthesis-driven, and compiler-driven workflows, the IR can matter more than the model itself because it shapes what the system can reliably produce and what downstream tools can validate.

## Why it matters
In many reasoning, synthesis, and systems pipelines, the final output is not produced directly from natural language or from a single model pass. Instead, the system converts the request into an intermediate form that is easier to compile, simulate, optimize, search, repair, or rewrite. The choice of representation determines:

- how much structure the model must infer
- how easily errors can be detected
- whether the output fits the constraints of the target system
- how much repair is needed after generation
- whether hardware or search backends can exploit parallelism effectively
- whether multiple programming abstractions can be used across a single optimization stack
- whether equivalence classes can be explored exhaustively rather than linearly

This makes IR selection a core design decision, not just an implementation detail.

## Evidence from the source documents
The source document [[summaries/language-to-silicon-bottleneck-0401d587]] shows that in LLM-based hardware design, the selected hardware IR dominates end-to-end success.

Key observations from that study:

- Three frontier LLMs were tested across six IRs: Verilog, VHDL, Chisel, Bluespec, PyMTL3, and HLS C.
- The full pipeline included compilation, simulation, FPGA synthesis, and LLM-based repair.
- Simulation pass rates varied dramatically by IR, from 3% to 88%.
- Within a single IR, differences between models were relatively small.
- On the iCE40UP5K FPGA, LLM-generated designs often passed more frequently than reference solutions because they were smaller and easier to fit.

That paper frames the issue as a [[concepts/representation_bottleneck|representation bottleneck]]: the representation constrains success more strongly than model choice does.

A second source, [[summaries/linear-algebraic-hypervisor-837f8c4a]], extends the same design logic into execution infrastructure. It argues that for program synthesis, superoptimization, and array programming, the important choice is not only how to represent the problem, but also how to represent execution so that it can be parallelized efficiently.

Its main contribution is a linear-algebraic hypervisor that evaluates millions of concurrent array programs and reports speedups up to 147× relative to serial evaluation. This suggests that IR selection is not only about readability or compile-ability; it also determines whether a workload maps cleanly onto the available hardware.

A more recent source, [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0229__kernelevolve-scaling-agentic-kernel-coding-for-heterogeneous-ai-accelerators-at]], shows the same principle in production kernel generation. KernelEvolve operates across multiple programming abstractions, including Triton, CuTe DSL, and lower-level hardware-agnostic languages, to optimize kernels for heterogeneous accelerators. Its graph-based search, retrieval-augmented prompt synthesis, and multi-abstraction workflow reinforce the idea that choosing the right IR is often the difference between a brittle system and a scalable one.

The newest addition, [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0966__seer-super-optimization-explorer-for-hls-using-e-graph-rewriting-with-mlir]], extends this lesson into compiler-scale super-optimization. SEER uses e-graph rewriting with MLIR to explore many equivalent implementations of a program and search for efficient HLS code automatically. Instead of relying on a fixed pass pipeline, it treats IR rewriting itself as a search space. Reported results include up to 38× performance improvement within 1.4× area of the original program, and an Intel case study where SEER could outperform manually optimized hardware. This makes a strong case that IR selection is not only about choosing a syntax for generation, but also about choosing a representation that supports equivalence exploration, pass orchestration, and large-scale optimization.

Another source, [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0614__agon-automated-design-framework-for-customizing-processors-from-isa-documents]], extends this lesson to processor customization. AGON introduces a nano-operator function (nOP function) based intermediate representation that bridges ISA-level descriptions and hardware implementation while decoupling functionality from performance optimization. In this setting, the IR is not just a convenience layer: it is the mechanism that enables correctness guarantees, expressiveness, and PPA-aware optimization in an automated OoO processor design flow. AGON’s reported results—customized OoO processors with 2.35× average speedup over BOOM—show that a carefully chosen IR can make automated synthesis practical in a domain that is usually dominated by expert manual design.

A fourth source, [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0724__evaluating-large-language-models-for-automatic-register-transfer-logic-generatio]], shows that IR selection can also be a practical workaround for weak direct generation performance in hardware design. Instead of asking LLMs to emit Verilog RTL directly, the paper uses a two-stage pipeline: the model generates annotated C++ suitable for [[concepts/high-level-synthesis|high-level synthesis]], and the HLS tool converts that code into RTL. On VerilogEval, this approach outperforms direct Verilog generation and reaches 0.86 pass@1. The result is an especially clear example of IR selection as a performance lever: by moving to a higher-level intermediate form, the system reduces the burden on the model while improving functional correctness downstream.

A fifth source, [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0757__modular-synthesis-of-efficient-quantum-uncomputation]], shows that IR selection also matters in quantum programming. That paper introduces a modular IR for expressive quantum programs that supports uncomputation and adjoints, rather than restricting synthesis to primitive quantum circuits. The key insight is that high-level quantum languages can express recursive families of circuits and other structures that are awkward or impossible to handle directly at the circuit level. By selecting an IR that preserves those abstractions, the system can synthesize correct and efficient uncomputation for programs beyond the reach of existing methods.

## Core idea
Intermediate representations act as a filter between user intent and machine execution. A good IR should preserve enough task structure to support correctness while remaining simple enough for the model, compiler, or runtime to manipulate reliably.

In the source cases, the most user-friendly representations were not always the best for model performance or execution efficiency. This creates an [[concepts/accessibility-competence-paradox|accessibility-competence paradox]]:

- more accessible IRs may be easier for humans to understand
- but those same IRs can still be harder for current models or runtimes to use effectively

The broader lesson is that IRs are dual-purpose:

- for synthesis systems, they shape what can be generated and repaired
- for execution systems, they shape what can be batched, optimized, and accelerated

KernelEvolve adds a third dimension: for agentic optimization systems, the IR also determines how effectively search can move across abstraction levels, from high-level DSLs to lower-level forms that better match the target hardware.

SEER adds a fourth: in compiler-scale HLS optimization, the IR must support not only translation but also equivalence exploration. E-graph rewriting turns the IR into a search space, allowing the system to discover efficient implementations that a fixed compiler pass sequence might miss.

AGON adds a fifth: in hardware design, the IR can be the boundary that separates functional specification from performance tuning, allowing a system to reason about correctness and performance independently.

The HLS study adds a sixth: when the model cannot reliably produce the final artifact directly, the best IR may be the one that shifts responsibility to a compiler or synthesis toolchain while preserving enough semantic information for downstream conversion.

The quantum uncomputation paper adds a seventh: in domains with rich language semantics, the IR must be expressive enough to retain structure such as recursion, uncomputation, and adjoints. In that setting, the IR is not just a translation target; it is what makes modular synthesis possible at all. This connects IR choice to [[concepts/compositional-reasoning]], [[concepts/program-abstraction]], and [[concepts/symbolic-synthesis]].

## Practical implications
Intermediate Representation Selection matters when building systems for:

- [[concepts/llm-for-hardware-design|LLM-assisted hardware design]]
- [[concepts/program-synthesis|program synthesis]]
- [[concepts/symbolic-reasoning|symbolic reasoning]]
- [[concepts/arc-style-problem-solving|ARC-style problem solving]]
- heterogeneous kernel generation and optimization
- customized processor design from ISA documents
- multi-stage compile-and-verify workflows
- parallel rollout engines and search-based executors
- LLM-to-HLS hardware generation pipelines
- [[concepts/quantum-programming|quantum programming]] and quantum program synthesis
- modular synthesis of uncomputation and adjoints
- compiler-scale super-optimization with e-graphs
- MLIR-based transformation and optimization pipelines

A strong IR can improve:

- compilability
- simulation success
- synthesis success
- repair efficiency
- correctness guarantees
- overall reliability
- parallel execution throughput
- portability across hardware generations
- performance/area optimization opportunity
- preservation of high-level semantic structure
- discovery of equivalent implementations through rewriting

In hardware-oriented workflows, the HLS examples show that selecting a higher-level IR can make the pipeline more model-friendly without sacrificing end output fidelity. In SEER’s case, selecting an IR that is amenable to e-graph rewriting also expands the optimization search space itself, making the compiler smarter rather than merely simpler.

In quantum workflows, the IR must additionally preserve reversible semantics so that uncomputation can be synthesized correctly and efficiently.

## Design tradeoffs
Choosing an IR often involves balancing competing goals:

- **Human readability** vs. **machine tractability**
- **Expressiveness** vs. **constraint simplicity**
- **Portability** vs. **target-specific optimization**
- **Ease of authoring** vs. **ease of verification**
- **General-purpose semantics** vs. **parallel execution affinity**
- **Single-abstraction workflows** vs. **multi-abstraction search**
- **Functional correctness separation** vs. **performance coupling**
- **Direct RTL generation** vs. **higher-level synthesis-mediated generation**
- **Circuit-level concreteness** vs. **quantum-program-level modularity**
- **Fixed compiler pipelines** vs. **searchable equivalence classes**
- **One-pass transformation** vs. **rewrite-space exploration**

The source documents suggest that these tradeoffs are not static: the best choice today may change as models, compilers, and hardware-aware runtimes improve. KernelEvolve is especially notable here because it treats abstraction choice as part of the optimization strategy rather than as a fixed preprocessing decision. AGON similarly shows that an IR can be designed explicitly to decouple functionality from performance so that automation can scale without losing correctness. SEER shows that, in some domains, the right move is not to force the model to solve the hardest representation directly, but to choose an IR that lets e-graph rewriting and synthesis tools search for better implementations automatically.

The quantum uncomputation paper adds a particularly strong example of this tradeoff: primitive circuits are simpler, but too restrictive; a richer IR is harder to design, but necessary to capture expressive quantum programs and enable modular synthesis.

## Related concepts
- [[concepts/representation_bottleneck]]
- [[concepts/accessibility-competence-paradox]]
- [[concepts/llm-for-hardware-design]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/arc-style-problem-solving]]
- [[concepts/parallel-execution]]
- [[concepts/heterogeneous-acceleration]]
- [[concepts/agentic-systems]]
- [[concepts/high-level-synthesis]]
- [[concepts/llm-code-generation]]
- [[concepts/hardware-verification]]
- [[concepts/quantum-programming]]
- [[concepts/symbolic-synthesis]]
- [[concepts/program-abstraction]]
- [[concepts/compositional-reasoning]]
- [[concepts/compiler-optimization]]
- [[concepts/e-graphs]]
- [[concepts/hardware-synthesis]]
- [[summaries/language-to-silicon-bottleneck-0401d587]]
- [[summaries/linear-algebraic-hypervisor-837f8c4a]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0229__kernelevolve-scaling-agentic-kernel-coding-for-heterogeneous-ai-accelerators-at]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0614__agon-automated-design-framework-for-customizing-processors-from-isa-documents]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0724__evaluating-large-language-models-for-automatic-register-transfer-logic-generatio]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0757__modular-synthesis-of-efficient-quantum-uncomputation]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0966__seer-super-optimization-explorer-for-hls-using-e-graph-rewriting-with-mlir]]

See also: [[summaries/novel-neural-architectures-64a96e99]]

See also: [[summaries/koopman-bilinear-control-030ddaf9]]

See also: [[summaries/counting-ltl-synthesis-67655544]]

See also: [[summaries/visual-set-synthesizer-198b0576]]

## Related Documents
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0229__kernelevolve-scaling-agentic-kernel-coding-for-heterogeneous-ai-accelerators-at-]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0614__agon-automated-design-framework-for-customizing-processors-from-isa-documents]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0724__evaluating-large-language-models-for-automatic-register-transfer-logic-generatio]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0757__modular-synthesis-of-efficient-quantum-uncomputation]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0966__seer-super-optimization-explorer-for-hls-using-e-graph-rewriting-with-mlir]]