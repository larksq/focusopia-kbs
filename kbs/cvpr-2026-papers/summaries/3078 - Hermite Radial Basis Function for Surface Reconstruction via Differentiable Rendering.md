---
doc_type: short
full_text: sources/3078 - Hermite Radial Basis Function for Surface Reconstruction via Differentiable Rendering.md
---

# 3078. Hermite Radial Basis Function for Surface Reconstruction via Differentiable Rendering

**Source type:** CVPR 2026 accepted paper
**Paper title:** Hermite Radial Basis Function for Surface Reconstruction via Differentiable Rendering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Blanc_Hermite_Radial_Basis_Function_for_Surface_Reconstruction_via_Differentiable_Rendering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Blanc_Hermite_Radial_Basis_Function_for_Surface_Reconstruction_via_Differentiable_Rendering_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in novel view synthesis have enabled differentiable rendering methods to reconstruct
3D scenes directly from images. Algorithms such as 3D Gaussian Splatting and RayGauss use local
basis functions to represent radiance fields, enabling fast, high-quality rendering of real-world
scenes. However, these methods lack an exact geometric representation of the scene. In this work,
inspired by Hermite Radial Basis Function (HRBF) implicits, we introduce a global implicit function
constructed from local RBFs and their derivatives to represent surfaces. The proposed formulation
enables learning scene geometry through differentiable rendering of an implicit function. By
leveraging local basis functions, it achieves both an efficient geometric representation and fast
rendering, using a bounding volume hierarchy (BVH) to accelerate intersections with the local basis
functions. The implementation of our approach will be made publicly available upon the paper's
publication.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/3078 - Hermite Radial Basis Function for Surface Reconstruction via Differentiable Rendering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Blanc, Hugo, Deschaud, Jean-Emmanuel, Paljic, Alexis

