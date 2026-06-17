---
doc_type: source
venue: ICRA 2026
paper_index: 497
---

# 0497. Reinforcement Fine-Tuning of Flow-Matching Policies for Vision-Language-Action Models

## Provenance

- arXiv: http://arxiv.org/abs/2510.09976v1
- PDF: https://arxiv.org/pdf/2510.09976v1
- Authors: Mingyang Lyu, Yinqian Sun, Erliang Lin, Huangrui Li, Ruolin Chen, Feifei Zhao, Yi Zeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/0497 - Reinforcement Fine-Tuning of Flow-Matching Policies for Vision-Language-Action Models]]

## Concepts

- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]

## Abstract

Vision-Language-Action (VLA) models such as OpenVLA, Octo, and $π_0$ have shown strong
generalization by leveraging large-scale demonstrations, yet their performance is still
fundamentally constrained by the quality and coverage of supervised data. Reinforcement learning
(RL) provides a promising path for improving and fine-tuning VLAs through online interaction.
However, conventional policy gradient methods are computationally infeasible in the context of
flow-matching based models due to the intractability of the importance sampling process, which
requires explicit computation of policy ratios. To overcome this limitation, we propose Flow Policy
Optimization (FPO) algorithm, which reformulates importance sampling by leveraging per-sample
changes in the conditional flow-matching objective. Furthermore, FPO achieves stable and scalable
online reinforcement fine-tuning of the $π_0$ model by integrating structure-aware credit assignment
to enhance gradient efficiency, clipped surrogate objectives to stabilize optimization, multi-step
latent exploration to encourage diverse policy updates, and a Q-ensemble mechanism to provide robust
value estimation. We evaluate FPO on the LIBERO benchmark and the ALOHA simulation task against
supervised, preference-aligned, diffusion-based, autoregressive online RL, and $π_0$-FAST baselines,
observing consistent improvements over the imitation prior and strong alternatives with stable
learning under sparse rewards. In addition, ablation studies and analyses of the latent space
dynamics further highlight the contributions of individual components within FPO, validating the
effectiveness of the proposed computational modules and the stable convergence of the conditional
flow-matching objective during online RL.

