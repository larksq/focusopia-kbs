---
doc_type: source
venue: ICRA 2026
paper_index: 79
---

# 0079. Joint Flow Trajectory Optimization for Feasible Robot Motion Generation from Video Demonstrations

## Provenance

- arXiv: http://arxiv.org/abs/2509.20703v1
- PDF: https://arxiv.org/pdf/2509.20703v1
- Authors: Xiaoxiang Dong, Matthew Johnson-Roberson, Weiming Zhi
- Local PDF: not downloaded

## Linked summary

- [[summaries/0079 - Joint Flow Trajectory Optimization for Feasible Robot Motion Generation from Video Demonstrations]]

## Concepts

- [[concepts/address-this|Address This]]
- [[concepts/aware-motion|Aware Motion]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Abstract

Learning from human video demonstrations offers a scalable alternative to teleoperation or
kinesthetic teaching, but poses challenges for robot manipulators due to embodiment differences and
joint feasibility constraints. We address this problem by proposing the Joint Flow Trajectory
Optimization (JFTO) framework for grasp pose generation and object trajectory imitation under the
video-based Learning-from-Demonstration (LfD) paradigm. Rather than directly imitating human hand
motions, our method treats demonstrations as object-centric guides, balancing three objectives: (i)
selecting a feasible grasp pose, (ii) generating object trajectories consistent with demonstrated
motions, and (iii) ensuring collision-free execution within robot kinematics. To capture the
multimodal nature of demonstrations, we extend flow matching to $\SE(3)$ for probabilistic modeling
of object trajectories, enabling density-aware imitation that avoids mode collapse. The resulting
optimization integrates grasp similarity, trajectory likelihood, and collision penalties into a
unified differentiable objective. We validate our approach in both simulation and real-world
experiments across diverse real-world manipulation tasks.

