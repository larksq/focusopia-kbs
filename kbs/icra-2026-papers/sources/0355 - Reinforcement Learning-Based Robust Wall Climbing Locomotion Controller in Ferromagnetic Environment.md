---
doc_type: source
venue: ICRA 2026
paper_index: 355
---

# 0355. Reinforcement Learning-Based Robust Wall Climbing Locomotion Controller in Ferromagnetic Environment

## Provenance

- arXiv: http://arxiv.org/abs/2510.20174v1
- PDF: https://arxiv.org/pdf/2510.20174v1
- Authors: Yong Um, Young-Ha Shin, Joon-Ha Kim, Soonpyo Kwon, Hae-Won Park
- Local PDF: not downloaded

## Linked summary

- [[summaries/0355 - Reinforcement Learning-Based Robust Wall Climbing Locomotion Controller in Ferromagnetic Environment]]

## Concepts

- [[concepts/complex-environments|Complex Environments]]
- [[concepts/control-mpc|Control Mpc]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Abstract

We present a reinforcement learning framework for quadrupedal wall-climbing locomotion that
explicitly addresses uncertainty in magnetic foot adhesion. A physics-based adhesion model of a
quadrupedal magnetic climbing robot is incorporated into simulation to capture partial contact,
air-gap sensitivity, and probabilistic attachment failures. To stabilize learning and enable
reliable transfer, we design a three-phase curriculum: (1) acquire a crawl gait on flat ground
without adhesion, (2) gradually rotate the gravity vector to vertical while activating the adhesion
model, and (3) inject stochastic adhesion failures to encourage slip recovery. The learned policy
achieves a high success rate, strong adhesion retention, and rapid recovery from detachment in
simulation under degraded adhesion. Compared with a model predictive control (MPC) baseline that
assumes perfect adhesion, our controller maintains locomotion when attachment is intermittently
lost. Hardware experiments with the untethered robot further confirm robust vertical crawling on
steel surfaces, maintaining stability despite transient misalignment and incomplete attachment.
These results show that combining curriculum learning with realistic adhesion modeling provides a
resilient sim-to-real framework for magnetic climbing robots in complex environments.

