---
doc_type: source
venue: CVPR 2026
paper_index: 1793
---

# 1793. AnchorSplat: Feed-Forward 3D Gaussian Splatting With 3D Geometric Priors

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_AnchorSplat_Feed-Forward_3D_Gaussian_Splatting_With_3D_Geometric_Priors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_AnchorSplat_Feed-Forward_3D_Gaussian_Splatting_With_3D_Geometric_Priors_CVPR_2026_paper.pdf
- Authors: Zhang, Xiaoxue, Zheng, Xiaoxu, Yin, Yixuan, Zhao, Tiao, Tang, Kaihua, Mi, Michael Bi, Xu, Zhan, Chen, Dave Zhenyu
- Local PDF: not downloaded

## Linked summary

- [[summaries/1793 - AnchorSplat - Feed-Forward 3D Gaussian Splatting With 3D Geometric Priors]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]

## Abstract

Recent feed-forward Gaussian reconstruction models adopt a pixel-aligned formulation that maps each
2D pixel to a 3D Gaussian, entangling Gaussian representations tightly with the input images. In
this paper, we propose AnchorSplat, a novel feed-forward 3DGS framework for scene-level
reconstruction that represents the scene directly in 3D space. AnchorSplat introduces an
anchor-aligned Gaussian representation guided by 3D geometric priors (e.g., sparse point clouds,
voxels, or RGB-D point clouds), enabling a more geometry-aware renderable 3D Gaussians that is
independent of image resolution and number of views. This design substantially reduces the number of
required Gaussians, improving computational efficiency while enhancing reconstruction fidelity.
Beyond the anchor-aligned design, we utilize a Gaussian Refiner to adjust the intermediate Gaussians
via merely a few forward passes. Experiments on the ScanNet++ v2 NVS benchmark demonstrate the SOTA
performance, outperforming previous methods with more view-consistent and substantially fewer
Gaussian primitives.

