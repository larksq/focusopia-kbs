---
doc_type: source
venue: ICRA 2026
paper_index: 350
---

# 0350. Reinforcement Learning for Active Perception in Autonomous Navigation

## Provenance

- arXiv: http://arxiv.org/abs/2602.01266v1
- PDF: https://arxiv.org/pdf/2602.01266v1
- Authors: Grzegorz Malczyk, Mihir Kulkarni, Kostas Alexis
- Local PDF: not downloaded

## Linked summary

- [[summaries/0350 - Reinforcement Learning for Active Perception in Autonomous Navigation]]

## Concepts

- [[concepts/active-perception|Active Perception]]
- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/navigation-complex|Navigation Complex]]
- [[concepts/perception-control|Perception Control]]

## Abstract

This paper addresses the challenge of active perception within autonomous navigation in complex,
unknown environments. Revisiting the foundational principles of active perception, we introduce an
end-to-end reinforcement learning framework in which a robot must not only reach a goal while
avoiding obstacles, but also actively control its onboard camera to enhance situational awareness.
The policy receives observations comprising the robot state, the current depth frame, and a
particularly local geometry representation built from a short history of depth readings. To couple
collision-free motion planning with information-driven active camera control, we augment the
navigation reward with a voxel-based information metric. This enables an aerial robot to learn a
robust policy that balances goal-directed motion with exploratory sensing. Extensive evaluation
demonstrates that our strategy achieves safer flight compared to using fixed, non-actuated camera
baselines while also inducing intrinsic exploratory behaviors.

