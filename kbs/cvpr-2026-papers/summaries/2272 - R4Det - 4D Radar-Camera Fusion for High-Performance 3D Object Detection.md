---
doc_type: short
full_text: sources/2272 - R4Det - 4D Radar-Camera Fusion for High-Performance 3D Object Detection.md
---

# 2272. R4Det: 4D Radar-Camera Fusion for High-Performance 3D Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** R4Det: 4D Radar-Camera Fusion for High-Performance 3D Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xia_R4Det_4D_Radar-Camera_Fusion_for_High-Performance_3D_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xia_R4Det_4D_Radar-Camera_Fusion_for_High-Performance_3D_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

4D radar-camera sensing configuration has gained increasing importance in autonomous driving.
However, existing 3D object detection methods that fuse 4D Radar and camera data confront several
challenges. First, their absolute depth estimation module is not robust and accurate enough, leading
to inaccurate 3D localization. Second, the performance of their temporal fusion module will degrade
dramatically or even fail when the ego vehicle's pose is missing or inaccurate. Third, for some
small objects, the sparse radar point clouds may completely fail to reflect from their surfaces. In
such cases, detection must rely solely on visual unimodal priors. To address these limitations, we
propose R4Det, which enhances depth estimation quality via the Panoramic Depth Fusion module,
enabling mutual reinforcement between absolute and relative depth. For temporal fusion, we design a
Deformable Gated Temporal Fusion module that does not rely on the ego vehicle's pose. In addition,
we built an Instance-Guided Dynamic Refinement module that extracts semantic prototypes from 2D
instance guidance. Experiments show that R4Det achieves state-of-the-art 3D object detection results
on the TJ4DRadSet and VoD datasets.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/2272 - R4Det - 4D Radar-Camera Fusion for High-Performance 3D Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xia, Zhongyu, Tang, Yousen, Wang, Yongtao, Wang, Zhifeng, Qin, Weijun

