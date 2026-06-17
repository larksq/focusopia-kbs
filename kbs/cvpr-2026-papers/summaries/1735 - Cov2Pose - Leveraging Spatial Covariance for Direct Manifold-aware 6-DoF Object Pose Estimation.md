---
doc_type: short
full_text: sources/1735 - Cov2Pose - Leveraging Spatial Covariance for Direct Manifold-aware 6-DoF Object Pose Estimation.md
---

# 1735. Cov2Pose: Leveraging Spatial Covariance for Direct Manifold-aware 6-DoF Object Pose Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cov2Pose: Leveraging Spatial Covariance for Direct Manifold-aware 6-DoF Object Pose Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ousalah_Cov2Pose_Leveraging_Spatial_Covariance_for_Direct_Manifold-aware_6-DoF_Object_Pose_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ousalah_Cov2Pose_Leveraging_Spatial_Covariance_for_Direct_Manifold-aware_6-DoF_Object_Pose_CVPR_2026_paper.pdf

## Abstract-backed summary

In this paper, we address the problem of 6-DoF object pose estimation from a single RGB image.
Indirect methods that typically predict intermediate 2D keypoints, followed by a Perspective-n-Point
solver, have shown great performance. Direct approaches, which regress the pose in an end-to-end
manner, are usually computationally more efficient but less accurate. However, direct pose
regression heads rely on globally pooled features, ignoring spatial second-order statistics despite
their informativeness in pose prediction. They also predict, in most cases, discontinuous pose
representations that lack robustness. Herein, we therefore propose a covariance-pooled
representation that encodes convolutional feature distributions as a symmetric positive definite
(SPD) matrix. Moreover, we propose a novel pose encoding in the form of an SPD matrix via its
Cholesky decomposition. Pose is then regressed in an end-to-end manner with a manifold-aware network
head, taking into account the Riemannian geometry of SPD matrices. Experiments and ablations
consistently demonstrate the relevance of second-order pooling and continuous representations for
direct pose regression, including under partial occlusion.

## Key concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/6d-pose-estimation|6D Pose Estimation]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/visual-slam|Visual SLAM]]

## Source note

- [[sources/1735 - Cov2Pose - Leveraging Spatial Covariance for Direct Manifold-aware 6-DoF Object Pose Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ousalah, Nassim Ali, Rostami, Peyman, Gaudillière, Vincent, Koumandakis, Emmanuel, Kacem, Anis, Ghorbel, Enjie, Aouada, Djamila

