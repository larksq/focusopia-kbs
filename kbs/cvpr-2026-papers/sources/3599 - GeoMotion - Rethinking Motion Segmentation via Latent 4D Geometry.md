---
doc_type: source
venue: CVPR 2026
paper_index: 3599
---

# 3599. GeoMotion: Rethinking Motion Segmentation via Latent 4D Geometry

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_GeoMotion_Rethinking_Motion_Segmentation_via_Latent_4D_Geometry_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_GeoMotion_Rethinking_Motion_Segmentation_via_Latent_4D_Geometry_CVPR_2026_paper.pdf
- Authors: He, Xiankang, Lin, Peile, Cui, Ying, Guo, Dongyan, Shen, Chunhua, Zhang, Xiaoqin
- Local PDF: not downloaded

## Linked summary

- [[summaries/3599 - GeoMotion - Rethinking Motion Segmentation via Latent 4D Geometry]]

## Concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/feature-matching|Feature Matching]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Motion segmentation in dynamic scenes is highly challenging, as conventional methods heavily rely on
estimating camera poses and point correspondences from inherently noisy motion cues. Existing
statistical inference or iterative optimization techniques that struggle to mitigate the cumulative
errors in multi-stage pipelines often lead to limited performance or high computational cost. In
contrast, we propose a fully learning-based approach that directly infers moving objects from latent
feature representations via attention mechanisms, thus enabling end-to-end feed-forward motion
segmentation. Our key insight is to bypass explicit correspondence estimation and instead let the
model learn to implicitly disentangle object and camera motion. Supported by recent advances in 4D
scene geometry reconstruction (e.g., \pi^3), the proposed method leverages reliable camera poses and
rich spatial-temporal priors, which ensure stable training and robust inference for the model.
Extensive experiments demonstrate that by eliminating complex pre-processing and iterative
refinement, our approach achieves state-of-the-art motion segmentation performance with high
efficiency. The code is available at:https://github.com/zjutcvg/GeoMotion.

