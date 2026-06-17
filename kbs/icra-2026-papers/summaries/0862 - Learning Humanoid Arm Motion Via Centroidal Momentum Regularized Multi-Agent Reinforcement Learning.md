---
doc_type: short
full_text: sources/0862 - Learning Humanoid Arm Motion Via Centroidal Momentum Regularized Multi-Agent Reinforcement Learning.md
---

# 0862. Learning Humanoid Arm Motion Via Centroidal Momentum Regularized Multi-Agent Reinforcement Learning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Learning Humanoid Arm Motion Via Centroidal Momentum Regularized Multi-Agent Reinforcement Learning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2507.04140v1
- PDF: https://arxiv.org/pdf/2507.04140v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/humanoid-robots|Humanoid Robots]]
- [[concepts/humanoid-whole|Humanoid Whole]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/multi-agent|Multi Agent]]

## Source note

- [[sources/0862 - Learning Humanoid Arm Motion Via Centroidal Momentum Regularized Multi-Agent Reinforcement Learning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ho Jae Lee, Se Hwan Jeon, Sangbae Kim

