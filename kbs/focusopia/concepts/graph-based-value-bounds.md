---
sources: [summaries/path-complete-control-ec79686d.md]
brief: Graph-structured upper bounds for value functions in switched systems.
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

# Graph-Based Value-Function Bounds

## Concept
Graph-based value-function bounds use a directed graph to organize multiple candidate value functions and the inequalities they must satisfy, producing **tractable upper bounds** on otherwise intractable dynamic programming problems. Instead of enumerating all possible system trajectories or switching sequences, the method encodes the recursion structure into a graph and solves a convex optimization problem over a set of function parameters.

## Why this matters
For systems with many possible future mode sequences, exact value-function computation can become exponential in time. Graph-based bounds provide a way to preserve the essential structure of the optimal control problem while replacing exact search with a **sound approximation**. This makes them useful whenever the state-space dynamics are combinatorial or governed by many modes.

## Key mechanism
The core idea is to associate each node in a directed graph with a candidate function, often a **quadratic form**, and to use edges to enforce **dynamic programming inequalities** between these functions. The graph acts as a compact certificate that the collection of functions collectively upper-bounds the true value function.

In the source document, this is instantiated through a **path-complete graph** framework for discrete-time switched systems under arbitrary switching. The resulting formulation is:

- **convex**
- **sound**
- amenable to **LMI-based optimization** in the linear-quadratic case
- extensible to **controller synthesis** with affine inputs

## Core properties
### 1. Tractability
The graph reduces an exponential family of trajectories to a finite optimization problem.

### 2. Soundness
The computed function is guaranteed to upper-bound the true value function, so the approximation is certification-friendly.

### 3. Compositional structure
Multiple local function pieces can cooperate through graph edges, rather than requiring one global closed-form value function.

### 4. Approximation guarantees
The approach can provide bounds on how well the graph-based estimate approximates the true value function.

### 5. Asymptotic non-conservativeness
With suitable graph constructions, the approximation can become arbitrarily tight in the limit.

## Relationship to the source document
The paper [[summaries/path-complete-control-ec79686d]] develops this idea for **switched systems with exogenous switching**. It shows how **path-complete graphs** encode dynamic programming constraints and how this leads to practical upper bounds for optimal control and synthesis problems.

## Related concepts
- [[concepts/compositional-reasoning]] — combining multiple pieces of structure into one certified whole
- [[concepts/symbolic-reasoning]] — representing constraints explicitly and manipulating them algebraically
- [[concepts/abstraction-learning]] — learning or constructing useful intermediate representations
- [[concepts/convex-relaxation]] — replacing hard optimization with a tractable convex problem
- [[concepts/optimal-control]] — planning actions to minimize long-run cost
- [[concepts/path-complete-graphs]] — graph certificates that cover all relevant trajectories

## Takeaway
Graph-based value-function bounds provide a principled bridge between **combinatorial control problems** and **tractable certified optimization**. By encoding dynamic programming structure in a graph, they turn intractable exact reasoning into scalable upper-bound computation.