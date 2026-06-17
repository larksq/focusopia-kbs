---
doc_type: short
full_text: sources/2010 - Neural Gabor Splatting - Enhanced Gaussian Splatting with Neural Gabor for High-frequency Surface Reconstruction.md
---

# 2010. Neural Gabor Splatting: Enhanced Gaussian Splatting with Neural Gabor for High-frequency Surface Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Neural Gabor Splatting: Enhanced Gaussian Splatting with Neural Gabor for High-frequency Surface Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Watanabe_Neural_Gabor_Splatting_Enhanced_Gaussian_Splatting_with_Neural_Gabor_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Watanabe_Neural_Gabor_Splatting_Enhanced_Gaussian_Splatting_with_Neural_Gabor_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent years have witnessed the rapid emergence of 3D Gaussian Splatting (3DGS) as a powerful
approach for 3D reconstruction and novel view synthesis. Its explicit representation with Gaussian
primitives enables fast training, real-time rendering, and convenient post-processing such as
editing and surface reconstruction. However, 3DGS suffers from a critical drawback: the number of
primitives grows drastically for scenes with high-frequency appearance details, since each primitive
can represent only a single color, requiring multiple primitives for every sharp color transition.To
overcome this limitation, we propose Neural Gabor splatting, which augments each Gaussian primitive
with a lightweight multi-layer perceptron (MLP) that models a wide range of color variations within
a single primitive. To further control primitive numbers, we introduce a frequency-aware
densification strategy that selects mismatch primitives for pruning and cloning based on frequency
energy.Our method achieves accurate reconstruction of challenging high-frequency surfaces. We
demonstrate its effectiveness through extensive experiments on both standard benchmarks, such as
Mip-NerRF360 and high-frequency surface datasets (e.g., checkered patterns), supported by
comprehensive ablation studies.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/2010 - Neural Gabor Splatting - Enhanced Gaussian Splatting with Neural Gabor for High-frequency Surface Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Watanabe, Haato, Umetani, Nobuyuki

