---
doc_type: short
full_text: sources/3584 - Clay-to-Stone - Phase-wise 3D Gaussian Splatting for Monocular Articulated Hand-Object Manipulation Modeling.md
---

# 3584. Clay-to-Stone: Phase-wise 3D Gaussian Splatting for Monocular Articulated Hand-Object Manipulation Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** Clay-to-Stone: Phase-wise 3D Gaussian Splatting for Monocular Articulated Hand-Object Manipulation Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Clay-to-Stone_Phase-wise_3D_Gaussian_Splatting_for_Monocular_Articulated_Hand-Object_Manipulation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Clay-to-Stone_Phase-wise_3D_Gaussian_Splatting_for_Monocular_Articulated_Hand-Object_Manipulation_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding interacting hand-object from monocular videos is crucial for immersive and dexterous
interactions in AR/VR and robotic applications. However, existing monocular reconstruction methods
primarily assume rigid grasping and static object geometry. When applied to articulated
manipulations, the continuous joint rotations and frequent component deformations introduce a strong
coupling between shape and motion, leading to severe ambiguity and instability in articulation
optimization under monocular observation. To address this challenge, we propose a Clay-to-Stone
dual-phase framework, modeling the articulated manipulation at hierarchical granularities, enabling
a progression from flexible semantic exploration to structured articulation recovery. In the CLAY
phase, our method performs fine-grained control over geometric deformation, guided by inter-part
semantic correlation learning. As semantic and motion priors emerge, the STONE phase enforces rigid
constraints to consolidate articulated structures and explicitly estimates motion parameters.
Experiments on a real-world manipulation dataset show that our method achieves state-of-the-art
reconstruction quality and plausible articulation modeling from monocular videos. Code is available
at https://github.com/ru1ven/ARGS.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-hand-modeling|3D Hand Modeling]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]

## Source note

- [[sources/3584 - Clay-to-Stone - Phase-wise 3D Gaussian Splatting for Monocular Articulated Hand-Object Manipulation Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Xingyu, Ren, Pengfei, Qi, Qi, Sun, Haifeng, Zhuang, Zirui, Liao, Jianxin, Wang, Jingyu

