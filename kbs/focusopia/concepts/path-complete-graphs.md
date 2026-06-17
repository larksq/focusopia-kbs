---
sources: [summaries/path-complete-control-ec79686d.md]
brief: Graph structures that encode dynamic-programming inequalities for verification and control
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

# Path-Complete Graphs

## Definition
Path-complete graphs are directed graph structures used to express families of inequalities that must hold along every admissible path. In control and verification, they provide a way to organize multiple candidate functions so that their relationships are checked through graph edges rather than by enumerating all possible system trajectories.

## Why they matter
Many dynamical systems problems become intractable because the number of possible mode sequences or state evolutions grows exponentially. Path-complete graphs help address this by turning a combinatorial search over trajectories into a structured set of constraints. The result is often a **convex**, **sound**, and computationally tractable relaxation.

## Core idea
A path-complete graph combines:
- **Nodes** representing candidate functions, often quadratic functions
- **Edges** representing transitions or inequalities between candidates
- **Path-completeness**, meaning every admissible sequence is covered by at least one graph path

This structure lets one encode dynamic programming-style constraints without explicitly unfolding every possible sequence.

## In the source document
In [[summaries/path-complete-control-ec79686d]], path-complete graphs are used to build **computable upper bounds** on the value function of discrete-time switched systems under arbitrary switching. The paper shows that:
- multiple quadratic functions can be combined through a directed graph,
- the graph encodes dynamic programming inequalities,
- the resulting optimization can be formulated with **LMIs** in the linear-quadratic case,
- the bounds come with approximation guarantees,
- and the method becomes asymptotically non-conservative under suitable graph-theoretic conditions.

## Related concepts
- [[concepts/symbolic-reasoning]] — structured representations that enforce constraints over reasoning paths
- [[concepts/compositional-reasoning]] — building solutions from smaller reusable components
- [[concepts/abstraction-learning]] — learning or selecting representations that make hard problems tractable
- [[concepts/dynamic-programming]] — the recursive inequality framework path-complete graphs generalize
- [[concepts/convex-relaxation]] — replacing an intractable exact problem with a solvable approximation
- [[concepts/LMIs]] — a common optimization form used in quadratic control bounds

## Takeaway
Path-complete graphs are a principled way to certify properties of complex switched systems by covering all relevant trajectories with a finite graph of structured inequalities.