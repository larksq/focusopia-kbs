---
doc_type: source
venue: CVPR 2026
paper_index: 3382
---

# 3382. VIRAL: Visual Sim-to-Real at Scale for Humanoid Loco-Manipulation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_VIRAL_Visual_Sim-to-Real_at_Scale_for_Humanoid_Loco-Manipulation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_VIRAL_Visual_Sim-to-Real_at_Scale_for_Humanoid_Loco-Manipulation_CVPR_2026_paper.pdf
- Authors: He, Tairan, Wang, Zi, Xue, Haoru, Ben, Qingwei, Luo, Zhengyi, Xiao, Wenli, Yuan, Ye, Da, Xingye, Castañeda, Fernando, Sastry, Shankar, Liu, Changliu, Shi, Guanya, Fan, Linxi, Zhu, Yuke
- Local PDF: not downloaded

## Linked summary

- [[summaries/3382 - VIRAL - Visual Sim-to-Real at Scale for Humanoid Loco-Manipulation]]

## Concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

A key barrier to the real-world deployment of humanoid robots is the lack of autonomous
loco-manipulation skills. We introduce VIRAL, a visual sim-to-real framework that learns humanoid
loco-manipulation entirely in simulation and deploys it zero-shot to real hardware. VIRAL follows a
teacher-student design: a privileged RL teacher, operating on full state, learns long-horizon
loco-manipulation using a delta action space and reference state initialization. A vision-based
student policy is then distilled from the teacher via large-scale simulation with tiled rendering,
trained with a mixture of online DAgger and behavior cloning. We find that compute scale is
critical: scaling simulation to tens of GPUs (up to 64) makes both teacher and student training
reliable, while low-compute regimes often fail. To bridge the sim-to-real gap, VIRAL combines
large-scale visual domain randomization--over lighting, materials, camera parameters, image quality,
and sensor delays--with real-to-sim alignment of the dexterous hand and cameras. Deployed on a
Unitree G1 humanoid, the resulting RGB-based policy performs continuous loco-manipulation for up to
54 cycles, generalizing to diverse spatial and appearance variations without any real-world
fine-tuning, and approaching expert-level teleoperation performance. Extensive ablations dissect the
key design choices required to make RGB-based humanoid loco-manipulation work in practice.

