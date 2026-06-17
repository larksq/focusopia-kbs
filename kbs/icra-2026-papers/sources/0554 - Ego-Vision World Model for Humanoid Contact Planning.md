---
doc_type: source
venue: ICRA 2026
paper_index: 554
---

# 0554. Ego-Vision World Model for Humanoid Contact Planning

## Provenance

- arXiv: http://arxiv.org/abs/2510.11682v2
- PDF: https://arxiv.org/pdf/2510.11682v2
- Authors: Hang Liu, Yuman Gao, Sangli Teng, Yufeng Chi, Yakun Sophia Shao, Zhongyu Li, Maani Ghaffari, Koushil Sreenath
- Local PDF: not downloaded

## Linked summary

- [[summaries/0554 - Ego-Vision World Model for Humanoid Contact Planning]]

## Concepts

- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/contact-rich-tasks|Contact Rich Tasks]]
- [[concepts/humanoid-robots|Humanoid Robots]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Abstract

Enabling humanoid robots to exploit physical contact, rather than simply avoid collisions, is
crucial for autonomy in unstructured environments. Traditional optimization-based planners struggle
with contact complexity, while on-policy reinforcement learning (RL) is sample-inefficient and has
limited multi-task ability. We propose a framework combining a learned world model with
sampling-based Model Predictive Control (MPC), trained on a demonstration-free offline dataset to
predict future outcomes in a compressed latent space. To address sparse contact rewards and sensor
noise, the MPC uses a learned surrogate value function for dense, robust planning. Our single,
scalable model supports contact-aware tasks, including wall support after perturbation, blocking
incoming objects, and traversing height-limited arches, with improved sample efficiency and
multi-task capability over on-policy RL. Deployed on a physical humanoid, our system achieves
robust, real-time contact planning from proprioception and ego-centric depth images. Code and
dataset are available at our website: https://ego-vcp.github.io/

