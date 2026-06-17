---
doc_type: short
full_text: sources/3332 - RPGFusion - 4D Radar Prior-Guided Multi-Modal Fusion for 3D Detection.md
---

# 3332. RPGFusion: 4D Radar Prior-Guided Multi-Modal Fusion for 3D Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** RPGFusion: 4D Radar Prior-Guided Multi-Modal Fusion for 3D Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qiu_RPGFusion_4D_Radar_Prior-Guided_Multi-Modal_Fusion_for_3D_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qiu_RPGFusion_4D_Radar_Prior-Guided_Multi-Modal_Fusion_for_3D_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate 3D object detection in autonomous driving relies on effectively combining complementary
information from multiple sensors. 4D millimeter-wave radar provides sparse yet physically reliable
measurements, whose potential for enhancing sensor fusion has not been fully utilized. In this work,
we propose Radar Prior Guided Fusion(RPGFusion), a practical 4D radar-camera fusion framework. We
first generate radar prior maps that encode spatial confidence and depth cues. These priors guide
image feature sampling while preventing the uneven BEV feature distribution (near-dense, far-sparse)
caused by Lift-Splat-Shoot view transformation. To address the sparsity and noise inherent in point
clouds, we adopt a hybrid robust encoding and sparse-to-dense feature propagation. We further
introduce spatial alignment and semantic fusion modules to reconcile geometric and semantic
differences between modalities, yielding more consistent and complementary BEV representations.
Extensive experiments on the public View-of-Delft and TJ4DRadSet show that RPGFusion outperforms
prior radar-camera fusion methods, achieving SOTA performance. Our work not only uses 4D radar
signals to guide image BEV queries, but also enables robust radar feature encoding and densification
for 3D perception, demonstrating the strong potential of 4D radar.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/earth-observation|Earth Observation]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/3332 - RPGFusion - 4D Radar Prior-Guided Multi-Modal Fusion for 3D Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qiu, Xin, Liu, Wenjie

