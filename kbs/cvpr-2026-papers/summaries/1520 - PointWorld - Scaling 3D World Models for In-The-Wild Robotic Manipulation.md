---
doc_type: short
full_text: sources/1520 - PointWorld - Scaling 3D World Models for In-The-Wild Robotic Manipulation.md
---

# 1520. PointWorld: Scaling 3D World Models for In-The-Wild Robotic Manipulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** PointWorld: Scaling 3D World Models for In-The-Wild Robotic Manipulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_PointWorld_Scaling_3D_World_Models_for_In-The-Wild_Robotic_Manipulation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_PointWorld_Scaling_3D_World_Models_for_In-The-Wild_Robotic_Manipulation_CVPR_2026_paper.pdf

## Abstract-backed summary

Humans anticipate, from a glance and a contemplated action of their bodies, how the 3D world will
respond, a capability that is equally vital for robotic manipulation. We introduce PointWorld, a
large pre-trained 3D world model that unifies state and action in a shared 3D space as 3D point
flows: given one or few RGB-D images and a sequence of low-level robot action commands, PointWorld
forecasts per-pixel displacements in 3D that respond to the given actions. By representing actions
as 3D point flows instead of embodiment-specific action spaces (e.g., joint positions), this
formulation directly conditions on physical geometries of robots while seamlessly integrating
learning across embodiments. To train our 3D world model, we curate a large-scale dataset spanning
real and simulated robotic manipulation in open-world environments, enabled by recent advances in 3D
vision and simulated environments, totaling about 2M trajectories and 500 hours across a single-arm
Franka and a bimanual humanoid. Through rigorous, large-scale empirical studies of backbones, action
representations, learning objectives, partial observability, data mixtures, domain transfers, and
scaling, we distill design principles for large-scale 3D world modeling. With a real-time (0.1s)
inference speed, PointWorld can be efficiently integrated in the model-predictive control (MPC)
framework for manipulation. We demonstrate that a single pre-trained checkpoint enables a real-world
Franka robot to perform rigid-body pushing, deformable and articulated object manipulation, and tool
use, without requiring any demonstrations or post-training and all from a single image captured
in-the-wild.

## Key concepts

- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/1520 - PointWorld - Scaling 3D World Models for In-The-Wild Robotic Manipulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Wenlong, Chao, Yu-Wei, Mousavian, Arsalan, Liu, Ming-Yu, Fox, Dieter, Mo, Kaichun, Fei-Fei, Li

