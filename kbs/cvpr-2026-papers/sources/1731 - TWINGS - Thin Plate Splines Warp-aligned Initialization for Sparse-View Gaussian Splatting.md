---
doc_type: source
venue: CVPR 2026
paper_index: 1731
---

# 1731. TWINGS: Thin Plate Splines Warp-aligned Initialization for Sparse-View Gaussian Splatting

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_TWINGS_Thin_Plate_Splines_Warp-aligned_Initialization_for_Sparse-View_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_TWINGS_Thin_Plate_Splines_Warp-aligned_Initialization_for_Sparse-View_Gaussian_Splatting_CVPR_2026_paper.pdf
- Authors: Kim, Hyeseong, Son, Geonhui, Lee, Deukhee, Hwang, Dosik
- Local PDF: not downloaded

## Linked summary

- [[summaries/1731 - TWINGS - Thin Plate Splines Warp-aligned Initialization for Sparse-View Gaussian Splatting]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Abstract

Novel view synthesis from sparse-view inputs poses a significant challenge in 3D computer vision,
particularly for achieving high-quality scene reconstructions with limited viewpoints. We introduce
TWINGS, a framework that enhances 3D Gaussian Splatting (3DGS) by directly addressing point
sparsity. We employ Thin Plate Splines (TPS), a smooth non-rigid deformation model that minimizes
bending energy to estimate a globally coherent warp from control-point correspondences, to align
backprojected points from estimated depth with triangulated 3D control points, yielding calibrated
backprojected points. By sampling these calibrated points near the control points, TWINGS provides a
fast and geometrically accurate initialization for 3DGS, ultimately improving structural detail
preservation and color fidelity in reconstructed scenes. Extensive experiments on DTU, LLFF, and
Mip-NeRF360 demonstrate that TWINGS consistently outperforms existing methods, delivering detailed
and accurate reconstructions under sparse-view scenarios.

