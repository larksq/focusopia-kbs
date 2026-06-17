---
doc_type: source
venue: ICRA 2026
paper_index: 339
---

# 0339. LEGO: Latent-Space Exploration for Geometry-Aware Optimization of Humanoid Kinematic Design

## Provenance

- arXiv: http://arxiv.org/abs/2604.08636v1
- PDF: https://arxiv.org/pdf/2604.08636v1
- Authors: Jihwan Yoon, Taemoon Jeong, Jeongeun Park, Chanwoo Kim, Jaewoon Kwon, Yonghyeon Lee, Kyungjae Lee, Sungjoon Choi
- Local PDF: not downloaded

## Linked summary

- [[summaries/0339 - LEGO - Latent-Space Exploration for Geometry-Aware Optimization of Humanoid Kinematic Design]]

## Concepts

- [[concepts/action-space|Action Space]]
- [[concepts/aware-motion|Aware Motion]]
- [[concepts/geometry-aware|Geometry Aware]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]

## Abstract

Designing robot morphologies and kinematics has traditionally relied on human intuition, with little
systematic foundation. Motion-design co-optimization offers a promising path toward automation, but
two major challenges remain: (i) the vast, unstructured design space and (ii) the difficulty of
constructing task-specific loss functions. We propose a new paradigm that minimizes human
involvement by (i) learning the design search space from existing mechanical designs, rather than
hand-crafting it, and (ii) defining the loss directly from human motion data via motion retargeting
and Procrustes analysis. Using screw-theory-based joint axis representation and isometric manifold
learning, we construct a compact, geometry-preserving latent space of humanoid upper body designs in
which optimization is tractable. We then solve design optimization in this latent space using
gradient-free optimization. Our approach establishes a principled framework for data-driven robot
design and demonstrates that leveraging existing designs and human motion can effectively guide the
automated discovery of novel robot design.

