---
doc_type: source
venue: ICRA 2026
paper_index: 1085
---

# 1085. Variations of Augmented Lagrangian for Robotic Multi-Contact Simulation

## Provenance

- arXiv: http://arxiv.org/abs/2502.16898v1
- PDF: https://arxiv.org/pdf/2502.16898v1
- Authors: Jeongmin Lee, Minji Lee, Sunkyung Park, Jinhee Yun, Dongjun Lee
- Local PDF: not downloaded

## Linked summary

- [[summaries/1085 - Variations of Augmented Lagrangian for Robotic Multi-Contact Simulation]]

## Concepts

- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

The multi-contact nonlinear complementarity problem (NCP) is a naturally arising challenge in
robotic simulations. Achieving high performance in terms of both accuracy and efficiency remains a
significant challenge, particularly in scenarios involving intensive contacts and stiff
interactions. In this article, we introduce a new class of multi-contact NCP solvers based on the
theory of the Augmented Lagrangian (AL). We detail how the standard derivation of AL in convex
optimization can be adapted to handle multi-contact NCP through the iteration of surrogate problem
solutions and the subsequent update of primal-dual variables. Specifically, we present two tailored
variations of AL for robotic simulations: the Cascaded Newton-based Augmented Lagrangian (CANAL) and
the Subsystem-based Alternating Direction Method of Multipliers (SubADMM). We demonstrate how CANAL
can manage multi-contact NCP in an accurate and robust manner, while SubADMM offers superior
computational speed, scalability, and parallelizability for high degrees-of-freedom multibody
systems with numerous contacts. Our results showcase the effectiveness of the proposed solver
framework, illustrating its advantages in various robotic manipulation scenarios.

