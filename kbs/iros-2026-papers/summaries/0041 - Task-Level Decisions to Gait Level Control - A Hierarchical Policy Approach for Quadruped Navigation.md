---
doc_type: short
full_text: sources/0041 - Task-Level Decisions to Gait Level Control - A Hierarchical Policy Approach for Quadruped Navigation.md
---

# 0041. Task-Level Decisions to Gait Level Control: A Hierarchical Policy Approach for Quadruped Navigation

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** Task-Level Decisions to Gait Level Control: A Hierarchical Policy Approach for Quadruped Navigation
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.05783v1
- PDF: https://arxiv.org/pdf/2603.05783v1

## Abstract-backed summary

Real-world quadruped navigation is constrained by a scale mismatch between high-level navigation
decisions and low-level gait execution, as well as by instabilities under out-of-distribution
environmental changes. Such variations challenge sim-to-real transfer and can trigger falls when
policies lack explicit interfaces for adaptation. In this paper, we present a hierarchical policy
architecture for quadrupedal navigation, termed Task-level Decision to Gait Control (TDGC). A
low-level policy, trained with reinforcement learning in simulation, delivers gait-conditioned
locomotion and maps task requirements to a compact set of controllable behavior parameters, enabling
robust mode generation and smooth switching. A high-level policy makes task-centric decisions from
sparse semantic or geometric terrain cues and translates them into low-level targets, forming a
traceable decision pipeline without dense maps or high-resolution terrain reconstruction. Different
from end-to-end approaches, our architecture provides explicit interfaces for deployment-time
tuning, fault diagnosis, and policy refinement. We introduce a structured curriculum with
performance-driven progression that expands environmental difficulty and disturbance ranges.
Experiments show higher task success rates on mixed terrains and out-of-distribution tests.

## Key concepts

- [[concepts/approach-quadruped|Approach Quadruped]]
- [[concepts/approach-quadruped-navigation|Approach Quadruped Navigation]]
- [[concepts/approach-quadruped-navigation-world|Approach Quadruped Navigation World]]
- [[concepts/task-level|Task Level]]

## Source note

- [[sources/0041 - Task-Level Decisions to Gait Level Control - A Hierarchical Policy Approach for Quadruped Navigation]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Sijia Li, Haoyu Wang, Shenghai Yuan, Yizhuo Yang, Thien-Minh Nguyen

