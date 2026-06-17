---
doc_type: short
full_text: sources/1228 - HiCrowd - Hierarchical Crowd Flow Alignment for Dense Human Environments.md
---

# 1228. HiCrowd: Hierarchical Crowd Flow Alignment for Dense Human Environments

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** HiCrowd: Hierarchical Crowd Flow Alignment for Dense Human Environments
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.05608v3
- PDF: https://arxiv.org/pdf/2602.05608v3

## Abstract-backed summary

Navigating through dense human crowds remains a significant challenge for mobile robots. A key issue
is the freezing robot problem, where the robot struggles to find safe motions and becomes stuck
within the crowd. To address this, we propose HiCrowd, a hierarchical framework that integrates
reinforcement learning (RL) with model predictive control (MPC). HiCrowd leverages surrounding
pedestrian motion as guidance, enabling the robot to align with compatible crowd flows. A high-level
RL policy generates a follow point to align the robot with a suitable pedestrian group, while a
low-level MPC safely tracks this guidance with short horizon planning. The method combines long-term
crowd aware decision making with safe short-term execution. We evaluate HiCrowd against reactive and
learning-based baselines in offline setting (replaying recorded human trajectories) and online
setting (human trajectories are updated to react to the robot in simulation). Experiments on a
real-world dataset and a synthetic crowd dataset show that our method outperforms in navigation
efficiency and safety, while reducing freezing behaviors. We further validate through real-world
deployment in a public museum and Expo 2025 Osaka, where it navigates dense pedestrian flows without
retraining, demonstrating robust and socially aware behavior. Our results suggest that leveraging
human motion as guidance, rather than treating humans solely as dynamic obstacles, provides a
powerful principle for safe and efficient robot navigation in crowds. Project code and demos are
available at https://github.com/test-bai-cpu/HiCrowd.

## Key concepts

- [[concepts/dynamic-environments|Dynamic Environments]]
- [[concepts/environments-remains|Environments Remains]]
- [[concepts/environments-where|Environments Where]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/1228 - HiCrowd - Hierarchical Crowd Flow Alignment for Dense Human Environments]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yufei Zhu, Shih-Min Yang, Martin Magnusson, Allan Wang

