---
sources: [summaries/sinkhorn-system-level-synthesis-e383a2b8.md, summaries/stl-penalty-planning-ca91613b.md]
brief: An optimization method that updates variables in separable blocks.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2248
focusopia_cluster_tags:
  - focusopia/cluster/penalty-methods-2248
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/e-graphs-1621
  - focusopia/cluster/e-graphs-1949
  - focusopia/cluster/e-graphs-1980
  - focusopia/cluster/e-graphs-2219
  - focusopia/cluster/penalty-methods-2248
---

# Block-Coordinate Optimization

## Concept
Block-coordinate optimization is an optimization strategy that solves a large problem by updating **one block of variables at a time** rather than optimizing all variables jointly. Each block typically corresponds to a natural subsystem, agent, feature group, or parameter subset. This can make high-dimensional problems easier to scale, especially when the full objective is expensive to optimize directly.

## Core idea
Instead of taking one step in the full variable space, block-coordinate methods:
- partition variables into blocks,
- hold all but one block fixed,
- optimize or update the chosen block,
- cycle through blocks until convergence.

This structure can reduce memory use, simplify gradient computation, and exploit separability in the objective or constraints.

## Why it matters
Block-coordinate methods are useful when:
- the optimization problem is **high-dimensional**,
- the variables have a natural decomposition,
- joint updates are too costly,
- the problem benefits from distributed or agent-wise computation.

They are common in machine learning, distributed optimization, robotics, and constrained control.

## Relation to the source document
In [[summaries/stl-penalty-planning-ca91613b]], block-coordinate optimization is used to make **multi-agent Signal Temporal Logic (STL) planning** scalable. The paper proposes a **Block-Coordinate Gradient Descent (BCGD)** method where:
- each block corresponds to a single agent’s decision variables,
- the multi-agent planning objective is relaxed with a **penalty function**,
- inner-loop BCGD updates are run for a fixed penalty parameter,
- an outer loop increases the penalty to improve feasibility and robustness.

This is a strong example of block-coordinate optimization as a way to manage coupling in multi-agent systems while still making progress toward a globally constrained goal.

## Key properties
- **Scalability:** breaks a large problem into smaller subproblems.
- **Modularity:** allows per-block updates aligned with agents or components.
- **Convergence behavior:** under regularity assumptions, block-coordinate gradient methods can converge to stationary points.
- **Compatibility with penalties:** often paired with penalty methods to handle constraints indirectly.

## Related concepts
- [[concepts/multi-agent-planning]]
- [[concepts/temporal-logic-planning]]
- [[concepts/penalty-methods]]
- [[concepts/smooth-optimization]]
- [[concepts/distributed-optimization]]

## In the broader wiki
Block-coordinate optimization is a general computational pattern that often appears in problems where global coordination is hard but local structure is exploitable. In reasoning-heavy or constraint-heavy settings, it can serve as a bridge between exact formulations and practical scalable solvers.

See also: [[summaries/sinkhorn-system-level-synthesis-e383a2b8]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0669__convergence-of-iterative-quadratic-programming-for-robust-fixed-endpoint-transfe]]