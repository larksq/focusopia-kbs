---
doc_type: short
full_text: sources/1007 - Observer�Actor - Active Vision Imitation Learning with Sparse-View Gaussian Splatting.md
---

# 1007. Observer�Actor: Active Vision Imitation Learning with Sparse-View Gaussian Splatting

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Observer�Actor: Active Vision Imitation Learning with Sparse-View Gaussian Splatting
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.18140v2
- PDF: https://arxiv.org/pdf/2511.18140v2

## Abstract-backed summary

We propose Observer Actor (ObAct), a novel framework for active vision imitation learning in which
the observer moves to optimal visual observations for the actor. We study ObAct on a dual-arm
robotic system equipped with wrist-mounted cameras. At test time, ObAct dynamically assigns observer
and actor roles: the observer arm constructs a 3D Gaussian Splatting (3DGS) representation from
three images, virtually explores this to find an optimal camera pose, then moves to this pose; the
actor arm then executes a policy using the observer's observations. This formulation enhances the
clarity and visibility of both the object and the gripper in the policy's observations. As a result,
we enable the training of ambidextrous policies on observations that remain closer to the
occlusion-free training distribution, leading to more robust policies. We study this formulation
with two existing imitation learning methods -- trajectory transfer and behavior cloning -- and
experiments show that ObAct significantly outperforms static-camera setups: trajectory transfer
improves by 145% without occlusion and 233% with occlusion, while behavior cloning improves by 75%
and 143%, respectively. Videos are available at https://obact.github.io.

## Key concepts

- [[concepts/active-perception|Active Perception]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]
- [[concepts/multi-view|Multi View]]

## Source note

- [[sources/1007 - Observer�Actor - Active Vision Imitation Learning with Sparse-View Gaussian Splatting]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yilong Wang, Cheng Qian, Ruomeng Fan, Edward Johns

