---
doc_type: source
venue: CVPR 2026
paper_index: 3737
---

# 3737. SASNet: Spatially-Adaptive Sinusoidal Networks for INRs

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Feng_SASNet_Spatially-Adaptive_Sinusoidal_Networks_for_INRs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Feng_SASNet_Spatially-Adaptive_Sinusoidal_Networks_for_INRs_CVPR_2026_paper.pdf
- Authors: Feng, Haoan, Aldana, Diana, Novello, Tiago, De Floriani, Leila
- Local PDF: not downloaded

## Linked summary

- [[summaries/3737 - SASNet - Spatially-Adaptive Sinusoidal Networks for INRs]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Abstract

Sinusoidal neural networks (SIRENs) are powerful implicit neural representations (INRs) for
low-dimensional signals in vision and graphics. By encoding input coordinates with sinusoidal
functions, they enable high-frequency image and surface reconstruction. However, training SIRENs is
often unstable and highly sensitive to frequency initialization: small frequencies produce overly
smooth reconstructions in detailed regions, whereas large ones introduce spurious high-frequency
components that manifest as noise in smooth areas such as image backgrounds. To address these
challenges, we propose SASNet, a Spatially-Adaptive Sinusoidal Network that couples a frozen
frequency embedding layer, which explicitly fixes the network's frequency support, with jointly
learned spatial masks that localize neuron influence across the domain. This pairing stabilizes
optimization, sharpens edges, and suppresses noise in smooth areas. Experiments on 2D image and 3D
volumetric data fitting as well as signed distance field (SDF) reconstruction benchmarks demonstrate
that SASNet achieves faster convergence, superior reconstruction quality, and robust frequency
localization--assigning low- and high-frequency neurons to smooth and detailed regions
respectively--while maintaining parameter efficiency.

