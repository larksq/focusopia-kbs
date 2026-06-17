---
doc_type: source
venue: ICRA 2026
paper_index: 829
---

# 0829. Real-Time Generation of Near-Minimum-Energy Trajectories Via Constraint-Informed Residual Learning

## Provenance

- arXiv: http://arxiv.org/abs/2501.09450v1
- PDF: https://arxiv.org/pdf/2501.09450v1
- Authors: Domenico Dona', Giovanni Franzese, Cosimo Della Santina, Paolo Boscariol, Basilio Lenzo
- Local PDF: not downloaded

## Linked summary

- [[summaries/0829 - Real-Time Generation of Near-Minimum-Energy Trajectories Via Constraint-Informed Residual Learning]]

## Concepts

- [[concepts/control-problems|Control Problems]]
- [[concepts/physics-informed|Physics Informed]]
- [[concepts/time-consuming|Time Consuming]]
- [[concepts/time-control|Time Control]]

## Abstract

Industrial robotics demands significant energy to operate, making energy-reduction methodologies
increasingly important. Strategies for planning minimum-energy trajectories typically involve
solving nonlinear optimal control problems (OCPs), which rarely cope with real-time requirements. In
this paper, we propose a paradigm for generating near minimum-energy trajectories for manipulators
by learning from optimal solutions. Our paradigm leverages a residual learning approach, which
embeds boundary conditions while focusing on learning only the adjustments needed to steer a
standard solution to an optimal one. Compared to a computationally expensive OCP-based planner, our
paradigm achieves 87.3% of the performance near the training dataset and 50.8% far from the dataset,
while being two to three orders of magnitude faster.

