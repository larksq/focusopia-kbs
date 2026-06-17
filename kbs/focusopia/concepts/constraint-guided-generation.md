---
sources: [summaries/gradient-descent-circuit-synthesis-714e9c41.md, summaries/adaptdiff-identity-guidance-dba98c4d.md, summaries/relational-hls-logic-debf0508.md, summaries/hierarchical-planning-abstractions-0dbe7990.md, summaries/optiml-kernel-synthesis-740fd9aa.md, summaries/invariant-guided-verification-fdebcf60.md, summaries/quantum-ground-state-discovery-3d11e4aa.md, summaries/game-based-chw-training-e08b8a5a.md, summaries/dual-consistency-graphics-synthesis-62b1a222.md, summaries/effort-optimal-controller-synthesis-2ff58e51.md, summaries/su-2-matrix-model-de80819e.md, summaries/hintpilot-compiler-hints-1a66add8.md, summaries/vericoding-verifier-dfad5206.md]
brief: Generation that is steered and validated by explicit rules and feedback
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2243
focusopia_cluster_tags:
  - focusopia/cluster/easy-hard-split-2243
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/reward-hacking-1619
  - focusopia/cluster/reward-hacking-1950
  - focusopia/cluster/reward-hacking-1978
  - focusopia/cluster/reward-hacking-2217
  - focusopia/cluster/easy-hard-split-2243
---

# Constraint-Guided Generation

Constraint-guided generation is a synthesis approach in which a model does not produce outputs freely, but instead operates inside explicit rules, semantic checks, verifier feedback loops, or repair mechanisms that restrict what counts as a valid candidate. The goal is to improve correctness, reliability, safety, and search efficiency by preventing invalid outputs early and steering refinement toward plausible solutions.

This concept includes both local constraints, such as syntax or type rules, and broader validation-centered workflows where generation, testing, proof search, repair, execution feedback, and domain-specific consistency checks are combined into one pipeline. That broader framing is especially important in [[concepts/program-synthesis]] and [[concepts/symbolic-reasoning]], where valid outputs often must satisfy strict structural and semantic requirements.

## Core idea

Rather than treating generation as an unconstrained text or code completion problem, this pattern inserts structure into the process:

- **Hard constraints** reject outputs that violate required syntax, semantics, or domain rules.
- **Soft constraints** bias generation toward more plausible or useful candidates.
- **Targeted repair** revises only the parts of a candidate that fail validation.
- **Diagnostic feedback** uses errors, test failures, profiler traces, or verifier outputs to guide the next generation step.
- **Verifier-guided decomposition** breaks a hard synthesis problem into smaller obligations that can be solved separately.
- **Multi-modal checking** combines testing, automated proofs, execution profiling, and interactive proof scripting instead of relying on a single verification mode.
- **Domain-symmetry checking** filters candidates that violate invariants specific to the target system, such as gauge symmetry in physics simulation.
- **Round-trip verification** compares an artifact against a reconstructed version of itself to detect degenerate or unstable outputs.
- **Execution-centric data filtering** keeps only candidates that can actually run or round-trip cleanly, improving training and search quality.
- **Safety filtering from offline data** learns a barrier or validator directly from logged experience, then uses it to reject unsafe candidates at runtime.
- **Constraint-based structural search** uses symbolic constraints to prune a combinatorial space of candidate structures before spending expensive evaluation on them.
- **Search under verification** uses search procedures to explore candidates, but accepts them only after compilation, profiling, proof, or test-based checks.
- **Adaptive guidance scheduling** changes the strength or role of a condition over the generation trajectory, rather than keeping it fixed throughout sampling.
- **Prompt repair for verified generation** uses feedback from a verifier to iteratively rewrite prompts given to a frozen model, improving the odds that the generated artifact will satisfy formal checks.
- **Symbolic-feedback fine-tuning** uses solvers, provers, and other symbolic tools to produce fine-grained learning signals, turning verification results into token-level or step-level training feedback.
- **Multimodal quality constraints** extend validation beyond correctness to visual appeal, playability, and user engagement in interactive generation tasks.
- **Executable specification synthesis** generates predicates or invariants in a form that can be run, tested, and refined against real executions.

The result is a generation loop that is less speculative and more grounded in evidence about what is valid.

## Relation to synthesis systems

Generation under constraints is especially useful when a system must produce artifacts that are both creative and correct. In these settings, the generator is not only asked to invent candidates; it must also stay within a space that can be validated.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0052__refinestat-efficient-exploration-for-probabilistic-program-synthesis]] illustrates this in probabilistic program synthesis. Its method, RefineStat, constrains generation so that synthesized programs contain:

- valid distributions
- well-formed parameters
- semantically acceptable inference constructs

When reliability checks fail, RefineStat performs diagnostic-aware refinement by resampling prior or likelihood components instead of regenerating the whole program. This makes the search process more efficient and more robust for smaller language models.

The newer paper [[summaries/vericoding-verifier-dfad5206]] extends the same philosophy to certified program synthesis. Rather than constraining only the generated code, it constrains the entire workflow around a multi-modal verifier. In that system, generated specifications are validated with randomized property-based testing before synthesis proceeds, synthesis is decomposed using verification conditions, and remaining proof obligations are delegated to AI provers specialized for Lean. This shows that constraint-guided generation can operate at the level of:

- specification checking,
- task decomposition,
- and proof completion,

not just candidate filtering.

The paper [[summaries/hintpilot-compiler-hints-1a66add8]] shows the same pattern in compiler optimization. HintPilot does not ask an LLM to rewrite code directly; instead, it uses the model to synthesize compiler hints and annotations that steer optimization while preserving semantics. Its workflow combines retrieval over compiler documentation with profiling-guided iterative refinement, so generation is constrained by compiler knowledge and validated by runtime performance feedback. This is an example of constraint-guided generation in a performance-critical setting: the model explores optimization space, but only through hints that remain compatible with the compiler pipeline and correctness requirements.

The paper [[summaries/su-2-matrix-model-de80819e]] broadens the pattern beyond classical program synthesis into quantum simulation. There, the candidate generation process is effectively constrained by physical and computational invariants: the simulated SU(2) gauge theory must remain within a truncated Fock basis, preserve gauge symmetry, and approximate real-time dynamics under Trotterization and hardware noise. The authors introduce a post-selection scheme that discards gauge-symmetry violations, turning a domain constraint into a runtime validation filter. This is a strong example of constraint-guided generation in scientific computation, where validity depends not just on syntax but on conservation laws, symmetry, and numerical fidelity.

The paper [[summaries/dual-consistency-graphics-synthesis-62b1a222]] extends the pattern to scientific graphics program synthesis. Its goal is to produce executable TikZ code from images, which requires both visual fidelity and structural correctness. The paper identifies two major failure modes in prior systems: a data-quality gap, where image-TikZ pairs are not reliably executable or aligned, and an evaluation gap, where benchmarks do not measure both structural and visual accuracy. To address this, it introduces:

- **SciTikZ-230K**, a large execution-centric dataset of aligned image-TikZ pairs across scientific domains
- **SciTikZ-Bench**, a benchmark spanning simple geometry to hierarchical schematics
- **Dual Self-Consistency Reinforcement Learning**, which uses round-trip verification to penalize degenerate code and improve consistency

This is a useful expansion of constraint-guided generation because it shows that constraints can govern not only syntax or semantics, but also the transformation between modalities. In this setting, valid generation is code that executes, reproduces the source figure, and remains stable under a round-trip check. The method therefore connects constraint-guided generation to [[concepts/round-trip-verification]], [[concepts/self-consistency]], and [[concepts/scientific-graphics]].

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0097__v-ocbf-learning-safety-filters-from-offline-data-via-value-guided-offline-contro]] shows the same constraint-first logic in safety-critical control. V-OCBF learns a neural control barrier function entirely from offline demonstrations, without online interaction or a dynamics model. Its recursive finite-difference barrier update propagates safety information through time, while an expectile-based objective keeps learning restricted to dataset-supported actions and avoids out-of-distribution queries. The learned barrier is then embedded in a quadratic program to produce real-time safe actions. This is an important extension of the concept because the constraint is no longer just a syntactic or proof obligation; it is a learned safety filter that enforces state-wise validity in an autonomous system. In that sense, the model is not only generating candidates, but generating them under a learned approximation of a safety specification. This connects constraint-guided generation to [[concepts/control-barrier-functions]], [[concepts/offline-learning]], and [[concepts/safety-critical-systems]].

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0121__tensor-network-structure-search-with-program-synthesis]] adds an important structural-search example. It reframes tensor network structure search as a program synthesis problem and uses a constraint-based assessment method to avoid expensive tensor decomposition on most candidates. The method establishes a correspondence between transformation programs and network structures, then introduces **output-directed splits** to reduce the search space without losing expressiveness. This is a particularly clear instance of constraint-guided generation because the system does not merely generate arbitrary candidates and then score them; it uses constraints to prune the topology space before expensive evaluation, allowing synthesis to scale to larger tensors and discover structures that generalize well to similar data.

The paper [[summaries/optiml-kernel-synthesis-740fd9aa]] extends the same pattern to CUDA kernel synthesis and optimization. OptiML treats kernel optimization as **search under verification**: a Mixture-of-Thoughts generator first proposes an executable kernel from natural language, then a search-based optimizer applies Monte Carlo Tree Search over LLM-driven edits, compiling, verifying, and profiling each candidate with Nsight Compute. The reward combines runtime with hardware bottleneck proxies and regression guardrails, so the search is constrained not only by correctness but by hardware evidence. This makes OptiML a strong example of constraint-guided generation in performance engineering, where the generator explores transformations only within the space that survives compilation, verification, and profiler-guided feedback. It also shows how generation can be steered by a composite objective that captures both functional validity and hardware efficiency.

The paper [[summaries/adaptdiff-identity-guidance-dba98c4d]] adds a diffusion-model example that fits the same broader logic. AdaptDiff uses identity-conditioned diffusion to synthesize face images that preserve identity across samples, then introduces an additional negative condition through classifier-free guidance to suppress unwanted attributes. Its key idea is to **adapt the weight of that negative condition over the sampling trajectory**, so the model can exploit different conditions at different stages of generation. This is a form of constraint-guided generation because the output is not unconstrained image sampling; it is sampling steered by a dynamic condition schedule that helps maintain identity consistency while encouraging diversity. The method also shows that constraints need not be static: they can be applied as a trajectory-aware guidance policy that balances competing generation goals.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0330__proof2silicon-prompt-repair-for-verified-code-and-hardware-generation-via-reinfo]] is a direct example of this concept in action. Proof2Silicon extends the PREFACE framework into a full code-to-silicon pipeline by using reinforcement learning to repair prompts for frozen LLMs until they produce formally verifiable Dafny code. That verified code is then translated into synthesizable C and finally into RTL through Vivado HLS. The key contribution is not just better generation, but a staged constraint pipeline:

- natural language specification
- verifier-guided prompt repair
- Dafny proof of correctness
- translation to C via Dafny's Python backend and PyLog
- hardware synthesis into RTL

On a 100-task benchmark, the RL-guided prompt repair improved Dafny verification success by up to 21% across diverse LLMs, and the end-to-end system reached up to 72% hardware synthesis success. Proof2Silicon is therefore an especially clear instance of constraint-guided generation where the constraint is formal verification, the repair mechanism acts on prompts rather than model weights, and the output target is not only correct code but correctness-by-construction hardware.

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0363__v-gamegym-visual-game-generation-for-code-large-language-models]] extends the concept into visual game development. V-GameGym benchmarks code large language models on tasks where correctness alone is not enough: generated games must also be playable, visually coherent, and engaging. Its 2,219-sample benchmark is organized into 100 thematic clusters using a clustering-based curation method, and its multimodal evaluation pipeline uses complete UI sandbox environments to assess visual code synthesis. This is an important example of constraint-guided generation because the constraints are not only syntactic or semantic; they include interactive and aesthetic requirements that are hard to capture with traditional code metrics. V-GameGym shows that generation can be guided by a richer validation regime where the output must satisfy user-facing quality constraints in addition to functional ones. That makes it a natural bridge to [[concepts/program-synthesis]], [[concepts/multimodal-evaluation]], and [[concepts/interactive-generation]].

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0462__rlsf-fine-tuning-llms-via-symbolic-feedback]] adds an important training-time variant of this concept. RLSF (Reinforcement Learning via Symbolic Feedback) uses symbolic reasoning tools—such as solvers, provers, and algebra systems—to generate fine-grained feedback for LLM fine-tuning. Instead of relying on sparse rewards or unreliable learned reward models, RLSF uses symbolic certificates, including proofs, to pinpoint and correct output errors. This turns verification into a learning signal and provides token-level guidance without requiring differentiable reasoning systems. The paper reports strong results on program synthesis, chemistry tasks, and the Game of 24, showing that smaller models trained with symbolic feedback can outperform much larger closed-source models. RLSF is especially relevant here because it shifts constraint-guided generation from inference-time filtering to training-time alignment: the same kind of external constraint that rejects invalid candidates can also teach the model how to produce better candidates in the first place. This connects the concept more tightly to [[concepts/symbolic-feedback]] and [[concepts/llm-fine-tuning]].

The paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0473__classinvgen-class-invariant-synthesis-using-large-language-models]] adds a direct example of executable specification synthesis. ClassInvGen co-generates **class invariants** and **test inputs** for C++ classes, using an LLM to propose executable predicates that can be checked against observed behavior. Rather than producing invariants in isolation, the method uses tests and mutant analysis to measure both correctness and completeness. This is important because class invariants sit between code generation and formal verification: they are specifications that must remain consistent with program behavior, yet they also need to be expressive enough to capture real properties of the data structure. ClassInvGen outperforms both pure LLM-based specification generation and traditional data-driven invariant inference such as Daikon, showing that constraint-guided generation can also be used to synthesize reusable, executable specifications rather than only programs. It connects naturally to [[concepts/formal-specifications]], [[concepts/invariant-inference]], and [[concepts/test-guided-synthesis]].

## Why it matters

Constraint-guided generation matters because unconstrained model output often fails in predictable ways:

- syntactic errors
- semantic inconsistencies
- invalid intermediate structures
- wasted search on clearly broken candidates
- incorrect or unimplementable specifications
- violation of domain invariants such as gauge symmetry or conservation laws
- poor visual alignment or non-executable code in image-to-program tasks
- unsafe actions in control systems
- combinatorial explosion in structural search problems
- performance regressions when code is correct but inefficient
- loss of identity consistency or excessive homogeneity in generative diffusion models
- visually plausible but unplayable or unengaging interactive systems
- weak training signals when reward models cannot accurately distinguish valid from invalid outputs
- incomplete or overly weak class invariants that fail to characterize program behavior

By adding constraints and feedback loops, systems can:

- reduce invalid generations
- improve sample efficiency
- make smaller models competitive with stronger models
- support domains where correctness matters more than fluency
- detect bad specifications before expensive synthesis begins
- combine testing and proof to raise the ceiling on what can be certified
- steer optimization or synthesis through safe intermediate artifacts rather than direct free-form editing
- enforce scientific invariants during simulation and analysis
- require visual-code round trips to eliminate degenerate generations
- learn safety boundaries from offline data and enforce them at runtime
- prune structural search spaces before expensive decomposition or evaluation
- discover performant kernels through verified search rather than one-shot generation
- adapt guidance strength over time to balance diversity and identity preservation in diffusion sampling
- repair prompts for frozen models instead of retraining them, which can make constraint enforcement cheaper and more portable
- bridge natural-language specifications to hardware implementations while preserving formal correctness
- evaluate interactive game generation on playability and aesthetics, not only compilation success
- convert symbolic proofs and solver outputs into fine-grained learning signals for better alignment during fine-tuning
- synthesize executable class invariants and validate them against tests and mutants

In certified synthesis, compiler optimization, scientific graphics, quantum simulation, tensor-network design, CUDA kernel optimization, safety-critical control, guided diffusion, verified code-and-hardware generation, visual game generation, symbolic-feedback fine-tuning, and class-invariant synthesis alike, this is especially important because the search space is constrained not just by the target language, but by the need to preserve semantics and respond to verifier, profiler, symmetry-check, safety-filter, UI-sandbox, or guidance-schedule feedback.

## Common patterns

Typical forms of generation steered by constraints include:

- **Grammar-constrained decoding** in code or DSL generation
- **Type or schema checking** for structured outputs
- **Program validation and repair** after generation
- **Search with verifier feedback**
- **Component-level resampling** for probabilistic models
- **Specification validation before synthesis**
- **Verification-condition-guided decomposition**
- **Proof-obligation delegation** to automated or interactive provers
- **Compiler-hint synthesis** that narrows generation to annotations the toolchain can safely consume
- **Profiling-guided refinement** that uses runtime evidence to improve candidates
- **Symmetry-aware post-selection** in scientific and quantum workflows
- **Constraint-based filtering of physical state candidates** in simulation pipelines
- **Execution-centric dataset curation** for image-to-code synthesis
- **Round-trip verification** for visual-code consistency
- **Self-consistency reinforcement learning** to discourage degenerate outputs
- **Offline-learned safety filters** that restrict actions to states consistent with logged safe behavior
- **Quadratic-program safety layers** that project candidate actions back into a valid set
- **Constraint-based structural pruning** for topology or architecture search
- **Output-directed search reduction** that preserves expressiveness while shrinking the candidate space
- **Profiler-guided kernel search** where each candidate must compile, verify, and improve performance evidence
- **Adaptive guidance schedules** in diffusion models that vary condition strength across the sampling trajectory
- **Prompt repair for verified generation** that iteratively edits prompts until frozen models produce verifiable outputs
- **Hardware synthesis pipelines with formal gates** that require software proofs before RTL generation
- **Multimodal sandbox evaluation** for visual game generation, where outputs must satisfy playability and aesthetic constraints
- **Symbolic-feedback fine-tuning** where proofs, solvers, and certificates provide learning signals rather than only inference-time rejection
- **Executable invariant synthesis** where candidate predicates are validated with tests and mutation analysis

These patterns overlap with [[concepts/search-with-constraints]] and [[concepts/llm-hybrid-program-synthesis]], where a generator and a verifier or repair loop work together. They also connect to [[concepts/formal-verification]] and [[concepts/llm-assisted-proof-search]], where validation is not merely a filter but a core part of the reasoning process.

## Takeaway

Generation steered by constraints improves model output by combining generation with validation, repair, and domain rules. In its stronger form, it becomes a multi-modal synthesis workflow that validates specifications, decomposes tasks with verifier feedback, and completes proofs or optimization steps with specialized reasoning tools. It also applies to scientific computing and scientific graphics, where post-selection, round-trip checks, symmetry checks, and execution tests constrain trajectories and discard invalid states. In safety-critical control, the same idea appears as a learned barrier-based filter that uses offline data to enforce state-wise constraints at runtime. In tensor-network design, it can restructure the search process itself, using symbolic constraints to prune topology candidates before expensive decomposition. In CUDA kernel optimization, it becomes search under verification, with profiler-driven feedback steering edits toward faster kernels. In diffusion-based face synthesis, it appears as adaptive guidance that balances identity preservation with diversity across sampling. In verified code-and-hardware generation, it appears as reinforcement-learning-based prompt repair that turns formal verification into a practical synthesis gate. In visual game generation, it extends to playability, aesthetics, and interactive quality inside a UI sandbox. In symbolic-feedback fine-tuning, it moves one step earlier and uses solver-derived certificates to teach models how to satisfy constraints more reliably during training. In class-invariant synthesis, it generates executable specifications that can be tested and mutated alongside the code they describe. This makes constraint-guided generation a strong strategy for probabilistic program synthesis, certified synthesis, compiler-hint synthesis, quantum simulation, image-to-TikZ generation, offline safety filtering, tensor-network structure search, CUDA optimization, guided diffusion, visual game generation, symbolic-feedback fine-tuning, class-invariant synthesis, and other structured reasoning problems.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0067__quantitative-verification-with-neural-networks]]

See also: [[summaries/effort-optimal-controller-synthesis-2ff58e51]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0079__interactive-program-synthesis-for-modeling-collaborative-physical-activities-fro]]

See also: [[summaries/dual-consistency-graphics-synthesis-62b1a222]]

See also: [[summaries/game-based-chw-training-e08b8a5a]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0097__v-ocbf-learning-safety-filters-from-offline-data-via-value-guided-offline-contro]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0103__continuous-time-control-synthesis-for-multiple-quadrotors-under-signal-temporal-]]

See also: [[summaries/quantum-ground-state-discovery-3d11e4aa]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0121__tensor-network-structure-search-with-program-synthesis]]

See also: [[summaries/invariant-guided-verification-fdebcf60]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0154__risk-aware-autonomous-driving-with-linear-temporal-logic-specifications]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0165__bridge-building-representations-in-domain-guided-program-synthesis]]

See also: [[summaries/optiml-kernel-synthesis-740fd9aa]]

See also: [[summaries/hierarchical-planning-abstractions-0dbe7990]]

See also: [[summaries/relational-hls-logic-debf0508]]

See also: [[summaries/gradient-descent-circuit-synthesis-714e9c41]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0264__multicalibration-for-llm-based-code-generation]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0297__part-x-mllm-part-aware-3d-multimodal-large-language-model]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0308__program-synthesis-dialog-agents-for-interactive-decision-making]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0330__proof2silicon-prompt-repair-for-verified-code-and-hardware-generation-via-reinfo]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0341__mahl-multi-agent-llm-guided-hierarchical-chiplet-design-with-adaptive-debugging]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0363__v-gamegym-visual-game-generation-for-code-large-language-models]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0407__synthesiz3-this-an-smt-based-approach-for-synthesis-with-uncomputable-symbols]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0451__simstep-chain-of-abstractions-for-incremental-specification-and-debugging-of-ai-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0462__rlsf-fine-tuning-llms-via-symbolic-feedback]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0473__classinvgen-class-invariant-synthesis-using-large-language-models]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0506__madil-an-mdl-based-framework-for-efficient-program-synthesis-in-the-arc-benchmar]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0671__nlp-guided-synthesis-transitioning-from-sequential-programs-to-distributed-progr]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0814__object-oriented-architecture-a-software-engineering-inspired-shape-grammar-for-d]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0891__integer-based-pattern-synthesis-for-asymmetric-multi-reflection-ris]]