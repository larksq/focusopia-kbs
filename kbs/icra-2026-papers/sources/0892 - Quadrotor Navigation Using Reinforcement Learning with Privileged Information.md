---
doc_type: source
venue: ICRA 2026
paper_index: 892
---

# 0892. Quadrotor Navigation Using Reinforcement Learning with Privileged Information

## Provenance

- arXiv: http://arxiv.org/abs/2509.08177v2
- PDF: https://arxiv.org/pdf/2509.08177v2
- Authors: Jonathan Lee, Abhishek Rathod, Kshitij Goel, John Stecklein, Wennie Tabib
- Local PDF: not downloaded

## Linked summary

- [[summaries/0892 - Quadrotor Navigation Using Reinforcement Learning with Privileged Information]]

## Concepts

- [[concepts/advances-reinforcement|Advances Reinforcement]]
- [[concepts/cluttered-environments|Cluttered Environments]]
- [[concepts/robot-navigation|Robot Navigation]]
- [[concepts/that-leverages|That Leverages]]

## Abstract

This paper presents a reinforcement learning-based quadrotor navigation method that leverages
efficient differentiable simulation, novel loss functions, and privileged information to navigate
around large obstacles. Prior learning-based methods perform well in scenes that exhibit narrow
obstacles, but struggle when the goal location is blocked by large walls or terrain. In contrast,
the proposed method utilizes time-of-arrival (ToA) maps as privileged information and a yaw
alignment loss to guide the robot around large obstacles. The policy is evaluated in photo-realistic
simulation environments containing large obstacles, sharp corners, and dead-ends. Our approach
achieves an 86% success rate and outperforms baseline strategies by 34%. We deploy the policy
onboard a custom quadrotor in outdoor cluttered environments both during the day and night. The
policy is validated across 20 flights, covering 589 meters without collisions at speeds up to 4 m/s.

