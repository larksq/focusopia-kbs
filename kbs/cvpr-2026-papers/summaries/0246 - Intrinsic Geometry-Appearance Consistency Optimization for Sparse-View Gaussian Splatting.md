---
doc_type: short
full_text: sources/0246 - Intrinsic Geometry-Appearance Consistency Optimization for Sparse-View Gaussian Splatting.md
---

# 0246. Intrinsic Geometry-Appearance Consistency Optimization for Sparse-View Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** Intrinsic Geometry-Appearance Consistency Optimization for Sparse-View Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiong_Intrinsic_Geometry-Appearance_Consistency_Optimization_for_Sparse-View_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiong_Intrinsic_Geometry-Appearance_Consistency_Optimization_for_Sparse-View_Gaussian_Splatting_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting (3DGS) represents scenes through primitives with coupled intrinsic properties:
geometric attributes (position, covariance, opacity) and appearance attributes (view-dependent
color). Faithful reconstruction requires intrinsic geometry-appearance consistency, where geometry
accurately captures 3D structure while appearance reflects photometry. However, sparse observations
lead to appearance overfitting and underconstrained geometry, causing severe novel-view artifacts.
We present ICO-GS (Intrinsic Geometry-Appearance Consistency Optimization for 3DGS), a principled
framework that enforces this consistency through tightly coupled geometric regularization and
appearance learning. Our approach first regularizes geometry via feature-based multi-view
photometric constraints by employing pixel-wise top-k selection to handle occlusions and edge-aware
smoothness to preserve sharp structures. Then appearance is coupled with geometry through
cycle-consistency depth filtering, which identifies reliable regions to synthesize virtual views
that propagate geometric correctness into appearance optimization. Experiments on LLFF, DTU, and
Blender show ICO-GS consistently outperforms existing sparse-view baselines, particularly in
challenging weakly-textured regions.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/0246 - Intrinsic Geometry-Appearance Consistency Optimization for Sparse-View Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiong, Kaiqiang, Peng, Rui, Wu, Jiahao, Wang, Zhanke, Liang, Jie, Zheng, Xiaoyun, Gao, Feng, Wang, Ronggang

