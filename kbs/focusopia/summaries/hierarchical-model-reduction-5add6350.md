---
source_original_title: "From Noisy Data to Hierarchical Control: A Model-Order-Reduction Framework"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "hierarchical-model-reduction-5add6350"
source_nickname: "Hierarchical Model Reduction"
doc_type: short
full_text: sources/hierarchical-model-reduction-5add6350.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2248
focusopia_cluster_tags:
  - focusopia/cluster/penalty-methods-2248
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/data-driven-control-1622
  - focusopia/cluster/tree-automata-1979
  - focusopia/cluster/penalty-methods-2248
---

# Hierarchical Model Reduction

## Overview
This paper proposes a **direct data-driven framework** for building **reduced-order models (ROMs)** of discrete-time linear systems when the true dynamics are unknown and measurements are noisy. Instead of identifying the full system first, the method uses noise-corrupted input-state data from a single trajectory to construct a ROM, a formal relation between the ROM and the original system, and an interface function that lifts controllers from the ROM back to the original system.

## Core idea
The framework combines three ingredients:

- **Reduced-order modeling**: construct a simpler surrogate system that is easier to control.
- **Simulation functions (SFs)**: certify that the ROM tracks the original system with a quantitative trajectory mismatch bound.
- **Interface functions**: refine a controller designed on the ROM so it can be applied to the original system.

This creates a **hierarchical control pipeline**: synthesize on the ROM, then refine to the plant.

## Main contribution
The paper shows that it is possible to synthesize controllers **without explicitly identifying the unknown dynamics**, using only noisy data from the system. The authors derive **data-dependent conditions** formulated as a **semidefinite program (SDP)** that jointly construct:

- the reduced-order model,
- the simulation function,
- and the interface function.

This makes the approach computationally tractable while preserving formal guarantees.

## Why it matters
The method is notable because it supports control design under realistic constraints:

- unknown system matrices,
- process disturbances,
- noisy measurements,
- and limited data from a single trajectory.

The formal SF-based mismatch bound gives a principled way to reason about approximation error between the ROM and the original system, which is important for safety- and specification-driven control.

## Findings
In the case study, the authors demonstrate that:

- controllers synthesized on the ROM can be successfully refined to the original system,
- and the resulting closed-loop behavior can satisfy **complex specifications beyond stability**.

This suggests the framework is useful for broader specification control, not just basic stabilization.

## Key concepts
- [[concepts/model-order-reduction]]
- [[concepts/data-driven-control]]
- [[concepts/simulation-functions]]
- [[concepts/semidefinite-programming]]
- [[concepts/robust-control]]
- [[concepts/hierarchical-control]]

## Takeaway
The paper offers a formal, optimization-based route from noisy data to controller synthesis by combining ROM construction, simulation-function certification, and interface-based refinement into one data-driven pipeline.

## Related Concepts
- [[concepts/formal_specification_synthesis]]
- [[concepts/underapproximate-specifications]]
