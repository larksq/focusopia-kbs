---
doc_type: source
venue: ICRA 2026
paper_index: 42
---

# 0042. Control of Humanoid Robots with Parallel Mechanisms Using Differential Actuation Models

## Provenance

- arXiv: http://arxiv.org/abs/2503.22459v2
- PDF: https://arxiv.org/pdf/2503.22459v2
- Authors: Victor Lutz, Ludovic de Matteis, Virgile Batto, Nicolas Mansard
- Local PDF: not downloaded

## Linked summary

- [[summaries/0042 - Control of Humanoid Robots with Parallel Mechanisms Using Differential Actuation Models]]

## Concepts

- [[concepts/enabling-robots|Enabling Robots]]
- [[concepts/have-demonstrated|Have Demonstrated]]
- [[concepts/humanoid-robots|Humanoid Robots]]
- [[concepts/robots-this|Robots This]]

## Abstract

Several recently released humanoid robots, inspired by the mechanical design of Cassie, employ
actuator configurations in which the motors are displaced from the joints to reduce leg inertia.
While studies accounting for the full kinematic complexity have demonstrated the benefits of these
designs, the associated loop-closure constraints greatly increase computational cost and limit their
use in control and learning. As a result, the non-linear transmission is often approximated by a
constant reduction ratio, preventing exploitation of the mechanism's full capabilities. This paper
introduces a compact analytical formulation for the two standard knee and ankle mechanisms that
captures the exact non-linear transmission while remaining computationally efficient. The model is
fully differentiable up to second order with a minimal formulation, enabling low-cost evaluation of
dynamic derivatives for trajectory optimization and of the apparent transmission impedance for
reinforcement learning. We integrate this formulation into trajectory optimization and locomotion
policy learning, and compare it against simplified constant-ratio approaches. Hardware experiments
demonstrate improved accuracy and robustness, showing that the proposed method provides a practical
means to incorporate parallel actuation into modern control algorithms.

