---
sources: [summaries/gradient-descent-circuit-synthesis-714e9c41.md, summaries/graph-measure-barycenters-b3bed355.md]
brief: Optimization by moving along geometry-aware gradients on a manifold.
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

# Intrinsic Gradient Descent

Intrinsic gradient descent is an optimization method that updates parameters using gradients defined **within a curved geometric space** rather than in a flat Euclidean space. Instead of taking ordinary unconstrained steps, the method follows the natural geometry of the underlying manifold or simplex, making it especially useful when the objects being optimized are probability measures or other structured quantities.

## Core idea

The main distinction from standard gradient descent is that the update direction is computed with respect to an **intrinsic geometry**. In practice, this means:

- gradients are interpreted on the tangent space of the object’s state space,
- steps are moved back onto the manifold using a geometric map such as an exponential map,
- and the optimization respects constraints that are built into the space itself.

This makes intrinsic gradient descent a natural fit for problems where the parameter space is not Euclidean, such as the **probability simplex** or graph-supported measure spaces.

## In the source document

In [[summaries/graph-measure-barycenters-b3bed355]], intrinsic gradient descent is used to synthesize **barycenters of probability measures on graphs**. The paper frames this as an optimization problem on a Riemannian structure induced by a **dynamic optimal transport** formulation.

Key elements from that work include:

- gradients of a **variance functional** are computed using geodesic approximations between the current iterate and reference measures;
- updates are applied through a discretized **continuity equation**;
- the method relies on approximations to the **exponential map** and its inverse on the simplex;
- the goal is to compute barycenters in a graph-supported setting where classical optimal transport geometry can become degenerate.

In this context, intrinsic gradient descent is not just a numerical method; it is the mechanism that makes the geometry-aware barycenter synthesis possible.

## Why it matters

Intrinsic gradient descent is valuable when:

- the optimization domain is constrained or curved,
- the objective depends on geometry, not just coordinate values,
- and preserving the structure of the space is more important than taking naive steps.

For the paper’s graph-based measure problem, this gives a coherent framework for both **synthesis** and **analysis** of measures.

## Related concepts

- [[concepts/optimal-transport]]
- [[concepts/probability-simplex]]
- [[concepts/geodesic-computation]]
- [[concepts/geometric-optimization]]
- [[concepts/graph-supported-measures]]
- [[concepts/barycenter-computation]]

## Summary

Intrinsic gradient descent is geometry-aware optimization that updates parameters along the natural structure of a space. In the referenced paper, it is used to compute barycenters of graph-supported probability measures by combining geodesic estimation, Riemannian structure on the simplex, and transport-based updates.

See also: [[summaries/gradient-descent-circuit-synthesis-714e9c41]]