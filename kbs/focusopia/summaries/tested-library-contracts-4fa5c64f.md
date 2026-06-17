---
source_original_title: "Verification Modulo Tested Library Contracts"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "tested-library-contracts-4fa5c64f"
source_nickname: "Tested Library Contracts"
doc_type: short
full_text: sources/tested-library-contracts-4fa5c64f.md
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

# Tested Library Contracts

## Overview
This paper studies how to verify client programs that rely on complex libraries by synthesizing library contracts that are both **strong enough for proof** and **consistent with testing**. The core idea is to move from opaque library behavior to learnable specifications that support [[concepts/program-synthesis]] and [[concepts/symbolic-reasoning]] in verification workflows.

## Main Contribution
The authors formulate **verification modulo tested library contracts**: instead of assuming fixed API specifications, the system synthesizes **modular contracts** for library methods used by a client program, then checks those contracts against a testing engine. If the contracts are too weak or too strong, the process iterates using counterexamples.

## Key Ideas
- **Modular contracts**: method-level specifications for library calls that are sufficient to prove the client correct.
- **Contextual contracts**: a new contract form that only needs to hold in the context of the specific client program, making inference easier than classical global contracts.
- **Counterexample-guided learning**: the synthesizer alternates between constraint solving and testing, refining contracts and invariants from failures.
- **Inductive invariants**: client correctness also depends on inferring invariants for the surrounding program, not just API contracts.
- **Generalizing CHC solvers**: the synthesis engine is built around constrained Horn clause solving.
- **ICE learning**: the implementation uses ICE-style learning algorithms to generalize from positive, negative, and implication counterexamples.

## Method
The framework combines three components:
1. a **constraint solver** to search for candidate contracts and invariants,
2. a **testing engine** to check whether the inferred contracts are realistic for the library implementation,
3. a **counterexample-guided loop** that keeps refining both until the client can be verified.

This joint reasoning over proof obligations and runtime testing is the central mechanism of the approach.

## Tooling and Results
The paper reports an implementation called **vmtlc**. The system is evaluated on benchmarks where client programs call large libraries, and the reported results suggest the approach is effective for this setting.

## Why It Matters
The work is relevant to [[concepts/compositional-reasoning]] because it helps verification scale across library boundaries. It also connects to [[concepts/abstraction-learning]]: instead of manually providing API specs, the system learns useful abstractions that can be tailored to the client context.

## Related Themes
This paper fits a broader line of work on:
- specification inference,
- test-guided program reasoning,
- contract synthesis,
- library-aware verification,
- and symbolic learning methods for program analysis.

## Takeaway
The paper shows that verification can be made more practical by **synthesizing contracts that are both provable and testable**, especially when using contextual specifications and counterexample-guided symbolic learning.

## Related Concepts
- [[concepts/contract-synthesis]]
- [[concepts/contextual-contracts]]
- [[concepts/counterexample-guided-learning]]
- [[concepts/llm-guided-symbolic-optimization]]
- [[concepts/representation_bottleneck]]
