---
doc_type: short
full_text: sources/2352 - SGI - Structured 2D Gaussians for Efficient and Compact Large Image Representation.md
---

# 2352. SGI: Structured 2D Gaussians for Efficient and Compact Large Image Representation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SGI: Structured 2D Gaussians for Efficient and Compact Large Image Representation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pan_SGI_Structured_2D_Gaussians_for_Efficient_and_Compact_Large_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pan_SGI_Structured_2D_Gaussians_for_Efficient_and_Compact_Large_Image_CVPR_2026_paper.pdf

## Abstract-backed summary

2D Gaussian Splatting has emerged as a novel image representation technique that can support
efficient rendering on low-end devices. However, scaling to high-resolution images requires
optimizing and storing millions of unstructured Gaussian primitives independently, leading to slow
convergence and redundant parameters. To address this, we propose Structured Gaussian Image (SGI), a
compact and efficient framework for representing high-resolution images. SGI decomposes a complex
image into multi-scale local spaces defined by a set of seeds. Each seed corresponds to a spatially
coherent region and, together with lightweight multi-layer perceptrons (MLPs), generates structured
implicit 2D neural Gaussians. This seed-based formulation imposes structural regularity on otherwise
unstructured Gaussian primitives, which facilitates entropy-based compression at the seed level to
reduce the total storage. However, optimizing seed parameters directly on high-resolution images is
a challenging and non-trivial task. Therefore, we designed a multi-scale fitting strategy that
refines the seed representation in a coarse-to-fine manner, substantially accelerating convergence.
Quantitative and qualitative evaluations demonstrate that SGI achieves up to 7.5xcompression over
prior non-quantized 2D Gaussian methods and 1.6xover quantized ones, while also delivering 1.6xand
6.5xfaster optimization, respectively, without degrading, and often improving, image fidelity. Code
is available at https://github.com/zx-pan/SGI.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/2352 - SGI - Structured 2D Gaussians for Efficient and Compact Large Image Representation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pan, Zixuan, Tang, Kaiyuan, Xia, Jun, Qin, Yifan, Gu, Lin, Wang, Chaoli, Chen, Jianxu, Shi, Yiyu

