---
doc_type: short
full_text: sources/2114 - TaskForce - Cooperative Multi-agent Reinforcement Learning for Multi-task Optimization.md
---

# 2114. TaskForce: Cooperative Multi-agent Reinforcement Learning for Multi-task Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** TaskForce: Cooperative Multi-agent Reinforcement Learning for Multi-task Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choi_TaskForce_Cooperative_Multi-agent_Reinforcement_Learning_for_Multi-task_Optimization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choi_TaskForce_Cooperative_Multi-agent_Reinforcement_Learning_for_Multi-task_Optimization_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-task learning (MTL) involves the simultaneous optimization of multiple task-specific losses,
often leading to gradient conflicts and scale imbalances that result in negative transfer. While
existing multi-task optimization methods attempt to mitigate these challenges, they either lack the
stochasticity needed to escape poor local minima or fail to explicitly address conflicts at the
gradient level. In this work, we propose TaskForce, a novel multi-task optimization framework
incorporating cooperative multi-agent reinforcement learning (MARL), where agents learn to find an
effective joint optimization strategy based on their respective task gradients and losses. To keep
the optimization process compact yet informative, agents observe a summary of the training dynamics
that consists of the gradient Gram matrix---capturing both gradient magnitudes and pairwise
alignments---and task loss values. Each agent then predicts the balancing parameters that determine
the weight of their contribution to the final gradient update. Crucially, we design a hybrid reward
function that incorporates both gradient-based signals and loss improvement dynamics, enabling
agents to effectively resolve gradient conflicts and avoid poor convergence by considering both
direct gradient information and the resulting impact on loss reduction. TaskForce achieves
consistent improvements over state-of-the-art MTL baselines on NYU-v2, Cityscapes, and QM9,
demonstrating the promise of cooperative MARL in complex multi-task scenarios.

## Key concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]
- [[concepts/preference-optimization|Preference Optimization]]

## Source note

- [[sources/2114 - TaskForce - Cooperative Multi-agent Reinforcement Learning for Multi-task Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Choi, Wonhyeok, Hwang, Kyumin, Park, Jihun, Lee, Kyoungmin, Lee, Seunghun, Kim, Jaeyeul, Choi, Minwoo, Im, Sunghoon

