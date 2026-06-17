---
doc_type: source
venue: ICRA 2026
paper_index: 1253
---

# 1253. Learning Quadrupedal Locomotion for a Heavy Hydraulic Robot Using an Actuator Model

## Provenance

- arXiv: http://arxiv.org/abs/2601.11143v1
- PDF: https://arxiv.org/pdf/2601.11143v1
- Authors: Minho Lee, Hyeonseok Kim, Jin Tak Kim, Sangshin Park, Jeong Hyun Lee, Jungsan Cho, Jemin Hwangbo
- Local PDF: not downloaded

## Linked summary

- [[summaries/1253 - Learning Quadrupedal Locomotion for a Heavy Hydraulic Robot Using an Actuator Model]]

## Concepts

- [[concepts/complex-dynamics|Complex Dynamics]]
- [[concepts/neural-network|Neural Network]]
- [[concepts/robot-control|Robot Control]]
- [[concepts/significant-challenge|Significant Challenge]]

## Abstract

The simulation-to-reality (sim-to-real) transfer of large-scale hydraulic robots presents a
significant challenge in robotics because of the inherent slow control response and complex fluid
dynamics. The complex dynamics result from the multiple interconnected cylinder structure and the
difference in fluid rates of the cylinders. These characteristics complicate detailed simulation for
all joints, making it unsuitable for reinforcement learning (RL) applications. In this work, we
propose an analytical actuator model driven by hydraulic dynamics to represent the complicated
actuators. The model predicts joint torques for all 12 actuators in under 1 microsecond, allowing
rapid processing in RL environments. We compare our model with neural network-based actuator models
and demonstrate the advantages of our model in data-limited scenarios. The locomotion policy trained
in RL with our model is deployed on a hydraulic quadruped robot, which is over 300 kg. This work is
the first demonstration of a successful transfer of stable and robust command-tracking locomotion
with RL on a heavy hydraulic quadruped robot, demonstrating advanced sim-to-real transferability.

