---
doc_type: source
venue: ICRA 2026
paper_index: 1241
---

# 1241. X-Nav: Learning End-To-End Cross-Embodiment Navigation for Mobile Robots

## Provenance

- arXiv: http://arxiv.org/abs/2507.14731v2
- PDF: https://arxiv.org/pdf/2507.14731v2
- Authors: Haitong Wang, Aaron Hao Tan, Angus Fung, Goldie Nejat
- Local PDF: not downloaded

## Linked summary

- [[summaries/1241 - X-Nav - Learning End-To-End Cross-Embodiment Navigation for Mobile Robots]]

## Concepts

- [[concepts/cross-embodiment|Cross Embodiment]]
- [[concepts/enabling-robots|Enabling Robots]]
- [[concepts/end-end|End End]]
- [[concepts/mobile-robots|Mobile Robots]]

## Abstract

Existing navigation methods are primarily designed for specific robot embodiments, limiting their
generalizability across diverse robot platforms. In this paper, we introduce X-Nav, a novel
framework for end-to-end cross-embodiment navigation where a single unified policy can be deployed
across various embodiments for both wheeled and quadrupedal robots. X-Nav consists of two learning
stages: 1) multiple expert policies are trained using deep reinforcement learning with privileged
observations on a wide range of randomly generated robot embodiments; and 2) a single general policy
is distilled from the expert policies via navigation action chunking with transformer (Nav-ACT). The
general policy directly maps visual and proprioceptive observations to low-level control commands,
enabling generalization to novel robot embodiments. Simulated experiments demonstrated that X-Nav
achieved zero-shot transfer to both unseen embodiments and photorealistic environments. A
scalability study showed that the performance of X-Nav improves when trained with an increasing
number of randomly generated embodiments. An ablation study confirmed the design choices of X-Nav.
Furthermore, real-world experiments were conducted to validate the generalizability of X-Nav in
real-world environments.

