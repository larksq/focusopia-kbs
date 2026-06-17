---
sources: [summaries/linear-decision-tree-policies-319f0d18.md]
brief: Decision trees that branch on linear tests to answer optimization queries.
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

# Linear Decision Trees

## Concept
A **linear decision tree** is a decision structure that uses **linear tests** at each branch to guide a search or prediction process. Instead of choosing among branches with arbitrary predicates, each internal node evaluates a linear expression or comparison, and the path taken determines the final output.

This concept is especially useful in optimization and symbolic reasoning settings where the same underlying structure is queried repeatedly under different inputs.

## Why it matters
Linear decision trees provide a way to **compile expensive reasoning into an offline artifact** that can be reused many times online. This makes them a natural fit for:
- repeated-query optimization,
- policy synthesis,
- symbolic control flow,
- and offline-online algorithm design.

In the related paper [[summaries/linear-decision-tree-policies-319f0d18]], linear decision trees are used to represent **optimal decision policies for integer linear programs** with a fixed feasible set and varying cost vectors.

## Key properties
- **Branching by linear inequalities**: each decision is made using a linear test.
- **Query-dependent traversal**: different inputs follow different paths through the tree.
- **Reusable policy structure**: once synthesized, the tree can answer future queries quickly.
- **Offline synthesis, online execution**: construction may be expensive, but evaluation can be very fast.

## Connection to integer linear programming
For integer linear programs, a linear decision tree can encode a policy that maps a cost vector to an optimal solution for a fixed feasible set. The cited paper shows that such a policy can exist with **polynomial arithmetic complexity in the worst case**, and that practical synthesis can yield large speedups for repeated queries.

## Relation to broader concepts
Linear decision trees sit at the intersection of:
- [[concepts/compositional-reasoning]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/offline-online-solving]]
- [[concepts/optimization-policies]]

They are also conceptually related to learned or synthesized abstractions that turn hard search problems into faster evaluation procedures.

## Example use case
A solver may spend significant time building a linear decision tree for a fixed optimization family. After that, each new cost vector can be answered by traversing the tree with a small number of linear checks instead of rerunning a full ILP solver.

## Summary
Linear decision trees are a compact, query-efficient representation for reasoning and optimization policies based on linear branching logic. Their main strength is turning repeated expensive computation into fast reuse of a synthesized structure.