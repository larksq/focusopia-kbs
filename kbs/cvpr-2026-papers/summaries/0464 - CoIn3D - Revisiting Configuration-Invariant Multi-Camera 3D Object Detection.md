---
doc_type: short
full_text: sources/0464 - CoIn3D - Revisiting Configuration-Invariant Multi-Camera 3D Object Detection.md
---

# 0464. CoIn3D: Revisiting Configuration-Invariant Multi-Camera 3D Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** CoIn3D: Revisiting Configuration-Invariant Multi-Camera 3D Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kuang_CoIn3D_Revisiting_Configuration-Invariant_Multi-Camera_3D_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kuang_CoIn3D_Revisiting_Configuration-Invariant_Multi-Camera_3D_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-camera 3D object detection (MC3D) has attracted increasing attention with the growing
deployment of multi-sensor physical agents, such as robots and autonomous vehicles. However, MC3D
models still struggle to generalize to unseen platforms with new multi-camera configurations.
Current solutions simply employ a meta-camera for unified representation but lack comprehensive
consideration. In this paper, we revisit this issue and identify that the devil lies in spatial
prior discrepancies across source and target configurations, including different intrinsics,
extrinsics, and array layouts. To address this, we propose CoIn3D, a generalizable MC3D framework
that enables strong transferability from source configurations to unseen target ones. CoIn3D
explicitly incorporates all identified spatial priors into both feature embedding and image
observation through spatial-aware feature modulation (SFM) and camera-aware data augmentation (CDA),
respectively. SFM enriches feature space by integrating four spatial representations, such as focal
length, ground depth, ground gradient, and Plucker coordinate. CDA improves observation diversity
under various configurations via a training-free dynamic novel-view image synthesis scheme.
Extensive experiments demonstrate that CoIn3D achieves strong cross-configuration performance on
landmark datasets such as NuScenes, Waymo, and Lyft, under three dominant MC3D paradigms represented
by BEVDepth, BEVFormer, and PETR.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/0464 - CoIn3D - Revisiting Configuration-Invariant Multi-Camera 3D Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kuang, Zhaonian, Ding, Rui, Wang, Haotian, Zheng, Xinhu, Yang, Meng, Hua, Gang

