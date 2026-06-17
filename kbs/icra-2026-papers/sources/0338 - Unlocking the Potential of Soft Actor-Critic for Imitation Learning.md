---
doc_type: source
venue: ICRA 2026
paper_index: 338
---

# 0338. Unlocking the Potential of Soft Actor-Critic for Imitation Learning

## Provenance

- arXiv: http://arxiv.org/abs/2509.24539v1
- PDF: https://arxiv.org/pdf/2509.24539v1
- Authors: Nayari Marie Lessa, Melya Boukheddimi, Frank Kirchner
- Local PDF: not downloaded

## Linked summary

- [[summaries/0338 - Unlocking the Potential of Soft Actor-Critic for Imitation Learning]]

## Concepts

- [[concepts/bio-inspired|Bio Inspired]]
- [[concepts/have-enabled|Have Enabled]]
- [[concepts/methods-have|Methods Have]]
- [[concepts/soft-robots|Soft Robots]]

## Abstract

Learning-based methods have enabled robots to acquire bio-inspired movements with increasing levels
of naturalness and adaptability. Among these, Imitation Learning (IL) has proven effective in
transferring complex motion patterns from animals to robotic systems. However, current
state-of-the-art frameworks predominantly rely on Proximal Policy Optimization (PPO), an on-policy
algorithm that prioritizes stability over sample efficiency and policy generalization. This paper
proposes a novel IL framework that combines Adversarial Motion Priors (AMP) with the off-policy Soft
Actor-Critic (SAC) algorithm to overcome these limitations. This integration leverages replay-driven
learning and entropy-regularized exploration, enabling naturalistic behavior and task execution,
improving data efficiency and robustness. We evaluate the proposed approach (AMP+SAC) on quadruped
gaits involving multiple reference motions and diverse terrains. Experimental results demonstrate
that the proposed framework not only maintains stable task execution but also achieves higher
imitation rewards compared to the widely used AMP+PPO method. These findings highlight the potential
of an off-policy IL formulation for advancing motion generation in robotics.

