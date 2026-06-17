---
doc_type: source
venue: ICRA 2026
paper_index: 603
---

# 0603. Feedback-MPPI: Fast Sampling-Based MPC Via Rollout Differentiation � Adios Low-Level Controllers

## Provenance

- arXiv: http://arxiv.org/abs/2506.14855v3
- PDF: https://arxiv.org/pdf/2506.14855v3
- Authors: Tommaso Belvedere, Michael Ziegltrum, Giulio Turrisi, Valerio Modugno
- Local PDF: not downloaded

## Linked summary

- [[summaries/0603 - Feedback-MPPI - Fast Sampling-Based MPC Via Rollout Differentiation � Adios Low-Level Controllers]]

## Concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/high-level|High Level]]
- [[concepts/low-level|Low Level]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Abstract

Model Predictive Path Integral control is a powerful sampling-based approach suitable for complex
robotic tasks due to its flexibility in handling nonlinear dynamics and non-convex costs. However,
its applicability in real-time, highfrequency robotic control scenarios is limited by computational
demands. This paper introduces Feedback-MPPI (F-MPPI), a novel framework that augments standard MPPI
by computing local linear feedback gains derived from sensitivity analysis inspired by Riccati-based
feedback used in gradient-based MPC. These gains allow for rapid closed-loop corrections around the
current state without requiring full re-optimization at each timestep. We demonstrate the
effectiveness of F-MPPI through simulations and real-world experiments on two robotic platforms: a
quadrupedal robot performing dynamic locomotion on uneven terrain and a quadrotor executing
aggressive maneuvers with onboard computation. Results illustrate that incorporating local feedback
significantly improves control performance and stability, enabling robust, high-frequency operation
suitable for complex robotic systems.

