---
doc_type: source
venue: ICRA 2026
paper_index: 470
---

# 0470. Unified Humanoid Fall-Safety Policy from a Few Demonstrations

## Provenance

- arXiv: http://arxiv.org/abs/2511.07407v1
- PDF: https://arxiv.org/pdf/2511.07407v1
- Authors: Zhengjie Xu, Ye Li, Kwan-yee Lin, Stella X. Yu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0470 - Unified Humanoid Fall-Safety Policy from a Few Demonstrations]]

## Concepts

- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/humanoid-robots|Humanoid Robots]]
- [[concepts/humanoid-whole|Humanoid Whole]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]

## Abstract

Falling is an inherent risk of humanoid mobility. Maintaining stability is thus a primary safety
focus in robot control and learning, yet no existing approach fully averts loss of balance. When
instability does occur, prior work addresses only isolated aspects of falling: avoiding falls,
choreographing a controlled descent, or standing up afterward. Consequently, humanoid robots lack
integrated strategies for impact mitigation and prompt recovery when real falls defy these scripts.
We aim to go beyond keeping balance to make the entire fall-and-recovery process safe and
autonomous: prevent falls when possible, reduce impact when unavoidable, and stand up when fallen.
By fusing sparse human demonstrations with reinforcement learning and an adaptive diffusion-based
memory of safe reactions, we learn adaptive whole-body behaviors that unify fall prevention, impact
mitigation, and rapid recovery in one policy. Experiments in simulation and on a Unitree G1
demonstrate robust sim-to-real transfer, lower impact forces, and consistently fast recovery across
diverse disturbances, pointing towards safer, more resilient humanoids in real environments. Videos
are available at https://firm2025.github.io/.

