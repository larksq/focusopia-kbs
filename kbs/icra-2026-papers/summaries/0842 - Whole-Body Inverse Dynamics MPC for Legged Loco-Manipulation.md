---
doc_type: short
full_text: sources/0842 - Whole-Body Inverse Dynamics MPC for Legged Loco-Manipulation.md
---

# 0842. Whole-Body Inverse Dynamics MPC for Legged Loco-Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Whole-Body Inverse Dynamics MPC for Legged Loco-Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.19709v1
- PDF: https://arxiv.org/pdf/2511.19709v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/whole-body|Whole Body]]

## Source note

- [[sources/0842 - Whole-Body Inverse Dynamics MPC for Legged Loco-Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Lukas Molnar, Jin Cheng, Gabriele Fadini, Dongho Kang, Fatemeh Zargarbashi, Stelian Coros

