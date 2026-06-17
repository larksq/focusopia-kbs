---
doc_type: source
venue: ICRA 2026
paper_index: 924
---

# 0924. Connectivity-Aware Representations for Constrained Motion Planning Via Multi-Scale Contrastive Learning

## Provenance

- arXiv: http://arxiv.org/abs/2603.25298v1
- PDF: https://arxiv.org/pdf/2603.25298v1
- Authors: Suhyun Jeon, Yumin Lim, Woo-Jeong Baek, Hyeonseo Kim, Suhan Park, Jaeheung Park
- Local PDF: not downloaded

## Linked summary

- [[summaries/0924 - Connectivity-Aware Representations for Constrained Motion Planning Via Multi-Scale Contrastive Learning]]

## Concepts

- [[concepts/aware-motion|Aware Motion]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/planning-that|Planning That]]
- [[concepts/task-planning|Task Planning]]

## Abstract

The objective of constrained motion planning is to connect start and goal configurations while
satisfying task-specific constraints. Motion planning becomes inefficient or infeasible when the
configurations lie in disconnected regions, known as essentially mutually disconnected (EMD)
components. Constraints further restrict feasible space to a lower-dimensional submanifold, while
redundancy introduces additional complexity because a single end-effector pose admits infinitely
many inverse kinematic solutions that may form discrete self-motion manifolds. This paper addresses
these challenges by learning a connectivity-aware representation for selecting start and goal
configurations prior to planning. Joint configurations are embedded into a latent space through
multi-scale manifold learning across neighborhood ranges from local to global, and clustering
generates pseudo-labels that supervise a contrastive learning framework. The proposed framework
provides a connectivity-aware measure that biases the selection of start and goal configurations in
connected regions, avoiding EMDs and yielding higher success rates with reduced planning time.
Experiments on various manipulation tasks showed that our method achieves 1.9 times higher success
rates and reduces the planning time by a factor of 0.43 compared to baselines.

