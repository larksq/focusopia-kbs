---
doc_type: source
venue: ICRA 2026
paper_index: 462
---

# 0462. Learning Robust Control Policies for Inverted Pose on Miniature Blimp Robots

## Provenance

- arXiv: http://arxiv.org/abs/2602.23972v2
- PDF: https://arxiv.org/pdf/2602.23972v2
- Authors: Yuanlin Yang, Lin Hong, Fumin Zhang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0462 - Learning Robust Control Policies for Inverted Pose on Miniature Blimp Robots]]

## Concepts

- [[concepts/address-this|Address This]]
- [[concepts/challenging-due|Challenging Due]]
- [[concepts/enables-robots|Enables Robots]]
- [[concepts/robots-this|Robots This]]

## Abstract

The ability to achieve and maintain inverted poses is essential for unlocking the full agility of
miniature blimp robots (MBRs). However, developing reliable inverted control strategies for MBRs
remains challenging due to their complex and underactuated dynamics. To address this challenge, we
propose a novel framework that enables robust control policy learning for inverted pose on MBRs. The
proposed framework consists of three core stages. First, a high-fidelity three-dimensional (3D)
simulation environment is constructed and calibrated using real-world MBR motion data. Second, a
robust inverted control policy is trained in simulation using a modified Twin Delayed Deep
Deterministic Policy Gradient (TD3) algorithm combined with a domain randomization strategy. Third,
a mapping layer is designed to bridge the sim-to-real gap and facilitate real-world deployment of
the learned policy. Comprehensive evaluations in the simulation environment demonstrate that the
learned policy achieves a higher success rate compared to the energy-shaping controller.
Furthermore, experimental results confirm that the learned policy with a mapping layer enables an
MBR to achieve and maintain a fully inverted pose in real-world settings.

