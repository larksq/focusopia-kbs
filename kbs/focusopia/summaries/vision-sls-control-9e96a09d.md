---
source_original_title: "VISION-SLS: Safe Perception-Based Control from Learned Visual Representations via System Level Synthesis"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "vision-sls-control-9e96a09d"
source_nickname: "VISION-SLS Control"
doc_type: short
full_text: sources/vision-sls-control-9e96a09d.md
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

# VISION-SLS Control

## Summary
VISION-SLS proposes a safe perception-based control framework for high-dimensional visuomotor tasks. The key idea is to combine **learned visual abstractions** with **System Level Synthesis (SLS)** so that a controller can operate directly from high-resolution RGB images while still providing robust constraint satisfaction guarantees under uncertainty.

## Main contribution
The paper addresses the challenge of controlling partially observable nonlinear systems from images without sacrificing safety. It introduces:

1. a **learned low-dimensional observation map** built from pretrained visual features, with **state-dependent error bounds**; and
2. a **causal affine time-varying output-feedback policy** optimized using [[concepts/system-level-synthesis|System Level Synthesis]].

Together, these pieces make it possible to solve safe output-feedback control problems at scale, even when dynamics are nonlinear, observations are noisy, and the state is only partially observed.

## Method
The approach has three central ingredients:

- **Perception layer**: a learned mapping from images into a compact latent state representation.
- **Uncertainty calibration**: empirical error bounds that quantify how much the learned representation can deviate from true state information.
- **Control layer**: a causal affine time-varying policy synthesized through [[concepts/system-level-synthesis|SLS]] to satisfy constraints despite uncertainty.

To solve the resulting nonconvex optimization problem efficiently, the authors develop a scalable solver based on:

- [[concepts/sequential-convex-programming|sequential convex programming]]
- efficient Riccati recursions

This allows the method to remain computationally practical while preserving safety-oriented structure.

## Results
The method is evaluated on several challenging settings:

- a **4D car** task
- a **10D quadrotor** task
- a **59D humanoid** task with partial observability
- a **real hardware ground vehicle** controlled from onboard images

Across these experiments, VISION-SLS shows:

- safe, information-gathering behavior that reduces uncertainty
- strong empirical constraint satisfaction
- improved safety rate and solve times compared with baselines
- successful deployment on hardware

## Why it matters
The paper shows that safe control from pixels can be made practical when [[concepts/learned-visual-abstractions|learned visual abstractions]] are paired with a solver that respects control-theoretic structure. It is relevant to broader work on learned representations for structured reasoning because it demonstrates how abstraction, calibration, and constrained optimization can be integrated into a scalable decision-making pipeline.

## Key ideas to connect
- [[concepts/learned-visual-abstractions]]
- [[concepts/system-level-synthesis]]
- [[concepts/sequential-convex-programming]]
- [[concepts/safe-perception-based-control]]
- [[concepts/uncertainty-calibration]]

## Source details
- Authors: Antoine P. Leeman, Shuyu Zhan, Melanie N. Zeilinger, Glen Chou
- Venue: arXiv
- Published: 2026-04-27
- Code: https://github.com/trustworthyrobotics/VISION-SLS

## Relation to topic
Although this paper is not about symbolic reasoning or ARC-style problem solving directly, it fits the broader theme of **compositional system design**: learned representations are combined with structured optimization to produce reliable behavior under uncertainty.

## Related Concepts
- [[concepts/abstraction-based-control-synthesis]]
- [[concepts/belief-space-control]]
- [[concepts/certificate-based-control]]
- [[concepts/hybrid-symbolic-numeric-methods]]
- [[concepts/data-driven-control]]
- [[concepts/parametric-robust-optimization]]
- [[concepts/reachability-analysis]]
- [[concepts/world-model-planning]]
- [[concepts/symbolic-neural-hybrids]]
