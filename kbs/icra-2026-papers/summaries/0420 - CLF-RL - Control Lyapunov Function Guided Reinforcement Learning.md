---
doc_type: short
full_text: sources/0420 - CLF-RL - Control Lyapunov Function Guided Reinforcement Learning.md
---

# 0420. CLF-RL: Control Lyapunov Function Guided Reinforcement Learning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** CLF-RL: Control Lyapunov Function Guided Reinforcement Learning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2508.09354v2
- PDF: https://arxiv.org/pdf/2508.09354v2

## Abstract-backed summary

Reinforcement learning (RL) has shown promise in generating robust locomotion policies for bipedal
robots, but often suffers from tedious reward design and sensitivity to poorly shaped objectives. In
this work, we propose a structured reward shaping framework that leverages model-based trajectory
generation and control Lyapunov functions (CLFs) to guide policy learning. We explore two
model-based planners for generating reference trajectories: a reduced-order linear inverted pendulum
(LIP) model for velocity-conditioned motion planning, and a precomputed gait library based on hybrid
zero dynamics (HZD) using full-order dynamics. These planners define desired end-effector and joint
trajectories, which are used to construct CLF-based rewards that penalize tracking error and
encourage rapid convergence. This formulation provides meaningful intermediate rewards, and is
straightforward to implement once a reference is available. Both the reference trajectories and CLF
shaping are used only during training, resulting in a lightweight policy at deployment. We validate
our method both in simulation and through extensive real-world experiments on a Unitree G1 robot.
CLF-RL demonstrates significantly improved robustness relative to the baseline RL policy and better
performance than a classic tracking reward RL formulation.

## Key concepts

- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/end-effector|End Effector]]
- [[concepts/planning-control|Planning Control]]
- [[concepts/robot-control|Robot Control]]

## Source note

- [[sources/0420 - CLF-RL - Control Lyapunov Function Guided Reinforcement Learning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Kejun Li, Zachary Olkin, Yisong Yue, Aaron D. Ames

