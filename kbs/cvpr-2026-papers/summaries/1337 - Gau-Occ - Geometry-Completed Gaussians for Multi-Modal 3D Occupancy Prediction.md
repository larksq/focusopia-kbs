---
doc_type: short
full_text: sources/1337 - Gau-Occ - Geometry-Completed Gaussians for Multi-Modal 3D Occupancy Prediction.md
---

# 1337. Gau-Occ: Geometry-Completed Gaussians for Multi-Modal 3D Occupancy Prediction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Gau-Occ: Geometry-Completed Gaussians for Multi-Modal 3D Occupancy Prediction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lv_Gau-Occ_Geometry-Completed_Gaussians_for_Multi-Modal_3D_Occupancy_Prediction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lv_Gau-Occ_Geometry-Completed_Gaussians_for_Multi-Modal_3D_Occupancy_Prediction_CVPR_2026_paper.pdf

## Abstract-backed summary

3D semantic occupancy prediction is crucial for autonomous driving, yet vision-only approaches
suffer from weak geometric cues, and existing multi-modal frameworks often depend on dense voxel or
BEV tensors that impose heavy computational cost. We present Gau-Occ, a multi-modal framework that
models the scene as a compact collection of semantic 3D Gaussians, enabling geometry-guided fusion
without dense volumetric processing. To enhance geometric completeness, a learned LiDAR Completion
Diffuser (LCD) trained on real-world priors recovers missing structures from sparse LiDAR, and the
completed points are encoded as semantic Gaussian anchors. To further integrate multi-view image
semantics, we introduce Gaussian Anchor Fusion (GAF), a geometry-aligned aggregation module that
performs anchor-guided 2D sampling, local neighborhood encoding, and cross-modal alignment. By
constructing locally aggregated Gaussian descriptors that capture spatial consistency and semantic
discriminability, GAF facilitates accurate feature association across modalities. Through
anchor-driven refinement of Gaussian attributes, Occ-GS supports detailed 3D occupancy prediction.
Extensive experiments across challenging benchmarks demonstrate that Occ-GS achieves
state-of-the-art performance.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/semantic-occupancy-prediction|Semantic Occupancy Prediction]]

## Source note

- [[sources/1337 - Gau-Occ - Geometry-Completed Gaussians for Multi-Modal 3D Occupancy Prediction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lv, Chengxin, Li, Yihui, Yang, Hongyu, Wang, YunHong

