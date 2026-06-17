---
doc_type: source
venue: CVPR 2026
paper_index: 3870
---

# 3870. Hierarchical Visual Relocalization with Nearest View Synthesis from Feature Gaussian Splatting

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tao_Hierarchical_Visual_Relocalization_with_Nearest_View_Synthesis_from_Feature_Gaussian_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tao_Hierarchical_Visual_Relocalization_with_Nearest_View_Synthesis_from_Feature_Gaussian_CVPR_2026_paper.pdf
- Authors: Tao, Huaqi, Liu, Bingxi, Chen, Guangcheng, Tang, Fulin, He, Li, Zhang, Hong
- Local PDF: not downloaded

## Linked summary

- [[summaries/3870 - Hierarchical Visual Relocalization with Nearest View Synthesis from Feature Gaussian Splatting]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/feature-matching|Feature Matching]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Abstract

Visual relocalization is a fundamental task in the field of 3D computer vision, estimating a
camera's pose when it revisits a previously known scene. While point-based hierarchical
relocalization methods have shown strong scalability and efficiency, they are often limited by
sparse image observations and weak feature matching. In this work, we propose SplatHLoc, a novel
hierarchical visual relocalization framework that uses Feature Gaussian Splatting as the scene
representation. To address the sparsity of database images, we propose an adaptive viewpoint
retrieval method that synthesizes virtual candidates with viewpoints more closely aligned with the
query, thereby improving the accuracy of initial pose estimation. For feature matching, we observe
that Gaussian-rendered features and those extracted directly from images exhibit different strengths
across the two-stage matching process: the former performs better in the coarse stage, while the
latter proves more effective in the fine stage. Therefore, we introduce a hybrid feature matching
strategy, enabling more accurate and efficient pose estimation. Extensive experiments on both indoor
and outdoor datasets show that SplatHLoc enhances the robustness of visual relocalization, setting a
new state-of-the-art.

