---
doc_type: short
full_text: sources/2489 - Reparameterized Tensor Ring Functional Decomposition for Multi-Dimensional Data Recovery.md
---

# 2489. Reparameterized Tensor Ring Functional Decomposition for Multi-Dimensional Data Recovery

**Source type:** CVPR 2026 accepted paper
**Paper title:** Reparameterized Tensor Ring Functional Decomposition for Multi-Dimensional Data Recovery
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Reparameterized_Tensor_Ring_Functional_Decomposition_for_Multi-Dimensional_Data_Recovery_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Reparameterized_Tensor_Ring_Functional_Decomposition_for_Multi-Dimensional_Data_Recovery_CVPR_2026_paper.pdf

## Abstract-backed summary

Tensor Ring (TR) decomposition is a powerful tool for high-order data modeling, but is inherently
restricted to discrete forms defined on fixed meshgrids. In this work, we propose a TR functional
decomposition for both meshgrid and non-meshgrid data, where factors are parameterized by Implicit
Neural Representations (INRs). However, optimizing this continuous framework to capture fine-scale
details is intrinsically difficult. Through a frequency-domain analysis, we demonstrate that the
spectral structure of TR factors determines the frequency composition of the reconstructed tensor
and limits the high-frequency modeling capacity. To mitigate this, we propose a reparameterized TR
functional decomposition, in which each TR factor is a structured combination of a learnable latent
tensor and a fixed basis. This reparameterization is theoretically shown to improve the training
dynamics of TR factor learning. We further derive a principled initialization scheme for the fixed
basis and prove the Lipschitz continuity of our proposed model. Extensive experiments on image
inpainting, denoising, super-resolution, and point cloud recovery demonstrate that our method
achieves consistently superior performance over existing approaches. Code is available at
https://github.com/YangyangXu2002/RepTRFD.

## Key concepts

- [[concepts/image-super-resolution|Image Super-Resolution]]

## Source note

- [[sources/2489 - Reparameterized Tensor Ring Functional Decomposition for Multi-Dimensional Data Recovery]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Yangyang, Ke, Junbo, Wen, You-Wei, Wang, Chao

