---
doc_type: source
venue: ICRA 2026
paper_index: 559
---

# 0559. CRED: Counterfactual Reasoning and Environment Design for Active Preference Learning

## Provenance

- arXiv: http://arxiv.org/abs/2603.08531v1
- PDF: https://arxiv.org/pdf/2603.08531v1
- Authors: Yi-Shiuan Tung, Gyanig Kumar, Wei Jiang, Bradley Hayes, Alessandro Roncone
- Local PDF: not downloaded

## Linked summary

- [[summaries/0559 - CRED - Counterfactual Reasoning and Environment Design for Active Preference Learning]]

## Concepts

- [[concepts/active-perception|Active Perception]]
- [[concepts/often-fail|Often Fail]]

## Abstract

As a robot's operational environment and tasks to perform within it grow in complexity, the explicit
specification and balancing of optimization objectives to achieve a preferred behavior profile moves
increasingly farther out of reach. These systems benefit strongly by being able to align their
behavior to reflect human preferences and respond to corrections, but manually encoding this
feedback is infeasible. Active preference learning (APL) learns human reward functions by presenting
trajectories for ranking. However, existing methods sample from fixed trajectory sets or replay
buffers that limit query diversity and often fail to identify informative comparisons. We propose
CRED, a novel trajectory generation method for APL that improves reward inference by jointly
optimizing environment design and trajectory selection to efficiently query and extract preferences
from users. CRED "imagines" new scenarios through environment design and leverages counterfactual
reasoning -- by sampling possible rewards from its current belief and asking "What if this were the
true preference?" -- to generate trajectory pairs that expose differences between competing reward
functions. Comprehensive experiments and a user study show that CRED significantly outperforms
state-of-the-art methods in reward accuracy and sample efficiency and receives higher user ratings.

