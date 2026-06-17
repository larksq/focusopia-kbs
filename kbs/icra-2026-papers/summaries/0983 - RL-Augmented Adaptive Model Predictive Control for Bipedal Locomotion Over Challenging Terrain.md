---
doc_type: short
full_text: sources/0983 - RL-Augmented Adaptive Model Predictive Control for Bipedal Locomotion Over Challenging Terrain.md
---

# 0983. RL-Augmented Adaptive Model Predictive Control for Bipedal Locomotion Over Challenging Terrain

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** RL-Augmented Adaptive Model Predictive Control for Bipedal Locomotion Over Challenging Terrain
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.18466v1
- PDF: https://arxiv.org/pdf/2509.18466v1

## Abstract-backed summary

Model predictive control (MPC) has demonstrated effectiveness for humanoid bipedal locomotion;
however, its applicability in challenging environments, such as rough and slippery terrain, is
limited by the difficulty of modeling terrain interactions. In contrast, reinforcement learning (RL)
has achieved notable success in training robust locomotion policies over diverse terrain, yet it
lacks guarantees of constraint satisfaction and often requires substantial reward shaping. Recent
efforts in combining MPC and RL have shown promise of taking the best of both worlds, but they are
primarily restricted to flat terrain or quadrupedal robots. In this work, we propose an RL-augmented
MPC framework tailored for bipedal locomotion over rough and slippery terrain. Our method
parametrizes three key components of single-rigid-body-dynamics-based MPC: system dynamics, swing
leg controller, and gait frequency. We validate our approach through bipedal robot simulations in
NVIDIA IsaacLab across various terrains, including stairs, stepping stones, and low-friction
surfaces. Experimental results demonstrate that our RL-augmented MPC framework produces
significantly more adaptive and robust behaviors compared to baseline MPC and RL.

## Key concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/robot-control|Robot Control]]

## Source note

- [[sources/0983 - RL-Augmented Adaptive Model Predictive Control for Bipedal Locomotion Over Challenging Terrain]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Junnosuke Kamohara, Feiyang Wu, Chinmayee Wamorkar, Seth Hutchinson, Ye Zhao

