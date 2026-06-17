---
sources: [summaries/s2n-bignum-bench-1e1dda46.md, summaries/structural-eda-verification-de8928f9.md]
brief: Synthesis guided by a checker that accepts only valid candidates.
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

# Verifier-Guided Synthesis

Verifier-guided synthesis is a generation strategy in which a model proposes candidate programs, proofs, or plans while an explicit verifier checks whether the output satisfies structural or semantic constraints before it is accepted. The verifier is not just a final test; it shapes search, filters invalid candidates, and provides repair signals during synthesis.

## Core idea

Many synthesis systems generate first and validate later, relying on execution failures, tests, or post-hoc debugging to expose mistakes. Verifier-guided synthesis moves part of that validation earlier in the pipeline. The model searches within the space of verifier-acceptable outputs, so correctness constraints become part of the generation process rather than an afterthought.

This usually includes:

- constraint checking during generation
- ranking candidates by structural validity
- rejecting outputs that violate required invariants
- diagnosis-driven repair when a verifier reports an error
- iterative refinement using verifier feedback

## What the verifier can check

The verifier may be a:

- theorem prover
- type checker
- symbolic constraint checker
- simulator with formalized invariants
- domain-specific structural validator

In proof-oriented settings, the verifier can be a proof assistant that accepts only scripts that establish the target theorem. In program-generation settings, it can ensure that dependencies, interfaces, and execution contracts are respected.

## How it works in the source documents

The document [[summaries/structural-eda-verification-de8928f9]] applies verifier-guided synthesis to EDA code generation. There, each task is represented as a **structural dependency graph** that serves as an execution contract. The pipeline combines:

- graph-conditioned retrieval to fetch relevant context
- constrained generation to keep outputs structurally aligned
- pre-execution verification to catch dependency violations early
- diagnosis-driven repair to fix detected issues
- trajectory-level reflection for longer multi-step tasks

A newer example comes from [[summaries/s2n-bignum-bench-1e1dda46]], which turns verified cryptographic assembly into a benchmark for proof synthesis. In that setting, the model must generate a proof script that is accepted by **HOL Light** within a fixed timeout. The verifier is the proof assistant itself: only proof scripts that formally check count as successful outputs.

That benchmark shows verifier-guided synthesis in a more stringent form:

- the target is low-level, industrial code rather than synthetic puzzles
- success is defined by machine-checkable proof acceptance
- the verifier enforces exact reasoning about a formal specification
- the system evaluates whether LLMs can synthesize proofs beyond competition mathematics

## Why it matters

Verifier-guided synthesis is especially useful when the main challenge is not surface syntax but hidden **structural constraints** or exact **formal correctness**. It is relevant in domains such as:

- [[concepts/eda-code-generation]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/llm-hybrid-reasoning]]
- [[concepts/formal-verification]]
- [[concepts/theorem-proving-benchmarks]]
- [[concepts/proof-synthesis]]
- [[concepts/low-level-code-reasoning]]

The approach can improve reliability and efficiency by reducing wasted execution attempts and shifting correction earlier in the pipeline. It also gives a crisp success criterion: the output must pass the verifier, not merely look plausible.

## Related patterns

Verifier-guided synthesis often overlaps with:

- [[concepts/structural-dependency-graph]]
- [[concepts/diagnosis-driven-repair]]
- [[concepts/tool-in-the-loop-debugging]]
- [[concepts/uncertainty-aware-filtering]]
- [[concepts/trajectory-level-reflection]]
- [[concepts/neurosymbolic-reasoning]]

## Summary

Verifier-guided synthesis is a strategy for making generated programs, proofs, or plans more reliable by checking structural correctness before acceptance and using verifier feedback to guide search, filtering, and repair.