---
doc_type: source
venue: ICRA 2026
paper_index: 842
---

# 0842. Whole-Body Inverse Dynamics MPC for Legged Loco-Manipulation

## Provenance

- arXiv: http://arxiv.org/abs/2511.19709v1
- PDF: https://arxiv.org/pdf/2511.19709v1
- Authors: Lukas Molnar, Jin Cheng, Gabriele Fadini, Dongho Kang, Fatemeh Zargarbashi, Stelian Coros
- Local PDF: not downloaded

## Linked summary

- [[summaries/0842 - Whole-Body Inverse Dynamics MPC for Legged Loco-Manipulation]]

## Concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/whole-body|Whole Body]]

## Abstract

Loco-manipulation demands coordinated whole-body motion to manipulate objects effectively while
maintaining locomotion stability, presenting significant challenges for both planning and control.
In this work, we propose a whole-body model predictive control (MPC) framework that directly
optimizes joint torques through full-order inverse dynamics, enabling unified motion and force
planning and execution within a single predictive layer. This approach allows emergent, physically
consistent whole-body behaviors that account for the system's dynamics and physical constraints. We
implement our MPC formulation using open software frameworks (Pinocchio and CasADi), along with the
state-of-the-art interior-point solver Fatrop. In real-world experiments on a Unitree B2 quadruped
equipped with a Unitree Z1 manipulator arm, our MPC formulation achieves real-time performance at 80
Hz. We demonstrate loco-manipulation tasks that demand fine control over the end-effector's position
and force to perform real-world interactions like pulling heavy loads, pushing boxes, and wiping
whiteboards.

