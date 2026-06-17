---
sources: [summaries/graph-measure-barycenters-b3bed355.md]
brief: Optimal transport methods adapted to graph-supported probability measures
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

# Optimal Transport on Graphs

**Optimal transport on graphs** studies how to compare, move, and average probability measures whose support lies on a graph rather than in a continuous Euclidean space. It adapts the geometry of optimal transport to discrete or graph-structured domains, where paths, distances, and flow constraints are determined by the graph topology.

This concept is central to [[summaries/graph-measure-barycenters-b3bed355]], which develops a barycenter computation framework for measures supported on graphs using a dynamic optimal transport formulation.

## Core idea

In classical optimal transport, probability measures are compared through the cost of moving mass between points in a geometric space. On graphs, the same idea must account for the fact that mass can only travel along edges, and the resulting geometry may become degenerate or less directly amenable to standard continuous methods.

The graph setting therefore requires specialized formulations that encode:

- the graph topology,
- transport costs along graph paths,
- discrete or combinatorial constraints,
- and numerical approximations of transport geodesics.

## What the source document contributes

The linked paper proposes a **dynamic formulation** of optimal transport on graphs to support barycenter computation. Key elements include:

- a **Riemannian structure on the probability simplex** induced by the transport dynamics,
- numerical approximation of the **exponential map** and its inverse,
- estimation of geodesic curves between measures,
- and **intrinsic gradient descent** for synthesizing barycenters.

This makes optimal transport on graphs not just a distance metric, but a full **geometric optimization framework** for measure synthesis and analysis.

## Why graphs matter

Graphs are useful when the support domain is inherently relational or discrete, such as:

- networked data,
- spatial discretizations,
- molecule or molecule-like structures,
- image grids,
- and abstract state spaces.

In these settings, graph-based transport can provide a more faithful notion of similarity than unconstrained Euclidean methods.

## Static vs. dynamic formulations

A major distinction in this area is between **static** and **dynamic** optimal transport:

- **Static formulations** solve transport as a global coupling problem between source and target measures.
- **Dynamic formulations** model transport as flow over time, often yielding a continuity-equation perspective and a richer geometry.

The source document compares a dynamic approach against a static one with entropic regularization, where graph structure is encoded using graph distances.

## Key operations enabled by this concept

Optimal transport on graphs supports several higher-level tasks:

- **distance computation** between graph-supported measures,
- **barycenter synthesis** from multiple reference measures,
- **dictionary-based representation** of a target measure,
- and **geometric interpolation** between distributions.

These operations are especially useful when the goal is to reason about structure rather than raw coordinates.

## Related concepts

- [[concepts/optimal-transport]]
- [[concepts/probability-simplex]]
- [[concepts/geometric-optimization]]
- [[concepts/intrinsic-gradient-descent]]
- [[concepts/graph-structured-representation]]

## Connection to the source summary

The source paper shows that graph-based optimal transport can be used to build a coherent framework for barycenters and measure analysis on graphs, especially when classical transport geometry becomes degenerate. Its main contribution is to demonstrate that dynamic transport geometry on the simplex can serve as a practical computational tool for structured probability measures.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0385__data-driven-robust-optimization-for-energy-aware-safe-motion-planning-of-electri]]