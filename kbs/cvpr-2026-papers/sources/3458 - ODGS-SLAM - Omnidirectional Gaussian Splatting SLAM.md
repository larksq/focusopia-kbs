---
doc_type: source
venue: CVPR 2026
paper_index: 3458
---

# 3458. ODGS-SLAM: Omnidirectional Gaussian Splatting SLAM

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Spiss_ODGS-SLAM_Omnidirectional_Gaussian_Splatting_SLAM_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Spiss_ODGS-SLAM_Omnidirectional_Gaussian_Splatting_SLAM_CVPR_2026_paper.pdf
- Authors: Spiss, Stefan, Hieronimy, Joey, Ritter, Marcel, Harders, Matthias
- Local PDF: not downloaded

## Linked summary

- [[summaries/3458 - ODGS-SLAM - Omnidirectional Gaussian Splatting SLAM]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/slam|SLAM]]
- [[concepts/visual-slam|Visual SLAM]]

## Abstract

This work presents ODGS-SLAM, an omnidirectional simultaneous localization and mapping (SLAM) system
utilizing 3D Gaussian Splatting (3DGS) as the unified representation for tracking and mapping. Thus,
it reconstructs scene geometry from panoramic image sequences (RGB or RGBD) via splats while also
estimating the camera poses. Such a framework is important to understand the full surrounding, e.g.,
for augmented reality applications or autonomous systems. We extended existing 3DGS-SLAM methods to
handle omnidirectional input by including closed-form gradients for mapping and camera pose
estimation, utilizing an equirectangular projection model. To reduce memory footprint, a key frame
removal procedure based on graph analysis is proposed, enabling the application to handle larger
input sizes. For evaluation, we provide a dataset of controlled real-world and synthetic test scenes
(indoor and outdoor), employing a custom developed virtual camera lens. An extensive evaluation
shows that, for camera tracking, the proposed method achieves statistically significant lower ATE
RMSE scores compared to a recent omnidirectional SLAM system, as well as other 3DGS-SLAM frameworks,
while reaching a similar mapping performance.

