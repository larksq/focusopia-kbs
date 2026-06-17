---
doc_type: source
venue: ICRA 2026
paper_index: 48
---

# 0048. Autoregressive End-To-End Planning with Time-Invariant Spatial Alignment and Multi-Objective Policy Refinement

## Provenance

- arXiv: http://arxiv.org/abs/2509.20938v1
- PDF: https://arxiv.org/pdf/2509.20938v1
- Authors: Jianbo Zhao, Taiyu Ban, Xiangjie Li, Xingtai Gui, Hangning Zhou, Lei Liu, Hongwei Zhao, Bin Li
- Local PDF: not downloaded

## Linked summary

- [[summaries/0048 - Autoregressive End-To-End Planning with Time-Invariant Spatial Alignment and Multi-Objective Policy Refinement]]

## Concepts

- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/end-end|End End]]
- [[concepts/multi-agent|Multi Agent]]
- [[concepts/planning-that|Planning That]]

## Abstract

The inherent sequential modeling capabilities of autoregressive models make them a formidable
baseline for end-to-end planning in autonomous driving. Nevertheless, their performance is
constrained by a spatio-temporal misalignment, as the planner must condition future actions on past
sensory data. This creates an inconsistent worldview, limiting the upper bound of performance for an
otherwise powerful approach. To address this, we propose a Time-Invariant Spatial Alignment (TISA)
module that learns to project initial environmental features into a consistent ego-centric frame for
each future time step, effectively correcting the agent's worldview without explicit future scene
prediction. In addition, we employ a kinematic action prediction head (i.e., acceleration and yaw
rate) to ensure physically feasible trajectories. Finally, we introduce a multi-objective
post-training stage using Direct Preference Optimization (DPO) to move beyond pure imitation. Our
approach provides targeted feedback on specific driving behaviors, offering a more fine-grained
learning signal than the single, overall objective used in standard DPO. Our model achieves a
state-of-the-art 89.8 PDMS on the NAVSIM dataset among autoregressive models. The video document is
available at https://tisa-dpo-e2e.github.io/.

