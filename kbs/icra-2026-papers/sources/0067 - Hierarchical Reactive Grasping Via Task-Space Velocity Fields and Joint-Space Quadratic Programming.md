---
doc_type: source
venue: ICRA 2026
paper_index: 67
---

# 0067. Hierarchical Reactive Grasping Via Task-Space Velocity Fields and Joint-Space Quadratic Programming

## Provenance

- arXiv: http://arxiv.org/abs/2509.01044v2
- PDF: https://arxiv.org/pdf/2509.01044v2
- Authors: Yonghyeon Lee, Tzu-Yuan Lin, Alexander Alexiev, Sangbae Kim
- Local PDF: not downloaded

## Linked summary

- [[summaries/0067 - Hierarchical Reactive Grasping Via Task-Space Velocity Fields and Joint-Space Quadratic Programming]]

## Concepts

- [[concepts/address-this|Address This]]
- [[concepts/collision-free|Collision Free]]
- [[concepts/dynamic-environments|Dynamic Environments]]
- [[concepts/task-planning|Task Planning]]

## Abstract

We present a fast and reactive grasping framework that combines task-space velocity fields with
joint-space Quadratic Program (QP) in a hierarchical structure. Reactive, collision-free global
motion planning is particularly challenging for high-DoF systems, as simultaneous increases in state
dimensionality and planning horizon trigger a combinatorial explosion of the search space, making
real-time planning intractable. To address this, we plan globally in a lower-dimensional task space,
such as fingertip positions, and track locally in the full joint space while enforcing all
constraints. This approach is realized by constructing velocity fields in multiple task-space
coordinates (or, in some cases, a subset of joint coordinates) and solving a weighted joint-space QP
to compute joint velocities that track these fields with appropriately assigned priorities. Through
simulation experiments and real-world tests using the recent pose-tracking algorithm FoundationPose,
we verify that our method enables high-DoF arm-hand systems to perform real-time, collision-free
reaching motions while adapting to dynamic environments and external disturbances.

