---
doc_type: short
full_text: sources/1251 - Adaptive Legged Locomotion Via Online Learning for Model Predictive Control.md
---

# 1251. Adaptive Legged Locomotion Via Online Learning for Model Predictive Control

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Adaptive Legged Locomotion Via Online Learning for Model Predictive Control
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.15626v2
- PDF: https://arxiv.org/pdf/2510.15626v2

## Abstract-backed summary

We provide an algorithm for adaptive legged locomotion via online learning and model predictive
control. The algorithm is composed of two interacting modules: model predictive control (MPC) and
online learning of residual dynamics. The residual dynamics can represent modeling errors and
external disturbances. We are motivated by the future of autonomy where quadrupeds will autonomously
perform complex tasks despite real-world unknown uncertainty, such as unknown payload and uneven
terrains. The algorithm uses random Fourier features to approximate the residual dynamics in
reproducing kernel Hilbert spaces. Then, it employs MPC based on the current learned model of the
residual dynamics. The model is updated online in a self-supervised manner using least squares based
on the data collected while controlling the quadruped. The algorithm enjoys sublinear
\textit{dynamic regret}, defined as the suboptimality against an optimal clairvoyant controller that
knows how the residual dynamics. We validate our algorithm in Gazebo and MuJoCo simulations, where
the quadruped aims to track reference trajectories. The Gazebo simulations include constant unknown
external forces up to $12\boldsymbol{g}$, where $\boldsymbol{g}$ is the gravity vector, in flat
terrain, slope terrain with $20\degree$ inclination, and rough terrain with $0.25m$ height
variation. The MuJoCo simulations include time-varying unknown disturbances with payload up to
$8~kg$ and time-varying ground friction coefficients in flat terrain.

## Key concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/time-control|Time Control]]

## Source note

- [[sources/1251 - Adaptive Legged Locomotion Via Online Learning for Model Predictive Control]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Hongyu Zhou, Xiaoyu Zhang, Vasileios Tzoumas

