---
doc_type: source
venue: ICRA 2026
paper_index: 862
---

# 0862. Learning Humanoid Arm Motion Via Centroidal Momentum Regularized Multi-Agent Reinforcement Learning

## Provenance

- arXiv: http://arxiv.org/abs/2507.04140v1
- PDF: https://arxiv.org/pdf/2507.04140v1
- Authors: Ho Jae Lee, Se Hwan Jeon, Sangbae Kim
- Local PDF: not downloaded

## Linked summary

- [[summaries/0862 - Learning Humanoid Arm Motion Via Centroidal Momentum Regularized Multi-Agent Reinforcement Learning]]

## Concepts

- [[concepts/humanoid-robots|Humanoid Robots]]
- [[concepts/humanoid-whole|Humanoid Whole]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/multi-agent|Multi Agent]]

## Abstract

Humans naturally swing their arms during locomotion to regulate whole-body dynamics, reduce angular
momentum, and help maintain balance. Inspired by this principle, we present a limb-level multi-agent
reinforcement learning (RL) framework that enables coordinated whole-body control of humanoid robots
through emergent arm motion. Our approach employs separate actor-critic structures for the arms and
legs, trained with centralized critics but decentralized actors that share only base states and
centroidal angular momentum (CAM) observations, allowing each agent to specialize in task-relevant
behaviors through modular reward design. The arm agent guided by CAM tracking and damping rewards
promotes arm motions that reduce overall angular momentum and vertical ground reaction moments,
contributing to improved balance during locomotion or under external perturbations. Comparative
studies with single-agent and alternative multi-agent baselines further validate the effectiveness
of our approach. Finally, we deploy the learned policy on a humanoid platform, achieving robust
performance across diverse locomotion tasks, including flat-ground walking, rough terrain traversal,
and stair climbing.

