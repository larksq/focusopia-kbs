---
doc_type: source
venue: ICRA 2026
paper_index: 487
---

# 0487. Global End-Effector Pose Control of an Underactuated Aerial Manipulator Via Reinforcement Learning

## Provenance

- arXiv: http://arxiv.org/abs/2512.21085v2
- PDF: https://arxiv.org/pdf/2512.21085v2
- Authors: Shlok Deshmukh, Javier Alonso-Mora, Sihao Sun
- Local PDF: not downloaded

## Linked summary

- [[summaries/0487 - Global End-Effector Pose Control of an Underactuated Aerial Manipulator Via Reinforcement Learning]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/control-robotic|Control Robotic]]
- [[concepts/end-effector|End Effector]]
- [[concepts/end-end|End End]]

## Abstract

Aerial manipulators, which combine robotic arms with multi-rotor drones, face strict constraints on
arm weight and mechanical complexity. In this work, we study a lightweight 2-degree-of-freedom (DoF)
arm mounted on a quadrotor via a differential mechanism, capable of full six-DoF end-effector pose
control. While the minimal design enables simplicity and reduced payload, it also introduces
challenges such as underactuation and sensitivity to external disturbances. To address these, we
employ reinforcement learning, training a Proximal Policy Optimization (PPO) agent in simulation to
generate feedforward commands for quadrotor acceleration and body rates, along with joint angle
targets. These commands are tracked by an incremental nonlinear dynamic inversion (INDI) attitude
controller and a PID joint controller, respectively. Flight experiments demonstrate centimeter-level
position accuracy and degree-level orientation precision, with robust performance under external
force disturbances, including manipulation of heavy loads and pushing tasks. The results highlight
the potential of learning-based control strategies for enabling contact-rich aerial manipulation
using simple, lightweight platforms. Videos of the experiment and the method are summarized in
https://youtu.be/bWLTPqKcCOA.

