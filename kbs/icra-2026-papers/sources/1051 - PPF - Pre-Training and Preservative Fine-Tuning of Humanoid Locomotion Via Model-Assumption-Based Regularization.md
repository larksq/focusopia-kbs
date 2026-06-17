---
doc_type: source
venue: ICRA 2026
paper_index: 1051
---

# 1051. PPF: Pre-Training and Preservative Fine-Tuning of Humanoid Locomotion Via Model-Assumption-Based Regularization

## Provenance

- arXiv: http://arxiv.org/abs/2504.09833v2
- PDF: https://arxiv.org/pdf/2504.09833v2
- Authors: Hyunyoung Jung, Zhaoyuan Gu, Ye Zhao, Hae-Won Park, Sehoon Ha
- Local PDF: not downloaded

## Linked summary

- [[summaries/1051 - PPF - Pre-Training and Preservative Fine-Tuning of Humanoid Locomotion Via Model-Assumption-Based Regularization]]

## Concepts

- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/high-dimensional|High Dimensional]]
- [[concepts/policy-that|Policy That]]
- [[concepts/tasks-such|Tasks Such]]

## Abstract

Humanoid locomotion is a challenging task due to its inherent complexity and high-dimensional
dynamics, as well as the need to adapt to diverse and unpredictable environments. In this work, we
introduce a novel learning framework for effectively training a humanoid locomotion policy that
imitates the behavior of a model-based controller while extending its capabilities to handle more
complex locomotion tasks, such as more challenging terrain and higher velocity commands. Our
framework consists of three key components: pre-training through imitation of the model-based
controller, fine-tuning via reinforcement learning, and model-assumption-based regularization (MAR)
during fine-tuning. In particular, MAR aligns the policy with actions from the model-based
controller only in states where the model assumption holds to prevent catastrophic forgetting. We
evaluate the proposed framework through comprehensive simulation tests and hardware experiments on a
full-size humanoid robot, Digit, demonstrating a forward speed of 1.5 m/s and robust locomotion
across diverse terrains, including slippery, sloped, uneven, and sandy terrains.

