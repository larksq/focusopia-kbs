---
doc_type: source
venue: CVPR 2026
paper_index: 338
---

# 0338. Stochastic Ray Tracing for the Reconstruction of 3D Gaussian Splatting

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Stochastic_Ray_Tracing_for_the_Reconstruction_of_3D_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Stochastic_Ray_Tracing_for_the_Reconstruction_of_3D_Gaussian_Splatting_CVPR_2026_paper.pdf
- Authors: Xu, Peiyu, Zhao, Shuang, Sun, Xin, Mullia, Krishna, Fei, Raymond, Georgiev, Iliyan
- Local PDF: not downloaded

## Linked summary

- [[summaries/0338 - Stochastic Ray Tracing for the Reconstruction of 3D Gaussian Splatting]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Abstract

Ray-tracing-based 3D Gaussian splatting (3DGS) enjoys the generality of supporting non-pinhole
camera models and relightable formulations. However, they are usually lacking in performance,
partially due to the need for depth-based sorting of all intersecting Gaussians along the traced
rays.In this paper, we introduce a sorting-free differentiable stochastic formulation for ray-traced
3DGS, enabling efficient reconstruction and rendering of both standard and relightable 3DGS
scenes.For standard 3DGS, our method offers performance comparable to rasterization-based 3DGS and
outperforms sorting-based ray tracing.For relightable 3DGS, our technique provides higher-quality
reconstructions and renderings thanks to the accurate shadow and shading computation provided by
fully ray-traced shadow and light rays.

