---
doc_type: short
full_text: sources/0158 - Swimming under Constraints - A Safe Reinforcement Learning Framework for Quadrupedal Bio-Inspired Propulsion.md
---

# 0158. Swimming under Constraints: A Safe Reinforcement Learning Framework for Quadrupedal Bio-Inspired Propulsion

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Swimming under Constraints: A Safe Reinforcement Learning Framework for Quadrupedal Bio-Inspired Propulsion
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.04073v1
- PDF: https://arxiv.org/pdf/2603.04073v1

## Abstract-backed summary

Bio-inspired aquatic propulsion offers high thrust and maneuverability but is prone to destabilizing
forces such as lift fluctuations, which are further amplified by six-degree-of-freedom (6-DoF) fluid
coupling. We formulate quadrupedal swimming as a constrained optimization problem that maximizes
forward thrust while minimizing destabilizing fluctuations. Our proposed framework, Accelerated
Constrained Proximal Policy Optimization with a PID-regulated Lagrange multiplier (ACPPO-PID),
enforces constraints with a PID-regulated Lagrange multiplier, accelerates learning via conditional
asymmetric clipping, and stabilizes updates through cycle-wise geometric aggregation. Initialized
with imitation learning and refined through on-hardware towing-tank experiments, ACPPO-PID produces
control policies that transfer effectively to quadrupedal free-swimming trials. Results demonstrate
improved thrust efficiency, reduced destabilizing forces, and faster convergence compared with
state-of-the-art baselines, underscoring the importance of constraint-aware safe RL for robust and
generalizable bio-inspired locomotion in complex fluid environments.

## Key concepts

- [[concepts/advances-reinforcement|Advances Reinforcement]]
- [[concepts/bio-inspired|Bio Inspired]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]

## Source note

- [[sources/0158 - Swimming under Constraints - A Safe Reinforcement Learning Framework for Quadrupedal Bio-Inspired Propulsion]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Xinyu Cui, Fei Han, Hang Xu, Yongcheng Zeng, Luoyang Sun, Ruizhi Zhang, Jian Zhao, Haifeng Zhang, Weikun Li, Hao Chen, Jun Wang, Dixia Fan

