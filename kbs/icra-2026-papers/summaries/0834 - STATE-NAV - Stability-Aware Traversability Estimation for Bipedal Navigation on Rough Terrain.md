---
doc_type: short
full_text: sources/0834 - STATE-NAV - Stability-Aware Traversability Estimation for Bipedal Navigation on Rough Terrain.md
---

# 0834. STATE-NAV: Stability-Aware Traversability Estimation for Bipedal Navigation on Rough Terrain

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** STATE-NAV: Stability-Aware Traversability Estimation for Bipedal Navigation on Rough Terrain
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2506.01046v4
- PDF: https://arxiv.org/pdf/2506.01046v4

## Abstract-backed summary

Bipedal robots have advantages in maneuvering human-centered environments, but face greater failure
risk compared to other stable mobile platforms such as wheeled or quadrupedal robots. While
learning-based traversability has been widely studied for these platforms, bipedal traversability
has instead relied on manually designed rules with limited consideration of locomotion stability on
rough terrain. In this work, we present the first learning-based traversability estimation and
risk-sensitive navigation framework for bipedal robots operating in diverse, uneven environments.
TravFormer, a transformer-based neural network, is trained to predict bipedal instability with
uncertainty, enabling risk-aware and adaptive planning. Based on the network, we define
traversability as stability-aware command velocity-the fastest command velocity that keeps
instability below a user-defined limit. This velocity-based traversability is integrated into a
hierarchical planner that combines traversability-informed Rapid Random Tree Star (TravRRT*) for
time-efficient planning and Model Predictive Control (MPC) for safe execution. We validate our
method in MuJoCo simulation and the real world, demonstrating improved navigation performance, with
enhanced robustness and time efficiency across varying terrains compared to existing methods.

## Key concepts

- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/has-been-widely|Has Been Widely]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/state-estimation|State Estimation]]

## Source note

- [[sources/0834 - STATE-NAV - Stability-Aware Traversability Estimation for Bipedal Navigation on Rough Terrain]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ziwon Yoon, Lawrence Y. Zhu, Jingxi Lu, Lu Gan, Ye Zhao

