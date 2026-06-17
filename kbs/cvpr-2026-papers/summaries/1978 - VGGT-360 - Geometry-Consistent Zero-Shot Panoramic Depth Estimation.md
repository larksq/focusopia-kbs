---
doc_type: short
full_text: sources/1978 - VGGT-360 - Geometry-Consistent Zero-Shot Panoramic Depth Estimation.md
---

# 1978. VGGT-360: Geometry-Consistent Zero-Shot Panoramic Depth Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** VGGT-360: Geometry-Consistent Zero-Shot Panoramic Depth Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yuan_VGGT-360_Geometry-Consistent_Zero-Shot_Panoramic_Depth_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yuan_VGGT-360_Geometry-Consistent_Zero-Shot_Panoramic_Depth_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper presents VGGT-360, a novel training-free framework for zero-shot, geometry-consistent
panoramic depth estimation. Unlike prior view-independent training-free approaches, VGGT-360
reformulates the task as panoramic reprojection over multi-view reconstructed 3D models by
leveraging the intrinsic 3D consistency of VGGT-like foundation models, thereby unifying fragmented
per-view reasoning into a coherent panoramic understanding. To achieve robust and accurate
estimation, VGGT-360 integrates three plug-and-play modules that form a unified
panorama-to-3D-to-depth framework: (i) Uncertainty-guided adaptive projection slices panoramas into
perspective views to bridge the domain gap between panoramic inputs and VGGT's perspective prior. It
estimates gradient-based uncertainty to allocate denser views to geometry-poor regions, yielding
geometry-informative inputs for VGGT. (ii) Structure-saliency enhanced attention strengthens VGGT's
robustness during 3D reconstruction by injecting structure-aware confidence into its attention
layers, guiding focus toward geometrically reliable regions and enhancing cross-view coherence.
(iii) Correlation-weighted 3D model correction refines the reconstructed 3D model by reweighting
overlapping points using attention-inferred correlation scores, providing a consistent geometric
basis for accurate panoramic reprojection. Extensive experiments show that VGGT-360 outperforms both
trained and training-free state-of-the-art methods across multiple resolutions and diverse indoor
and outdoor datasets. The code is available at https://github.com/Yuanjiayii/VGGT-360.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/1978 - VGGT-360 - Geometry-Consistent Zero-Shot Panoramic Depth Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yuan, Jiayi, Jiang, Haobo, Soh, De Wen, Zhao, Na

