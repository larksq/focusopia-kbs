---
doc_type: short
full_text: sources/1293 - SV-GS - Sparse View 4D Reconstruction with Skeleton-Driven Gaussian Splatting.md
---

# 1293. SV-GS: Sparse View 4D Reconstruction with Skeleton-Driven Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** SV-GS: Sparse View 4D Reconstruction with Skeleton-Driven Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chao_SV-GS_Sparse_View_4D_Reconstruction_with_Skeleton-Driven_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chao_SV-GS_Sparse_View_4D_Reconstruction_with_Skeleton-Driven_Gaussian_Splatting_CVPR_2026_paper.pdf

## Abstract-backed summary

Reconstructing a dynamic target moving over a large area is challenging. Standard approaches for
dynamic object reconstruction require dense coverage in both the viewing space and the temporal
dimension, typically relying on multi-view videos captured at each time step.However, such setups
are only possible in constrained environments. In real-world scenarios, observations are often
sparse over time and captured sparsely from diverse viewpoints (e.g., from security cameras), making
dynamic reconstruction highly ill-posed. We present SV-GS, a framework that simultaneously estimates
a deformation model and the object's motion over time under sparse observations. To initialize
SV-GS, we leverage a rough skeleton graph and an initial static reconstruction as inputs to guide
motion estimation. (Later, we show that this input requirement can be relaxed.) Our method optimizes
a skeleton-driven deformation field composed of a coarse skeleton joint pose estimator and a module
for fine-grained deformations. By making only the joint pose estimator time-dependent, our model
enables smooth motion interpolation while preserving learned geometric details. Experiments on
synthetic datasets show that our method outperforms existing approaches under sparse observations by
up to 34% in PSNR, and achieves comparable performance to dense monocular video methods on
real-world datasets despite using significantly fewer frames. Moreover, we demonstrate that the
input initial static reconstruction can be replaced by a diffusion-based generative prior, making
our method more practical for real-world scenarios.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/1293 - SV-GS - Sparse View 4D Reconstruction with Skeleton-Driven Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chao, Jun-Jee, Isler, Volkan

