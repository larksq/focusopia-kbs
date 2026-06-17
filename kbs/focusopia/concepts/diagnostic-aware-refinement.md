---
sources: [summaries/haskell-evariste-5e2a475f.md, summaries/dual-consistency-graphics-synthesis-62b1a222.md, summaries/su-2-matrix-model-de80819e.md, summaries/hintpilot-compiler-hints-1a66add8.md, summaries/vericoding-verifier-dfad5206.md]
brief: Refinement guided by failures or diagnostics to repair only the broken part.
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

# Diagnostic-Aware Refinement

## Overview
Diagnostic-aware refinement is a synthesis strategy in which a system does not simply regenerate an output after failure. Instead, it uses failure signals from checks, tests, proofs, runtime diagnostics, profiling feedback, symmetry-violation detectors, or static language analysis to make targeted repairs to the part that caused the problem. The goal is to improve the reliability of generated artifacts by preserving correct structure while fixing only the broken pieces.

This concept appears in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0052__refinestat-efficient-exploration-for-probabilistic-program-synthesis]], where RefineStat applies diagnostic-aware refinement to probabilistic program synthesis. When reliability checks fail, the system resamples the prior or likelihood components instead of blindly redoing the whole program.

A broader version of the same idea appears in [[summaries/vericoding-verifier-dfad5206]], where LeetProof uses a multi-modal verifier to validate specifications, decompose synthesis with verification conditions, and delegate remaining proof obligations to specialized Lean provers. In that setting, diagnostics are not only about runtime failures; they also include specification validation and proof obligations that reveal where the synthesis workflow should be repaired.

The same pattern also shows up in compiler optimization. In [[summaries/hintpilot-compiler-hints-1a66add8]], HintPilot uses retrieval over compiler documentation plus profiling-guided iterative refinement to synthesize compiler hints. Here, the failure signal is not a theorem prover or unit test, but performance and correctness feedback from execution. The system repairs hint selection rather than rewriting source code directly, which makes the optimization loop more targeted and semantics-preserving.

The pattern extends beyond classical program synthesis into [[concepts/quantum-simulation]] as well. In [[summaries/su-2-matrix-model-de80819e]], the authors decompose simulation error into **Hilbert space truncation**, **Trotterization**, and **hardware noise**, then use mitigation strategies such as **post-selection** for gauge-symmetry violations and **zero-noise extrapolation**. This is not synthesis in the usual code-generation sense, but it is the same refinement logic: identify which component is failing, preserve the parts that are still valid, and repair or filter only the unreliable contribution. The experiment also highlights that diagnostic signals can come from physically meaningful observables such as the **Loschmidt echo** and from symmetry checks in the Fock basis.

SimStep adds a complementary view from end-user programming and human-AI co-creation. In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0451__simstep-chain-of-abstractions-for-incremental-specification-and-debugging-of-ai-]], the Chain-of-Abstractions framework decomposes simulation authoring into intermediate, task-aligned representations: **Concept Graph**, **Scenario Graph**, **Learning Goal Graph**, and **UI Interaction Graph**. Its inverse correction process surfaces the model's in-filled assumptions so users can revise the mistaken parts without editing code. This is diagnostic-aware refinement at the specification level: the system identifies where the generated simulation diverges from intent, exposes the relevant abstraction, and supports targeted repair while preserving the rest of the authoring state.

A related but more infrastructure-oriented example appears in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0704__statically-contextualizing-large-language-models-with-typed-holes]]. There, the Hazel Language Server exposes **type**, **binding**, and **typed-hole context** to an LLM so that completions are grounded in static structure rather than only nearby tokens. The model can iteratively refine its output using further dialog with the language server, and the resulting prompt is informed by codebase-wide context that is semantically relevant even when it is not lexically local. This shows that diagnostic-aware refinement is not limited to post-failure repair: static analysis itself can serve as a diagnostic source that shapes generation before a candidate is even completed.

## Core idea
Diagnostic-aware refinement combines two steps:

1. **Detect a failure or constraint issue** using a validator, checker, theorem prover, runtime diagnostic, profiler, symmetry constraint, language server, or domain-specific reliability test.
2. **Repair the relevant part** of the candidate solution based on the signal.

This makes refinement more efficient than unconstrained regeneration because the model can keep valid substructures and only correct the component associated with the error.

In practice, the diagnostic may come from different stages of the synthesis or simulation pipeline:
- invalid syntax or type errors,
- semantic or statistical constraint violations,
- failing tests or property-based checks,
- incomplete or unproven verification conditions,
- profiling evidence that a candidate is correct but under-optimized,
- symmetry violations in a physics model,
- mismatches between a generated specification and the intended task,
- inconsistencies exposed by intermediate abstraction graphs in a human-AI authoring workflow,
- or static information from a language server about types, bindings, and hole context.

## In RefineStat
In the RefineStat workflow, diagnostic-aware refinement is used to improve probabilistic program synthesis:

- The system first enforces **semantic constraints** so synthesized programs have valid distributions and well-formed parameters.
- If a reliability check fails, it uses diagnostics to decide what to resample.
- The repair is focused on the **prior** or **likelihood** component, which are common failure points in probabilistic models.

This reflects a debugging-like process: identify the source of the defect, then repair that specific region of the program.

## In certified synthesis with a multi-modal verifier
The LeetProof pipeline extends the same refinement logic to certified program synthesis.

Instead of treating verification as a single all-or-nothing step, it uses multiple diagnostic modalities:
- **property-based testing** to validate whether a synthesized specification is plausible before code generation,
- **verification conditions** to break the task into smaller obligations,
- and **Lean-focused AI provers** to finish residual proof work.

This makes refinement more structured than ordinary repair loops. The system can detect whether the issue lies in the specification, the decomposition, or the remaining proof obligations, and then apply the appropriate fix. In that sense, diagnostic-aware refinement becomes a bridge between synthesis and formal verification ([[concepts/formal-verification]]), not just a post-hoc debugging technique.

## In compiler hint synthesis
HintPilot broadens the concept beyond explicit correctness checks into performance-aware optimization.

Rather than generating optimized source code directly, HintPilot synthesizes **compiler hints** and annotations that guide the compiler. Its repair loop uses:
- **retrieval-augmented synthesis** over compiler documentation to ground hint generation,
- **profiling-guided iterative refinement** to react to measured performance,
- and correctness preservation as a hard constraint.

This is a useful instance of diagnostic-aware refinement because the system does not replace the entire optimization strategy after a weak result. Instead, it adjusts the hinting strategy based on diagnostic evidence from compilation and profiling. The broken part is the optimization choice, not the underlying program semantics.

This also connects the concept to [[concepts/hybrid-llm-systems]] and [[concepts/symbolic-reasoning]]: the LLM proposes candidate guidance, while the compiler and profiler provide structured feedback that narrows what should be repaired.

## In quantum simulation and gauge-constrained physics
The SU(2) matrix-model study shows that diagnostic-aware refinement is useful even when the object being repaired is not a program but a **simulation pipeline**.

In that work, the authors isolate three failure sources:
- **Hilbert space truncation**: an approximation issue from finite representation,
- **Trotterization**: an algorithmic discretization error,
- **hardware noise**: physical device error on the trapped-ion system.

They then apply targeted mitigation:
- a **post-selection scheme** that discards gauge-symmetry violations,
- and **zero-noise extrapolation** to reduce hardware-induced error.

This mirrors the core diagnostic-aware pattern: use the observed failure mode to repair only the contribution responsible for the defect. The approach is especially natural in gauge theories, where symmetry constraints provide a strong diagnostic signal. However, the paper also shows the limits of the strategy: these repairs help at small scale but do not yet scale well to larger models, reinforcing the need for deeper compilation, improved unitary synthesis, and stronger runtime error handling.

## In incremental specification and debugging of AI-generated simulations
SimStep highlights a more human-centered version of diagnostic-aware refinement.

Instead of relying on code-level traces alone, the system exposes a chain of abstractions that let users inspect and revise the synthesis process at several levels:
- **Concept Graph** for domain meaning,
- **Scenario Graph** for situation structure,
- **Learning Goal Graph** for pedagogical intent,
- **UI Interaction Graph** for interactive behavior.

These intermediate representations act like diagnostics for intent alignment. When a generated simulation is wrong or ambiguous, the inverse correction workflow surfaces the model's assumptions and lets the author repair the specific abstraction that caused the mismatch. This preserves the user's broader design while localizing edits to the problematic layer.

That makes SimStep an important example of diagnostic-aware refinement outside formal synthesis or optimization. The same logic applies, but the diagnostic signal is an interpretability artifact rather than a failing test suite or proof obligation.

## In static contextualization for LLM code completion
The Hazel typed-hole workflow shows that diagnostics need not wait for failure; they can proactively shape the search space for generation.

The Hazel Language Server provides:
- the **type** of the hole,
- the **typing context** around the hole,
- and **binding structure** that remains available even when the program contains errors.

This lets the system prompt the LLM with semantically meaningful context that may live in another file or elsewhere in the codebase, but is still relevant to the developer's goal. The generated completion is then refined through dialogue with the language server, which can continue to expose static context after the first candidate is produced.

This is a strong example of diagnostic-aware refinement because the diagnostic is not just a checker that rejects output. It is an IDE-integrated source of structured facts that helps the generator avoid hallucinated or broken completions in the first place. The paper's ChatLSP proposal generalizes this idea into a conservative Language Server Protocol extension for AI systems that want access to static context during prompt construction.

## Why it matters
Diagnostic-aware refinement is useful when generated outputs have strong internal structure and partial correctness is valuable. It can:

- reduce wasted regeneration effort,
- preserve valid substructures,
- improve success rates under hard constraints,
- make smaller models more competitive in [[concepts/program-synthesis]] tasks,
- support more reliable interactions between synthesis and verification,
- and enable performance-oriented repair loops that stay semantics-preserving.

It is especially relevant to domains where correctness depends on both syntax and semantics, such as [[concepts/symbolic-reasoning]], [[concepts/probabilistic-program-synthesis]], [[concepts/certified-program-synthesis]], [[concepts/quantum-simulation]], and other constrained code-generation settings.

Static diagnostics from tools like language servers expand this idea further: they can improve generation before failures occur, not just after, and they make context-aware synthesis possible across files, modules, and abstraction boundaries.

## Relation to related approaches
Diagnostic-aware refinement sits between blind regeneration and fully manual debugging. Compared with those alternatives, it:

- is more selective than restarting from scratch,
- is more automated than human-guided repair,
- and is more dependable when paired with strong validators, profilers, provers, symmetry checks, or intermediate abstraction graphs.

It is also closely related to [[concepts/search-with-constraints]], because the diagnostic can reshape the search space by ruling out invalid regions. In hybrid systems, it often works alongside [[concepts/llm-hybrid-program-synthesis]] and [[concepts/llm-assisted-proof-search]], where language models propose candidates and external checks determine how those candidates should be refined.

In compiler settings, the same pattern can appear as [[concepts/optimization-with-feedback]]: a candidate may already be correct, but diagnostics reveal how to improve a specific optimization decision without disturbing program meaning.

In physics-oriented workflows, the analogous idea is symmetry-preserving mitigation: diagnostics such as gauge-violation checks help decide whether to discard, extrapolate, or rescale a candidate result. That makes the concept relevant to [[concepts/quantum-error-mitigation]] and to broader workflows that use observables as repair signals.

In authoring systems like SimStep, the diagnostic is an abstraction-level mismatch rather than a low-level runtime failure. That suggests a broader family of [[concepts/intermediate-representations]] and [[concepts/human-ai-co-creation]] workflows where repair happens through user-legible checkpoints instead of direct code edits.

In IDE-integrated code generation like Hazel, the diagnostic is static structure from the language server. That broadens the concept toward [[concepts/static-context]] and [[concepts/ide-integration]], where the system improves completions by grounding them in types, bindings, and hole context rather than only token adjacency.

## Related ideas
- [[concepts/probabilistic-program-synthesis]] — generating probabilistic models under structural and statistical constraints
- [[concepts/symbolic-reasoning]] — using explicit rules and structure to guide solution search
- [[concepts/search-with-constraints]] — narrowing exploration with validity conditions
- [[concepts/llm-hybrid-program-synthesis]] — combining model generation with external checks and repair
- [[concepts/certified-program-synthesis]] — synthesizing code together with specifications and proofs
- [[concepts/multi-modal-verification]] — combining testing, automated proof, and interactive proof in one workflow
- [[concepts/llm-assisted-proof-search]] — using language models to complete proof obligations
- [[concepts/hybrid-llm-systems]] — LLMs coupled to structured tools and feedback loops
- [[concepts/optimization-with-feedback]] — iterative performance tuning driven by profiling or execution signals
- [[concepts/intermediate-representations]] — task-aligned checkpoints used to inspect and refine synthesis
- [[concepts/human-ai-co-creation]] — collaborative workflows where users and models iteratively shape outputs
- [[concepts/quantum-simulation]] — simulating physical dynamics on quantum hardware
- [[concepts/quantum-error-mitigation]] — reducing noise through filtering and extrapolation techniques
- [[concepts/static-context]] — static program information such as types and bindings used to guide generation
- [[concepts/ide-integration]] — tying generation to editor and language-server capabilities
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0052__refinestat-efficient-exploration-for-probabilistic-program-synthesis]] — source document describing the RefineStat framework
- [[summaries/vericoding-verifier-dfad5206]] — source document describing LeetProof and Velvet
- [[summaries/hintpilot-compiler-hints-1a66add8]] — source document describing HintPilot
- [[summaries/su-2-matrix-model-de80819e]] — source document showing diagnostic-aware refinement in quantum simulation
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0451__simstep-chain-of-abstractions-for-incremental-specification-and-debugging-of-ai-]] — source document showing abstraction-level debugging in AI-generated simulations
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0704__statically-contextualizing-large-language-models-with-typed-holes]] — source document showing static contextualization with typed holes and language-server diagnostics

## Takeaway
Diagnostic-aware refinement improves synthesis and simulation by turning failure signals into targeted repairs, making generated programs, proofs, optimization hints, and interactive simulations more reliable and easier to refine. The typed-hole workflow shows that the same logic can also work proactively: static diagnostics can guide LLMs toward better completions before a candidate fully fails.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0079__interactive-program-synthesis-for-modeling-collaborative-physical-activities-fro]]

See also: [[summaries/dual-consistency-graphics-synthesis-62b1a222]]

See also: [[summaries/haskell-evariste-5e2a475f]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0341__mahl-multi-agent-llm-guided-hierarchical-chiplet-design-with-adaptive-debugging]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0616__a-unified-model-for-the-origins-of-spongiform-degeneration-and-other-neuropathol]]