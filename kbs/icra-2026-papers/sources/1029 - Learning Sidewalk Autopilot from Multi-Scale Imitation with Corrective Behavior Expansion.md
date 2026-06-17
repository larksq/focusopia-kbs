---
doc_type: source
venue: ICRA 2026
paper_index: 1029
---

# 1029. Learning Sidewalk Autopilot from Multi-Scale Imitation with Corrective Behavior Expansion

## Provenance

- arXiv: http://arxiv.org/abs/2603.22527v1
- PDF: https://arxiv.org/pdf/2603.22527v1
- Authors: Honglin He, Yukai Ma, Brad Squicciarini, Wayne Wu, Bolei Zhou
- Local PDF: not downloaded

## Linked summary

- [[summaries/1029 - Learning Sidewalk Autopilot from Multi-Scale Imitation with Corrective Behavior Expansion]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/long-horizon|Long Horizon]]

## Abstract

Sidewalk micromobility is a promising solution for last-mile transportation, but current
learning-based control methods struggle in complex urban environments. Imitation learning (IL)
learns policies from human demonstrations, yet its reliance on fixed offline data often leads to
compounding errors, limited robustness, and poor generalization. To address these challenges, we
propose a framework that advances IL through corrective behavior expansion and multi-scale imitation
learning. On the data side, we augment teleoperation datasets with diverse corrective behaviors and
sensor augmentations to enable the policy to learn to recover from its own mistakes. On the model
side, we introduce a multi-scale IL architecture that captures both short-horizon interactive
behaviors and long-horizon goal-directed intentions via horizon-based trajectory clustering and
hierarchical supervision. Real-world experiments show that our approach significantly improves
robustness and generalization in diverse sidewalk scenarios.

