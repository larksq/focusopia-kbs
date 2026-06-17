---
source_original_title: "A Path-Complete Approach for Optimal Control of Switched Systems"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "path-complete-control-ec79686d"
source_nickname: "Path-Complete Control"
doc_type: short
full_text: sources/path-complete-control-ec79686d.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2242
focusopia_cluster_tags:
  - focusopia/cluster/look-ahead-2242
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/look-ahead-1617
  - focusopia/cluster/look-ahead-1946
  - focusopia/cluster/look-ahead-1976
  - focusopia/cluster/look-ahead-2221
  - focusopia/cluster/look-ahead-2242
---

# Path-Complete Control

## Overview
This paper studies how to approximate the value function of **discrete-time switched systems** under **arbitrary exogenous switching**. Because the number of possible mode sequences grows exponentially with time, exact dynamic programming becomes intractable. The main contribution is a **path-complete graph** framework that produces **computable upper bounds** on the value function while remaining convex and sound.

## Core idea
The approach represents multiple quadratic candidate functions with a **directed graph** whose edges encode dynamic programming inequalities. This graph structure turns the approximation problem into a tractable optimization program, and for switched linear systems with quadratic cost it leads to **LMI-based formulations**.

## Key contributions
- A new **path-complete** formulation for bounding the value function of switched systems.
- A graph-based encoding of **dynamic programming inequalities** using multiple quadratic functions.
- Tractable **convex** relaxations, especially **LMI** formulations for linear-quadratic settings.
- Computational complexity bounds for the resulting optimization problems.
- Approximation guarantees for the upper bounds.
- An asymptotic non-conservativeness result using graph-theoretic arguments.
- An extension from value-function estimation to **controller synthesis** for systems with affine control inputs.

## Findings and implications
The method provides a principled way to handle the combinatorial explosion caused by switching sequences. Instead of solving the exact optimal control problem, it constructs certified upper bounds that are easier to compute and still informative for control design. The graph-based structure is especially important because it connects symbolic representation, compositional constraints, and optimization in a way that may be useful for broader reasoning systems.

## Relation to broader themes
Although this paper is rooted in control theory, its reliance on **structured abstractions**, **graph-constrained composition**, and **tractable approximation** makes it relevant to themes around [[concepts/symbolic-reasoning]], [[concepts/compositional-reasoning]], and [[concepts/abstraction-learning]]. It also aligns with broader interest in building systems that scale reasoning by replacing exact search with structured, certificate-backed approximations.

## Summary
Overall, the paper introduces a graph-theoretic control framework that makes value-function approximation for switched systems computationally tractable, while preserving soundness and offering approximation guarantees.

## Related Concepts
- [[concepts/path-complete-graphs]]
- [[concepts/graph-based-value-bounds]]
- [[concepts/q-functions]]
- [[concepts/robust-optimization]]
- [[concepts/knowledge-integration]]
- [[concepts/safety-filters]]
- [[concepts/control-barrier-functions]]
- [[concepts/program-synthesis]]
- [[concepts/adaptive-systems]]
