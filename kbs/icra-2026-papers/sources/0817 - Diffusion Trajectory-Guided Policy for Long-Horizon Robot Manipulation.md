---
doc_type: source
venue: ICRA 2026
paper_index: 817
---

# 0817. Diffusion Trajectory-Guided Policy for Long-Horizon Robot Manipulation

## Provenance

- arXiv: http://arxiv.org/abs/2502.10040v2
- PDF: https://arxiv.org/pdf/2502.10040v2
- Authors: Shichao Fan, Quantao Yang, Yajie Liu, Kun Wu, Zhengping Che, Qingjie Liu, Min Wan
- Local PDF: not downloaded

## Linked summary

- [[summaries/0817 - Diffusion Trajectory-Guided Policy for Long-Horizon Robot Manipulation]]

## Concepts

- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/long-horizon|Long Horizon]]
- [[concepts/long-horizon-tasks|Long Horizon Tasks]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Abstract

Recently, Vision-Language-Action models (VLA) have advanced robot imitation learning, but high data
collection costs and limited demonstrations hinder generalization and current imitation learning
methods struggle in out-of-distribution scenarios, especially for long-horizon tasks. A key
challenge is how to mitigate compounding errors in imitation learning, which lead to cascading
failures over extended trajectories. To address these challenges, we propose the Diffusion
Trajectory-guided Policy (DTP) framework, which generates 2D trajectories through a diffusion model
to guide policy learning for long-horizon tasks. By leveraging task-relevant trajectories, DTP
provides trajectory-level guidance to reduce error accumulation. Our two-stage approach first trains
a generative vision-language model to create diffusion-based trajectories, then refines the
imitation policy using them. Experiments on the CALVIN benchmark show that DTP outperforms
state-of-the-art baselines by 25% in success rate, starting from scratch without external
pretraining. Moreover, DTP significantly improves real-world robot performance.

