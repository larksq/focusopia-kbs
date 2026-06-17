---
doc_type: source
venue: CVPR 2026
paper_index: 1488
---

# 1488. cryoSENSE: Compressive Sensing Enables High-throughput Microscopy with Sparse and Generative Priors on the Protein Cryo-EM Image Manifold

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shabeeb_cryoSENSE_Compressive_Sensing_Enables_High-throughput_Microscopy_with_Sparse_and_Generative_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shabeeb_cryoSENSE_Compressive_Sensing_Enables_High-throughput_Microscopy_with_Sparse_and_Generative_CVPR_2026_paper.pdf
- Authors: Shabeeb, Zain, Saeedi, Daniel, Tsui, Darin, Jamali, Vida, Aghazadeh, Amirali
- Local PDF: not downloaded

## Linked summary

- [[summaries/1488 - cryoSENSE - Compressive Sensing Enables High-throughput Microscopy with Sparse and Generative Priors on the Protein Cryo-EM Image Manifold]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]

## Abstract

Cryo-electron microscopy (cryo-EM) enables the atomic-resolution visualization of biomolecules;
however, modern direct detectors generate data volumes that far exceed the available storage and
transfer bandwidth, thereby constraining practical throughput. We introduce cryoSENSE, the
computational realization of a hardware-software co-designed framework for compressive cryo-EM
sensing and acquisition. We show that cryo-EM images of proteins lie on low-dimensional manifolds
that can be independently represented using sparse priors in predefined bases and generative priors
captured by a denoising diffusion model. cryoSENSE leverages these low-dimensional manifolds to
enable faithful image reconstruction from spatial and Fourier-domain undersampled measurements while
preserving downstream structural resolution. In experiments, cryoSENSE increases acquisition
throughput by up to 2.5xwhile retaining the original 3D resolution, offering controllable trade-offs
between the number of masked measurements and the level of downsampling. Sparse priors favor
faithful reconstruction from Fourier-domain measurements and moderate compression, whereas
generative diffusion priors achieve accurate recovery from pixel-domain measurements and more severe
undersampling.

