---
doc_type: short
full_text: sources/0338 - Stochastic Ray Tracing for the Reconstruction of 3D Gaussian Splatting.md
---

# 0338. Stochastic Ray Tracing for the Reconstruction of 3D Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** Stochastic Ray Tracing for the Reconstruction of 3D Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Stochastic_Ray_Tracing_for_the_Reconstruction_of_3D_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Stochastic_Ray_Tracing_for_the_Reconstruction_of_3D_Gaussian_Splatting_CVPR_2026_paper.pdf

## Abstract-backed summary

Ray-tracing-based 3D Gaussian splatting (3DGS) enjoys the generality of supporting non-pinhole
camera models and relightable formulations. However, they are usually lacking in performance,
partially due to the need for depth-based sorting of all intersecting Gaussians along the traced
rays.In this paper, we introduce a sorting-free differentiable stochastic formulation for ray-traced
3DGS, enabling efficient reconstruction and rendering of both standard and relightable 3DGS
scenes.For standard 3DGS, our method offers performance comparable to rasterization-based 3DGS and
outperforms sorting-based ray tracing.For relightable 3DGS, our technique provides higher-quality
reconstructions and renderings thanks to the accurate shadow and shading computation provided by
fully ray-traced shadow and light rays.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/0338 - Stochastic Ray Tracing for the Reconstruction of 3D Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Peiyu, Zhao, Shuang, Sun, Xin, Mullia, Krishna, Fei, Raymond, Georgiev, Iliyan

