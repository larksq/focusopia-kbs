---
doc_type: short
full_text: sources/0421 - Morphogenetic Assembly and Adaptive Control for Heterogeneous Modular Robots.md
---

# 0421. Morphogenetic Assembly and Adaptive Control for Heterogeneous Modular Robots

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Morphogenetic Assembly and Adaptive Control for Heterogeneous Modular Robots
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.10561v1
- PDF: https://arxiv.org/pdf/2602.10561v1

## Abstract-backed summary

This paper presents a closed-loop automation framework for heterogeneous modular robots, covering
the full pipeline from morphological construction to adaptive control. In this framework, a mobile
manipulator handles heterogeneous functional modules including structural, joint, and wheeled
modules to dynamically assemble diverse robot configurations and provide them with immediate
locomotion capability. To address the state-space explosion in large-scale heterogeneous
reconfiguration, we propose a hierarchical planner: the high-level planner uses a bidirectional
heuristic search with type-penalty terms to generate module-handling sequences, while the low level
planner employs A* search to compute optimal execution trajectories. This design effectively
decouples discrete configuration planning from continuous motion execution. For adaptive motion
generation of unknown assembled configurations, we introduce a GPU accelerated Annealing-Variance
Model Predictive Path Integral (MPPI) controller. By incorporating a multi stage variance annealing
strategy to balance global exploration and local convergence, the controller enables
configuration-agnostic, real-time motion control. Large scale simulations show that the type-penalty
term is critical for planning robustness in heterogeneous scenarios. Moreover, the greedy heuristic
produces plans with lower physical execution costs than the Hungarian heuristic. The proposed
annealing-variance MPPI significantly outperforms standard MPPI in both velocity tracking accuracy
and control frequency, achieving real time control at 50 Hz. The framework validates the full-cycle
process, including module assembly, robot merging and splitting, and dynamic motion generation.

## Key concepts

- [[concepts/enables-robots|Enables Robots]]
- [[concepts/mobile-robots|Mobile Robots]]
- [[concepts/robots-this|Robots This]]
- [[concepts/time-control|Time Control]]

## Source note

- [[sources/0421 - Morphogenetic Assembly and Adaptive Control for Heterogeneous Modular Robots]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Chongxi Meng, Da Zhao, Yifei Zhao, Minghao Zeng, Yanmin Zhou, Zhipeng Wang, Bin He

