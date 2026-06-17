---
source_original_title: "Static and Dynamic Approaches to Computing Barycenters of Probability Measures on Graphs"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "graph-measure-barycenters-b3bed355"
source_nickname: "Graph Measure Barycenters"
doc_type: short
full_text: sources/graph-measure-barycenters-b3bed355.md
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

# Graph Measure Barycenters

This paper develops a framework for computing **barycenters of probability measures supported on graphs** by combining ideas from **optimal transport**, **Riemannian geometry on the probability simplex**, and **intrinsic gradient descent**.

## Key idea

The authors address a setting where classical optimal transport geometry becomes degenerate on graphs. To handle this, they build a **barycentric coding model** using a **dynamic formulation of optimal transport**, which induces a Riemannian structure on the simplex. This lets them define and compute barycenters in a way that is geometrically coherent for graph-supported measures.

## Main contributions

- A **dynamic-OT-based approach** for barycenter computation on graphs.
- Numerical approximation of the **exponential map** and its inverse for the simplex geometry.
- Use of **intrinsic gradient descent** to synthesize barycenters by following gradients of a variance functional.
- A method for **analysis of measures against a reference dictionary** via a quadratic program built from geodesic computations.
- A comparison with a **static entropic-regularization approach** that encodes graph structure through graph distances.

## Method summary

The method proceeds by:

1. Approximating geodesic curves between measures using prior action-minimization techniques.
2. Using those geodesics to estimate gradients of a variance objective.
3. Updating iterates through a discretized continuity equation on the probability simplex.
4. Solving a quadratic program to express a target measure in terms of a dictionary of references.

This makes barycenter synthesis and measure analysis part of a unified geometric pipeline.

## Findings

The paper reports numerical experiments validating the proposed approach and argues that **intrinsic gradient descent on the probability simplex** offers a coherent framework for working with measures on graphs. The dynamic formulation is presented as a principled alternative to static entropic methods in graph-based optimal transport.

## Relevance to broader themes

Although primarily about optimal transport and numerical geometry, the paper fits broader themes of **symbolic reasoning**, **structured search**, and **compositional representation learning** because it emphasizes:

- building a task-specific geometric representation,
- synthesizing higher-level objects from primitives,
- and using optimization over structured spaces to recover abstractions.

Related concept pages may include [[concepts/optimal-transport]], [[concepts/geometric-optimization]], [[concepts/probability-simplex]], [[concepts/gradient-descent]], and [[concepts/graph-structured-representation]].

## Why it matters

The paper shows how dynamic geometric methods can extend optimal transport beyond standard Euclidean settings, enabling practical barycenter computation and measure analysis on graphs where classical formulations are less effective.

## Related Concepts
- [[concepts/optimal-transport-on-graphs]]
- [[concepts/intrinsic-gradient-descent]]
