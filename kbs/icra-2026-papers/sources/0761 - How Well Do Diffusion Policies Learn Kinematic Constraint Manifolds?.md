---
doc_type: source
venue: ICRA 2026
paper_index: 761
---

# 0761. How Well Do Diffusion Policies Learn Kinematic Constraint Manifolds?

## Provenance

- arXiv: http://arxiv.org/abs/2510.01404v1
- PDF: https://arxiv.org/pdf/2510.01404v1
- Authors: Lexi Foland, Thomas Cohn, Adam Wei, Nicholas Pfaff, Boyuan Chen, Russ Tedrake
- Local PDF: not downloaded

## Linked summary

- [[summaries/0761 - How Well Do Diffusion Policies Learn Kinematic Constraint Manifolds?]]

## Concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/have-shown|Have Shown]]
- [[concepts/robot-policies|Robot Policies]]

## Abstract

Diffusion policies have shown impressive results in robot imitation learning, even for tasks that
require satisfaction of kinematic equality constraints. However, task performance alone is not a
reliable indicator of the policy's ability to precisely learn constraints in the training data. To
investigate, we analyze how well diffusion policies discover these manifolds with a case study on a
bimanual pick-and-place task that encourages fulfillment of a kinematic constraint for success. We
study how three factors affect trained policies: dataset size, dataset quality, and manifold
curvature. Our experiments show diffusion policies learn a coarse approximation of the constraint
manifold with learning affected negatively by decreases in both dataset size and quality. On the
other hand, the curvature of the constraint manifold showed inconclusive correlations with both
constraint satisfaction and task success. A hardware evaluation verifies the applicability of our
results in the real world. Project website with additional results and visuals:
https://diffusion-learns-kinematic.github.io

