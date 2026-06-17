---
doc_type: short
full_text: sources/2783 - Exact-GS - Mathematically Rigorous and Accurate 3D Gaussian Splatting for 3D X-ray Reconstruction.md
---

# 2783. Exact-GS: Mathematically Rigorous and Accurate 3D Gaussian Splatting for 3D X-ray Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Exact-GS: Mathematically Rigorous and Accurate 3D Gaussian Splatting for 3D X-ray Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Exact-GS_Mathematically_Rigorous_and_Accurate_3D_Gaussian_Splatting_for_3D_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Exact-GS_Mathematically_Rigorous_and_Accurate_3D_Gaussian_Splatting_for_3D_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose Exact-GS, a novel mathematically rigorous and accurate 3D Gaussian Splatting model
designed to perform 3D X-ray computed tomography (CT) reconstruction and novel view synthesis.
Recently, 3D Gaussian Splatting achieved considerable progress at 3D representation. Unfortunately,
due to the affine approximation of the projective transformation, previous 3DGS-based methods
inevitably suffer from artifacts and projection inconsistencies. To address this problem, some ray
tracing based methods perform integration along the ray across Gaussians. However, these methods are
computationally inefficient on the forward and backward pass. We introduce a novel closed-form
splatting solution for this problem with mathematically rigorous derivation. Our model is the first
to achieve the same exact rendering quality as ray tracing based methods without any approximation
under a splatting-based formulation, enabling fast CUDA-based hardware rasterization. Additionally,
we present a precise Gaussian-tile intersection algorithm, enabling faster and efficient rendering.
We demonstrate the performance gains by reconstruction and novel view synthesis through different
synthetic and real-world datasets. Code is publicly available at:
https://github.com/brucee1323/Exact-GS.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/2783 - Exact-GS - Mathematically Rigorous and Accurate 3D Gaussian Splatting for 3D X-ray Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Guangpu, Kieß, Steffen, Luo, Hanxiang, Liu, Xingyu, Simon, Sven

