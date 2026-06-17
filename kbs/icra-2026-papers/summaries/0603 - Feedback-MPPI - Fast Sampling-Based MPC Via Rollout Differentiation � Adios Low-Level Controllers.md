---
doc_type: short
full_text: sources/0603 - Feedback-MPPI - Fast Sampling-Based MPC Via Rollout Differentiation � Adios Low-Level Controllers.md
---

# 0603. Feedback-MPPI: Fast Sampling-Based MPC Via Rollout Differentiation � Adios Low-Level Controllers

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Feedback-MPPI: Fast Sampling-Based MPC Via Rollout Differentiation � Adios Low-Level Controllers
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2506.14855v3
- PDF: https://arxiv.org/pdf/2506.14855v3

## Abstract-backed summary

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

## Key concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/high-level|High Level]]
- [[concepts/low-level|Low Level]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/0603 - Feedback-MPPI - Fast Sampling-Based MPC Via Rollout Differentiation � Adios Low-Level Controllers]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Tommaso Belvedere, Michael Ziegltrum, Giulio Turrisi, Valerio Modugno

