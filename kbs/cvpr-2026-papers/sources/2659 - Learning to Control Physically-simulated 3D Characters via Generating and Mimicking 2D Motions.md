---
doc_type: source
venue: CVPR 2026
paper_index: 2659
---

# 2659. Learning to Control Physically-simulated 3D Characters via Generating and Mimicking 2D Motions

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Learning_to_Control_Physically-simulated_3D_Characters_via_Generating_and_Mimicking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Learning_to_Control_Physically-simulated_3D_Characters_via_Generating_and_Mimicking_CVPR_2026_paper.pdf
- Authors: Li, Jianan, Chen, Xiao, Huang, Tao, Wong, Tien-Tsin
- Local PDF: not downloaded

## Linked summary

- [[summaries/2659 - Learning to Control Physically-simulated 3D Characters via Generating and Mimicking 2D Motions]]

## Concepts

- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/single-object-tracking|Single Object Tracking]]

## Abstract

Video data is more cost-effective than motion capture data for learning 3D character controllers,
yet using it to generate realistic and physically plausible motions remains challenging. Previous
approaches typically rely on off-the-shelf motion reconstruction techniques to extract 3D kinematic
trajectories for physics-based imitation. However, these approaches are fundamentally limited by the
physical implausibility of the estimated motions and lack a unified framework for handling non-human
subjects and complex human-object interactions (HOI). We tackle this challenge by introducing
Mimic2DM, a novel motion imitation framework that learns the control policy directly and solely from
2D motions extracted from videos. By formulating a 2D motion tracking objective, we train a general
single-view tracking policy capable of imitating arbitrary reference motions in a physics simulation
using exclusively 2D data. Furthermore, by training on 2D motions from diverse viewpoints, our
view-agnostic policy implicitly learns 3D motion structures, allowing it to perform full 3D motion
tracking simply by aggregating multiple views. To extend this capability, we integrate the tracking
policy with an autoregressive transformer-based 2D motion generator, constructing a hierarchical
control framework capable of long-horizon motion synthesis and interactive control. We show that the
proposed approach is versatile and effectively synthesizes physically plausible and diverse motions
across a range of domains, including dancing, soccer dribbling, and animal locomotion, without any
reliance on explicit 3D motion data.

