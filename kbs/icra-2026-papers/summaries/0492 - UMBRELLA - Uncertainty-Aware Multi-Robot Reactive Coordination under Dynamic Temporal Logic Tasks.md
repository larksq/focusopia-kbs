---
doc_type: short
full_text: sources/0492 - UMBRELLA - Uncertainty-Aware Multi-Robot Reactive Coordination under Dynamic Temporal Logic Tasks.md
---

# 0492. UMBRELLA: Uncertainty-Aware Multi-Robot Reactive Coordination under Dynamic Temporal Logic Tasks

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** UMBRELLA: Uncertainty-Aware Multi-Robot Reactive Coordination under Dynamic Temporal Logic Tasks
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.25395v1
- PDF: https://arxiv.org/pdf/2603.25395v1

## Abstract-backed summary

Multi-robot systems can be extremely efficient for accomplishing team-wise tasks by acting
concurrently and collaboratively. However, most existing methods either assume static task features
or simply replan when environmental changes occur. This paper addresses the challenging problem of
coordinating multi-robot systems for collaborative tasks involving dynamic and moving targets. We
explicitly model the uncertainty in target motion prediction via Conformal Prediction(CP), while
respecting the spatial-temporal constraints specified by Linear Temporal Logic (LTL). The proposed
framework (UMBRELLA) combines the Monte Carlo Tree Search (MCTS) over partial plans with
uncertainty-aware rollouts, and introduces a CP-based metric to guide and accelerate the search. The
objective is to minimize the Conditional Value at Risk (CVaR) of the average makespan. For tasks
released online, a receding-horizon planning scheme dynamically adjusts the assignments based on
updated task specifications and motion predictions. Spatial and temporal constraints among the tasks
are always ensured, and only partial synchronization is required for the collaborative tasks during
online execution. Extensive large-scale simulations and hardware experiments demonstrate substantial
reductions in both the average makespan and its variance by 23% and 71%, compared with static
baselines.

## Key concepts

- [[concepts/aware-motion|Aware Motion]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/robot-systems|Robot Systems]]

## Source note

- [[sources/0492 - UMBRELLA - Uncertainty-Aware Multi-Robot Reactive Coordination under Dynamic Temporal Logic Tasks]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Qisheng Zhao, Meng Guo, Hengxuan Du, Lars Lindemann, Zhongkui Li

