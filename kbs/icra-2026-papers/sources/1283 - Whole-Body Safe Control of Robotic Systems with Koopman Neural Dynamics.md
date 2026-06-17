---
doc_type: source
venue: ICRA 2026
paper_index: 1283
---

# 1283. Whole-Body Safe Control of Robotic Systems with Koopman Neural Dynamics

## Provenance

- arXiv: http://arxiv.org/abs/2603.03740v3
- PDF: https://arxiv.org/pdf/2603.03740v3
- Authors: Sebin Jung, Abulikemu Abuduweili, Jiaxing Li, Changliu Liu
- Local PDF: not downloaded

## Linked summary

- [[summaries/1283 - Whole-Body Safe Control of Robotic Systems with Koopman Neural Dynamics]]

## Concepts

- [[concepts/control-robotic|Control Robotic]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/robotic-systems|Robotic Systems]]
- [[concepts/whole-body|Whole Body]]

## Abstract

Controlling robots with strongly nonlinear, high-dimensional dynamics remains challenging, as direct
nonlinear optimization with safety constraints is often intractable in real time. The Koopman
operator offers a way to represent nonlinear systems linearly in a lifted space, enabling the use of
efficient linear control. We propose a data-driven framework that learns a Koopman embedding and
operator from data, and integrates the resulting linear model with the Safe Set Algorithm (SSA).
This allows the tracking and safety constraints to be solved in a single quadratic program (QP),
ensuring feasibility and optimality without a separate safety filter. We validate the method on a
Kinova Gen3 manipulator and a Go2 quadruped, showing accurate tracking and obstacle avoidance.

