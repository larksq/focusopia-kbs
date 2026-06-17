---
doc_type: source
venue: CVPR 2026
paper_index: 3422
---

# 3422. Uncertainty-driven 3D Gaussian Splatting Active Mapping via Anisotropic Visibility Field

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xue_Uncertainty-driven_3D_Gaussian_Splatting_Active_Mapping_via_Anisotropic_Visibility_Field_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xue_Uncertainty-driven_3D_Gaussian_Splatting_Active_Mapping_via_Anisotropic_Visibility_Field_CVPR_2026_paper.pdf
- Authors: Xue, Shangjie, Dill, Jesse, Ahuja, Dhruv, Dellaert, Frank, Tsiotras, Panagiotis, Xu, Danfei
- Local PDF: not downloaded

## Linked summary

- [[summaries/3422 - Uncertainty-driven 3D Gaussian Splatting Active Mapping via Anisotropic Visibility Field]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]

## Abstract

We present Gaussian Splatting Anisotropic Visibility Field (GAVIS), a novel framework for
uncertainty quantification and active mapping in 3DGS. Our key insight is that regions unseen from
the training views yield unreliable predictions from the 3DGS. To address this, we introduce a
principled and efficient method for quantifying the visibility field in 3DGS, defined as the
anisotropic visibility of each particle with respect to the training views, and represented using
spherical harmonics. The resulting visibility field is integrated into a Bayesian Network-based
uncertainty-aware 3DGS rasterizer, enabling real-time (200 FPS) uncertainty quantification for
synthesized views. Active mapping is further performed within a maximum information gain framework
building on this formulation. Extensive experiments across diverse environments demonstrate that
GAVIS consistently and significantly outperforms prior approaches in both accuracy and efficiency.
Moreover, beyond standalone use, our method can be applied post-hoc to improve the performance of
existing approaches.

