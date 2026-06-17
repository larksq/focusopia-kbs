---
doc_type: source
venue: ICRA 2026
paper_index: 349
---

# 0349. Safe and Optimal Variable Impedance Control Via Certified Reinforcement Learning

## Provenance

- arXiv: http://arxiv.org/abs/2511.16330v2
- PDF: https://arxiv.org/pdf/2511.16330v2
- Authors: Shreyas Kumar, Ravi Prakash
- Local PDF: not downloaded

## Linked summary

- [[summaries/0349 - Safe and Optimal Variable Impedance Control Via Certified Reinforcement Learning]]

## Concepts

- [[concepts/advances-reinforcement|Advances Reinforcement]]
- [[concepts/complex-environments|Complex Environments]]
- [[concepts/robot-control|Robot Control]]
- [[concepts/time-control|Time Control]]

## Abstract

Reinforcement learning (RL) offers a powerful approach for robots to learn complex, collaborative
skills by combining Dynamic Movement Primitives (DMPs) for motion and Variable Impedance Control
(VIC) for compliant interaction. However, this model-free paradigm often risks instability and
unsafe exploration due to the time-varying nature of impedance gains. This work introduces Certified
Gaussian Manifold Sampling (C-GMS), a novel trajectory-centric RL framework that learns combined DMP
and VIC policies while guaranteeing Lyapunov stability and actuator feasibility by construction. Our
approach reframes policy exploration as sampling from a mathematically defined manifold of stable
gain schedules. This ensures every policy rollout is guaranteed to be stable and physically
realizable, thereby eliminating the need for reward penalties or post-hoc validation. Furthermore,
we provide a theoretical guarantee that our approach ensures bounded tracking error even in the
presence of bounded model errors and deployment-time uncertainties. We demonstrate the effectiveness
of C-GMS in simulation and verify its efficacy on a real robot, paving the way for reliable
autonomous interaction in complex environments.

