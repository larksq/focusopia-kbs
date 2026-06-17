---
doc_type: source
venue: ICRA 2026
paper_index: 325
---

# 0325. HAVEN: Hierarchical Adversary-Aware Visibility-Enabled Navigation with Cover Utilization Using Deep Transformer Q-Networks

## Provenance

- arXiv: http://arxiv.org/abs/2512.00592v2
- PDF: https://arxiv.org/pdf/2512.00592v2
- Authors: Mihir Chauhan, Damon Conover, Aniket Bera
- Local PDF: not downloaded

## Linked summary

- [[summaries/0325 - HAVEN - Hierarchical Adversary-Aware Visibility-Enabled Navigation with Cover Utilization Using Deep Transformer Q-Networks]]

## Concepts

- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]
- [[concepts/environments-requires|Environments Requires]]
- [[concepts/high-level|High Level]]

## Abstract

Autonomous navigation in partially observable environments requires agents to reason beyond
immediate sensor input, exploit occlusion, and ensure safety while progressing toward a goal. These
challenges arise in many robotics domains, from urban driving and warehouse automation to defense
and surveillance. Classical path planning approaches and memoryless reinforcement learning often
fail under limited fields of view (FoVs) and occlusions, committing to unsafe or inefficient
maneuvers. We propose a hierarchical navigation framework that integrates a Deep Transformer
Q-Network (DTQN) as a high-level subgoal selector with a modular low-level controller for waypoint
execution. The DTQN consumes short histories of task-aware features, encoding odometry, goal
direction, obstacle proximity, and visibility cues, and outputs Q-values to rank candidate subgoals.
Visibility-aware candidate generation introduces masking and exposure penalties, rewarding the use
of cover and anticipatory safety. A low-level potential field controller then tracks the selected
subgoal, ensuring smooth short-horizon obstacle avoidance. We validate our approach in 2D simulation
and extend it directly to a 3D Unity-ROS environment by projecting point-cloud perception into the
same feature schema, enabling transfer without architectural changes. Results show consistent
improvements over classical planners and RL baselines in success rate, safety margins, and time to
goal, with ablations confirming the value of temporal memory and visibility-aware candidate design.
These findings highlight a generalizable framework for safe navigation under uncertainty, with broad
relevance across robotic platforms.

