---
source_original_title: "Over-Approximating Minimizer Sets of Constrained Convex Programs with Parametric Uncertainty via Reachability Analysis"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "constrained-convex-reachability-ccfc3f2b"
source_nickname: "Constrained Convex Reachability"
doc_type: short
full_text: sources/constrained-convex-reachability-ccfc3f2b.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/data-driven-control-1622
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2241
---

# Constrained Convex Reachability

This paper studies how to compute a certified outer approximation of the minimizer set of a **parameterized strongly convex optimization problem** whose objective depends on **bounded but unknown parameters**. The core idea is to reinterpret the **projected gradient descent (PGD)** iterations as an uncertain dynamical system and then analyze its **forward reachable sets** to bound where the optimizer can lie.

## Main contribution

The authors show that because PGD converges exponentially to the unique optimizer for each fixed parameter, the reachable sets of the PGD dynamics can serve as **over-approximations of the optimizer set**. This yields a certificate with an **explicit error bound** that shrinks exponentially with the iteration count.

## Key ideas

- **Parametric uncertainty as fixed-but-unknown cost parameters**
  - The cost function depends on parameters that are unknown but bounded.
  - For each fixed parameter choice, the optimization problem has a unique minimizer.

- **PGD as an uncertain dynamical system**
  - The sequence of PGD iterates is treated like a discrete-time system with uncertainty.
  - This reframing makes reachability tools applicable to optimization.

- **Reachability-based outer approximation**
  - Forward reachable sets of the PGD dynamics contain all possible iterates.
  - These sets therefore provide a certified superset of the true minimizer set.

- **Exponential convergence and explicit error bounds**
  - Strong convexity gives exponential convergence of PGD.
  - The resulting approximation tightens rapidly as the number of iterations increases.

- **Step-size optimization via system-level synthesis (SLS)**
  - The authors use [[concepts/system-level-synthesis]] ideas to tune the PGD step-size sequence.
  - This improves the quality of the reachable-set over-approximation.

## Findings

The method is reported to outperform existing baselines in approximating minimizer sets, especially when the decision space is high-dimensional and the conservativeness of the approximation matters. The result is a practical bridge between **optimization**, **robust control**, and **reachability analysis**.

## Why it matters

This work is relevant to reasoning systems because it shows how a complex solution set can be represented and certified through a dynamical-process view. That perspective connects naturally to broader themes in [[concepts/reachability-analysis]], [[concepts/convex-optimization]], and [[concepts/uncertainty-quantification]], especially when symbolic structure must be preserved under uncertainty.

## Related concepts

- [[concepts/reachability-analysis]]
- [[concepts/projected-gradient-descent]]
- [[concepts/convex-optimization]]
- [[concepts/system-level-synthesis]]
- [[concepts/uncertainty-quantification]]


## Related Concepts
- [[concepts/parametric-robust-optimization]]
- [[concepts/certificate-based-control]]
- [[concepts/hybrid-symbolic-numeric-methods]]
- [[concepts/offline-online-optimization]]
- [[concepts/data-driven-control]]
- [[concepts/solver-in-the-loop-training]]
- [[concepts/world-model-planning]]
- [[concepts/conformal-prediction-safety]]
