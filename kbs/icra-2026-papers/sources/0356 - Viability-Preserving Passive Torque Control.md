---
doc_type: source
venue: ICRA 2026
paper_index: 356
---

# 0356. Viability-Preserving Passive Torque Control

## Provenance

- arXiv: http://arxiv.org/abs/2510.03367v2
- PDF: https://arxiv.org/pdf/2510.03367v2
- Authors: Zizhe Zhang, Yicong Wang, Zhiquan Zhang, Tianyu Li, Nadia Figueroa
- Local PDF: not downloaded

## Linked summary

- [[summaries/0356 - Viability-Preserving Passive Torque Control]]

## Concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/control-barrier|Control Barrier]]
- [[concepts/robot-control|Robot Control]]
- [[concepts/time-control|Time Control]]

## Abstract

Conventional passivity-based torque controllers for manipulators are typically unconstrained, which
can lead to safety violations under external perturbations. In this paper, we employ viability
theory to pre-compute safe sets in the state-space of joint positions and velocities. These viable
sets, constructed via data-driven and analytical methods for self-collision avoidance, external
object collision avoidance and joint-position and joint-velocity limits, provide constraints on
joint accelerations and thus joint torques via the robot dynamics. A quadratic programming-based
control framework enforces these constraints on a passive controller tracking a dynamical system,
ensuring the robot states remain within the safe set in an infinite time horizon. We validate the
proposed approach through simulations and hardware experiments on a 7-DoF Franka Emika manipulator.
In comparison to a baseline constrained passive controller, our method operates at higher
control-loop rates and yields smoother trajectories.

