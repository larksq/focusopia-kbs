---
doc_type: source
venue: CVPR 2026
paper_index: 2990
---

# 2990. Adaptive Anisotropic Gaussian Splatting for Multi-contrast MRI Arbitrary-Scale Super-Resolution with Anatomy Guidance

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yan_Adaptive_Anisotropic_Gaussian_Splatting_for_Multi-contrast_MRI_Arbitrary-Scale_Super-Resolution_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yan_Adaptive_Anisotropic_Gaussian_Splatting_for_Multi-contrast_MRI_Arbitrary-Scale_Super-Resolution_with_CVPR_2026_paper.pdf
- Authors: Yan, Qiuhai, Chen, Kang, Lu, Zhengjie, Wang, Tingting, Fang, Faming, Zhang, Guixu
- Local PDF: not downloaded

## Linked summary

- [[summaries/2990 - Adaptive Anisotropic Gaussian Splatting for Multi-contrast MRI Arbitrary-Scale Super-Resolution with Anatomy Guidance]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Abstract

Implicit neural representation (INR) based methods learn a continuous mapping from a low-resolution
(LR) target magnetic resonance (MR) image and a high-resolution (HR) reference image to achieve
arbitrary-scale super-resolution (SR). However, their inherent spectral bias favors learning
low-frequency (LF) components, often failing to capture the sharp transitions at anatomical
boundaries and resulting in the loss of high-frequency (HF) details. Inspired by 3D Gaussian
splatting, we propose GaussM2ASR (Gaussian Multi-contrast MRI Arbitrary-scale Super-Resolution),
which converts the challenging task of HF anatomical reconstruction into a smoother parameter
optimization problem by learning the parameters of anisotropic 2D Gaussian kernels. To handle
inter-contrast discrepancies, we introduce an anatomy-guided pipeline comprising three core modules:
a Structure Prior Modulation Fusion (SPMF) module for feature enhancement; an Anatomy-Guided
Dual-Domain Cross Attention (AG-DDCA) module for joint spatial-frequency modeling; and an
Anatomy-Guided Gaussian Parametrizer (AGGP) that leverages gradient-based sparse attention to
concentrate Gaussian centers on critical anatomical structures. Extensive experiments on multiple
datasets demonstrate that GaussM2ASR surpasses state-of-the-art methods in recovering fine
anatomical details. Our source codes have been released at https://github.com/Qiuhai-CV/GaussM2ASR.

