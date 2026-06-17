---
sources: [summaries/free-electron-light-programming-ea0c88fe.md, summaries/report-nsf-workshop-ai-8acef37f.md, summaries/mesongs-hyperparameter-search-08fdf564.md, summaries/hypulse-qubit-oscillator-gates-7854e8a0.md, summaries/haven-testbench-synthesis-40ae6803.md, summaries/agent-factories-hls-7740036b.md]
brief: Jointly optimizing software abstractions with hardware capabilities and constraints.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/b-rep-grounding-1616
  - focusopia/cluster/b-rep-grounding-1945
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2215
  - focusopia/cluster/b-rep-grounding-2241
---

# Hardware-Software Co-Design

Hardware-software co-design is the practice of shaping algorithms, compilers, runtimes, control systems, and system abstractions together with the capabilities and constraints of the underlying hardware. Instead of treating hardware as a fixed target and software as a separate layer, co-design searches for shared optimization opportunities that improve performance, efficiency, fidelity, robustness, and usability.

## Core idea

The central assumption is that the best software strategy depends on the hardware substrate, and the best hardware choices should reflect the software that will run on it. This becomes especially important when:

- hardware exposes nonstandard native operations,
- performance costs are dominated by mapping, routing, synthesis, or translation layers,
- abstraction gaps hide useful device-specific structure,
- a system must balance generality against efficiency,
- continuous parameters make static precompilation ineffective, or
- the optimization space is large enough that structured search is needed to find good configurations.

In such settings, co-design reduces wasted work by aligning compiler decisions, search procedures, and execution strategies with what the hardware can actually execute natively.

## Why it matters

Hardware-software co-design is valuable because many systems lose efficiency at the interface between high-level intent and low-level execution. A generic compiler or runtime may be correct but suboptimal if it ignores the structure of the target machine. Co-design closes that gap by:

- exposing device-specific capabilities to the compiler,
- using more accurate cost models,
- tailoring optimization passes to the hardware's native operations,
- optimizing multiple layers jointly rather than one in isolation,
- and improving end-to-end quality rather than local metrics only.

This is especially relevant when the software system itself is agentic, search-based, or synthesis-driven, because the search process can be directed toward hardware-aware abstractions rather than a single fixed translation path.

## Common patterns

Hardware-software co-design often involves one or more of these patterns:

1. **Native-operation awareness**  
   Software recognizes and uses hardware-native primitives directly instead of translating everything into a universal form.

2. **Cost-model alignment**  
   The compiler or scheduler uses a cost model that reflects real device behavior rather than an idealized abstraction.

3. **Joint optimization**  
   Multiple layers, such as routing, synthesis, and scheduling, are optimized together because local improvements in one layer affect the others.

4. **Structure extraction**  
   Mathematical, symbolic, or learned representations reveal patterns that can be exploited by both software and hardware-aware algorithms.

5. **Topology-sensitive design**  
   Algorithms are adapted to the geometry, connectivity, or operational constraints of the target machine.

6. **Search-guided refinement**  
   A first-stage decomposition or ranking step narrows the space, while later search or agent-based refinement discovers improvements missed by the initial pass.

7. **Cacheable synthesis artifacts**  
   Expensive hardware-specific optimizations are stored and reused so that later compilation steps can assemble programs quickly from previously synthesized primitives.

8. **Data- and infrastructure-aware design**  
   Because high-quality hardware design depends on data, benchmarks, verification traces, and compute, co-design may also require shared infrastructure, not just better algorithms.

## Examples from the source documents

The source document [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0015__unifying-qubit-routing-across-diverse-quantum-isas-via-canonical-representation]] is a clear example of hardware-software co-design in quantum computing.

It argues that qubit routing should not rely on a generic CX-centric abstraction, because real quantum devices support diverse instruction set architectures (ISAs) with different native two-qubit gates. The paper's framework, Canopus, co-optimizes:

- **compiler routing decisions**,
- **gate synthesis cost modeling**,
- **commutativity-based optimization**,
- and **hardware topology constraints**.

By using the canonical representation of two-qubit gates and monodromy polytope theory, Canopus adapts software decisions to the actual hardware gate set. The result is reduced routing overhead and better exploitation of the device's native structure.

A second example comes from [[summaries/agent-factories-hls-7740036b]]. That work shows how general-purpose coding agents can optimize hardware designs from high-level specifications using a two-stage pipeline:

- Stage 1 decomposes designs into sub-kernels, optimizes each part, and uses an **Integer Linear Program (ILP)** to assemble globally promising configurations under an area constraint.
- Stage 2 launches multiple expert agents over top ILP candidates to explore cross-function optimizations such as pragma recombination, loop fusion, and memory restructuring.

This is a strong co-design pattern because the optimization strategy itself is adapted to the hardware compilation problem. The paper shows that agent scaling can produce substantial gains in High-Level Synthesis (HLS), including a mean **8.27× speedup** over baseline and even larger improvements on harder kernels. It also suggests that the best designs may emerge from global refinement rather than only from the top-ranked decomposed candidates.

A third example is [[summaries/hypulse-qubit-oscillator-gates-7854e8a0]], which moves co-design down to the pulse level on trapped-ion systems. HyPulse addresses a missing compilation layer between **hybrid qubit-oscillator algorithms** and **hardware pulse execution**. Because these gates are continuously parameterized, each parameter setting may correspond to a physically distinct operation that needs its own optimization. HyPulse responds with a two-phase architecture:

- an **offline optimization engine** that synthesizes, hashes, and caches high-fidelity pulses for specific gate/parameter/device combinations, and
- an **online assembler** that rapidly constructs circuit-specific pulse programs.

This pattern shows co-design not just across algorithm and architecture, but across **pulse synthesis, caching, and runtime assembly**. It is also explicitly hardware-aware, targeting trapped-ion backends through **DAX/ARTIQ** and **JaqalPaw/QSCOUT**.

A fourth example comes from [[summaries/report-nsf-workshop-ai-8acef37f]], which broadens the lens from individual systems to a research agenda for AI in electronic design automation (EDA). The workshop report identifies four major application areas:

- AI for **physical synthesis** and **design for manufacturing (DFM)**,
- AI for **high-level and logic-level synthesis (HLS/LLS)**,
- AI as a toolbox for **optimization and design**,
- and AI for **test and verification**.

The report emphasizes that EDA is a co-design problem at scale: AI methods such as [[concepts/large-language-models]], [[concepts/graph-neural-networks]], [[concepts/reinforcement-learning]], and [[concepts/neurosymbolic-reasoning]] can help shorten design turnaround only if they are paired with robust data infrastructure, scalable compute, and workforce development. Its recommendations to NSF therefore extend co-design beyond algorithms into the surrounding ecosystem of datasets, tooling, and training.

A fifth example comes from [[summaries/free-electron-light-programming-ea0c88fe]]. That paper shows a different kind of co-design: a physical quantum system itself is used as a programmable medium. A free-electron wavepacket is prepared in a coherent momentum-state ladder by a single laser interaction, then allowed to evolve under quadratic dispersion. The resulting deterministic phase evolution acts like a built-in compilation process that organizes the electron state into distinct emission channels.

The work introduces a **quantum bunching factor** to characterize this behavior and demonstrates two key outcomes:

- **Talbot-resonant bunching**, where electron density self-organizes into sub-cycle combs with tunable harmonic selectivity, and
- **coherent phase transfer** from the electron to light, enabling nonclassical photon states such as multi-component Schrödinger cat states through measurement-conditioned interaction.

This is hardware-software co-design in a broad physical sense: the phase evolution of the electron wavepacket functions as an execution substrate, and the desired optical output emerges from matching the control strategy to the hardware's natural dynamics. It connects to [[concepts/quantum-state-synthesis]], [[concepts/coherent-control]], and [[concepts/native-operation-awareness]].

## In the quantum compilation setting

Quantum hardware-software co-design is especially important because physical devices vary widely in gate fidelity, connectivity, native instruction sets, and control interfaces. A compiler that only assumes a standard gate basis may introduce unnecessary overhead.

In this context, co-design aims to:

- minimize circuit depth and duration,
- preserve or improve fidelity,
- choose routing strategies that fit the device topology,
- exploit richer native gates where available,
- coordinate synthesis and routing decisions so that each layer supports the other,
- and, for analog or hybrid control systems, synthesize device-specific pulses instead of assuming a fixed gate library.

HyPulse extends this idea by showing that compilation can operate at the pulse level: the system does not merely map logical gates to hardware gates, but synthesizes reusable control primitives for continuously varying operations.

The free-electron wavepacket paper extends the same logic into quantum optics. Instead of compiling a circuit into gates or pulses, the system compiles a coherent matter wave into emission channels and nonclassical light states by exploiting intrinsic phase evolution. That makes the hardware itself part of the computational medium.

## In the HLS and hardware optimization setting

The HLS example extends the same principle to programmable hardware design. Here, the relevant abstraction gap is between a high-level algorithm and an implementation that satisfies area and performance constraints.

Co-design in this setting often means:

- splitting a design into manageable parts without losing global interactions,
- using a search or ILP layer to select promising combinations,
- allowing agents to rediscover known optimization patterns,
- and then refining cross-kernel interactions that the decomposition step cannot express.

The NSF workshop report reinforces this view at the systems level: AI for HLS/LLS, physical synthesis, and verification are all parts of a larger co-design loop in which compiler strategy, optimization, infrastructure, and hardware constraints are jointly considered.

## In the control-synthesis and runtime-compilation setting

HyPulse highlights a more fine-grained form of co-design where the interface is not a whole program but a control pulse library. This setting adds several practical concerns:

- the target operations are parameterized and continuous,
- precompilation may fail because every parameter value can require a different pulse,
- synthesis must be aware of device specifications,
- and execution backends need fast assembly from cached primitives.

That makes co-design a compilation-and-control problem: the software stack must be structured around the hardware's physical uniqueness, not around a one-size-fits-all abstraction.

The free-electron wavepacket work suggests an adjacent control perspective: if the natural dynamics of the device already create useful phase structure, then the best "compiler" may be the physical evolution itself, guided by minimal preparation and measurement-conditioned readout.

## In AI for EDA

The workshop report expands co-design from a narrow hardware/compiler interface into a broader AI-for-EDA agenda. It argues that the most useful systems will likely combine:

- learned models for prediction and ranking,
- symbolic and formal methods for correctness and constraints,
- search and optimization for large design spaces,
- and domain infrastructure for manufacturing, verification, and reliability.

This framing is important because it treats the full EDA pipeline as a co-designed stack: AI methods must be matched to the structure of design tasks, while the design tasks themselves may need new abstractions, data pipelines, and compute infrastructure to become AI-friendly.

## In broader physical synthesis and state engineering

The free-electron wavepacket paper shows that co-design is not limited to digital compilation. In physical synthesis problems, the hardware substrate may be a propagating wavepacket, a trapped-ion pulse controller, or a quantum optical emission channel.

Across these cases, the same principles recur:

- find the hardware's native structure,
- express control in the language of that structure,
- use deterministic dynamics to reduce search burden,
- and exploit measurement or synthesis steps to produce a desired final state.

This makes the concept useful for understanding both engineered computation and engineered physics.

## Relationship to other concepts

Hardware-software co-design overlaps with several other concepts, including:

- [[concepts/quantum-compilation]]
- [[concepts/optimization-under-constraints]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/abstraction-design]]
- [[concepts/native-operation-awareness]]
- [[concepts/compositional-reasoning]]
- [[concepts/llm-hybrid-systems]]
- [[concepts/hardware-aware-optimization]]
- [[concepts/trapped-ion-computing]]
- [[concepts/pulse-synthesis]]
- [[concepts/electronic-design-automation]]
- [[concepts/neurosymbolic-reasoning]]
- [[concepts/verification]]
- [[concepts/quantum-state-synthesis]]
- [[concepts/coherent-control]]

## Related source pages

- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0015__unifying-qubit-routing-across-diverse-quantum-isas-via-canonical-representation]]
- [[summaries/agent-factories-hls-7740036b]]
- [[summaries/hypulse-qubit-oscillator-gates-7854e8a0]]
- [[summaries/report-nsf-workshop-ai-8acef37f]]
- [[summaries/free-electron-light-programming-ea0c88fe]]

## Takeaway

Hardware-software co-design is about eliminating the mismatch between what software assumes and what hardware can actually do. When done well, it turns device-specific constraints, decomposition strategies, synthesis caches, physical phase evolution, and search procedures into optimization opportunities.

See also: [[summaries/haven-testbench-synthesis-40ae6803]]

See also: [[summaries/mesongs-hyperparameter-search-08fdf564]]