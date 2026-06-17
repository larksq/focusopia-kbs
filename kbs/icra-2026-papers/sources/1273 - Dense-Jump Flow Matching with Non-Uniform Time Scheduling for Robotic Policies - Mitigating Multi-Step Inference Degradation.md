---
doc_type: source
venue: ICRA 2026
paper_index: 1273
---

# 1273. Dense-Jump Flow Matching with Non-Uniform Time Scheduling for Robotic Policies: Mitigating Multi-Step Inference Degradation

## Provenance

- arXiv: http://arxiv.org/abs/2509.13574v2
- PDF: https://arxiv.org/pdf/2509.13574v2
- Authors: Zidong Chen, Zihao Guo, Peng Wang, ThankGod Itua Egbe, Yan Lyu, Chenghao Qian
- Local PDF: not downloaded

## Linked summary

- [[summaries/1273 - Dense-Jump Flow Matching with Non-Uniform Time Scheduling for Robotic Policies - Mitigating Multi-Step Inference Degradation]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/high-quality|High Quality]]
- [[concepts/policy-that|Policy That]]

## Abstract

Flow matching has emerged as a competitive framework for learning high-quality generative policies
in robotics; however, we find that generalisation arises and saturates early along the flow
trajectory, in accordance with recent findings in the literature. We further observe that increasing
the number of Euler integration steps during inference counter-intuitively and universally degrades
policy performance. We attribute this to (i) additional, uniformly spaced integration steps
oversample the late-time region, thereby constraining actions towards the training trajectories and
reducing generalisation; and (ii) the learned velocity field becoming non-Lipschitz as integration
time approaches 1, causing instability. To address these issues, we propose a novel policy that
utilises non-uniform time scheduling (e.g., U-shaped) during training, which emphasises both early
and late temporal stages to regularise policy training, and a dense-jump integration schedule at
inference, which uses a single-step integration to replace the multi-step integration beyond a jump
point, to avoid unstable areas around 1. Essentially, our policy is an efficient one-step learner
that still pushes forward performance through multi-step integration, yielding up to 23.7%
performance gains over state-of-the-art baselines across diverse robotic tasks.

