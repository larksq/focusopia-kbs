---
doc_type: short
full_text: sources/3473 - Depth Peeling for High-Fidelity Gaussian-Enhanced Surfel Rendering.md
---

# 3473. Depth Peeling for High-Fidelity Gaussian-Enhanced Surfel Rendering

**Source type:** CVPR 2026 accepted paper
**Paper title:** Depth Peeling for High-Fidelity Gaussian-Enhanced Surfel Rendering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ye_Depth_Peeling_for_High-Fidelity_Gaussian-Enhanced_Surfel_Rendering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_Depth_Peeling_for_High-Fidelity_Gaussian-Enhanced_Surfel_Rendering_CVPR_2026_paper.pdf

## Abstract-backed summary

Novel view synthesis has been significantly advanced by NeRFs and 3D Gaussian Splatting (3DGS),
which require ordering volumetric samples or primitives for correct color blending. While the recent
Gaussian-Enhanced Surfels (GES) enable high-performance, sort-free rendering, they suffer from
aliasing artifacts and suboptimal reconstruction. To address these limitations, we propose DP-GES, a
novel representation that combines 2D opaque surfels with semi-transparent boundaries to represent
coarse-scale geometry and appearance, and 3D Gaussians surrounding the surfels to supplement
fine-scale details. We employ Depth Peeling to achieve accurate per-pixel ordering for surfel
rendering, which enables sort-free Gaussian splatting with correct transmittance modulation,
effectively eliminating aliasing and popping artifacts while facilitating a fully differentiable
joint optimization. Extensive experiments demonstrate that our method achieves superior novel view
synthesis quality and compares favorably against state-of-the-art techniques across a wide range of
scenes.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/3473 - Depth Peeling for High-Fidelity Gaussian-Enhanced Surfel Rendering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ye, Keyang, Wu, Hongzhi, Zhou, Kun

