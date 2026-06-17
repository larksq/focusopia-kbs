---
source_original_title: "Linear Decision Tree Policies for Integer Linear Programs"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "linear-decision-tree-policies-319f0d18"
source_nickname: "Linear Decision Tree Policies"
doc_type: short
full_text: sources/linear-decision-tree-policies-319f0d18.md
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

# Linear Decision Tree Policies

## Overview
This paper studies **optimal decision policies** for integer linear programs (ILPs) with a **fixed feasible set** but **varying cost vectors**. The key idea is to represent these policies as **linear decision trees**: once synthesized offline for a given feasible set, the policy can answer future cost queries by executing a sequence of linear tests and returning an optimal solution.

## Main contribution
The authors show a theoretical guarantee that such a policy can exist with **polynomially many arithmetic operations in the worst case**. In addition to this complexity result, they propose a **practical synthesis framework** for constructing policies within a particular subclass of linear decision trees.

## Key ideas
- **Offline–online split**: expensive policy synthesis is done once, then repeated queries are answered quickly.
- **Linear decision trees**: branching structure driven by linear tests rather than full optimization from scratch.
- **Repeated-query acceleration**: the synthesized policy can retrieve optimal solutions **orders of magnitude faster** than classical and specialized solvers when the same feasible set is queried many times.
- **Complexity perspective on ILPs**: the work reframes integer linear programming through the lens of policy synthesis and symbolic decision procedures, connecting naturally to [[concepts/symbolic-reasoning]] and [[concepts/program-synthesis]].

## Findings
- There exists a policy that solves the queried ILP optimization problem in polynomial arithmetic complexity in the worst case.
- Practical synthesis can be time-intensive, but the upfront cost may be worthwhile when many cost vectors are evaluated over the same feasible set.
- The method is especially attractive as a **reuse-oriented optimization strategy** rather than a one-shot solver.

## Why it matters
This paper contributes a hybrid of **theory and systems design** for combinatorial optimization: it provides a complexity result, a concrete construction approach, and evidence that offline synthesis can pay off dramatically in repeated-use settings. That makes it relevant to broader themes in [[concepts/compositional-reasoning]] and learned or synthesized abstractions for hard search problems.

## Related themes
- [[concepts/offline-online-solving]]
- [[concepts/decision-trees]]
- [[concepts/optimization-policies]]
- [[concepts/abstraction-synthesis]]

## Source
- Authors: Théo Guyard, Cleber Oliveira, Maximilian Schiffer, Eduardo Uchoa, Thibaut Vidal
- arXiv: 2605.02582v1
- Published: 2026-05-04

## Related Concepts
- [[concepts/linear-decision-trees]]
- [[concepts/offline-online-optimization]]
- [[concepts/hybrid-symbolic-numeric-methods]]
- [[concepts/program-induction]]
- [[concepts/combinatorial-generalization]]
- [[concepts/solver-in-the-loop-training]]
- [[concepts/symbolic-neural-hybrids]]
