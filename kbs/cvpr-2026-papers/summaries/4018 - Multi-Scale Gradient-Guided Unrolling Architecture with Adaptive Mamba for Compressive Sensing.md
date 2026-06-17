---
doc_type: short
full_text: sources/4018 - Multi-Scale Gradient-Guided Unrolling Architecture with Adaptive Mamba for Compressive Sensing.md
---

# 4018. Multi-Scale Gradient-Guided Unrolling Architecture with Adaptive Mamba for Compressive Sensing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Multi-Scale Gradient-Guided Unrolling Architecture with Adaptive Mamba for Compressive Sensing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Multi-Scale_Gradient-Guided_Unrolling_Architecture_with_Adaptive_Mamba_for_Compressive_Sensing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Multi-Scale_Gradient-Guided_Unrolling_Architecture_with_Adaptive_Mamba_for_Compressive_Sensing_CVPR_2026_paper.pdf

## Abstract-backed summary

In the field of Compressive Sensing (CS), deep unrolling networks (DUNs) have demonstrated
exceptional performance and interpretability by integrating traditional optimization solvers with
deep networks. However, existing DUNs suffer from homogenization in cross-stage feature extraction
and insufficient integration of gradient-guided information. Additionally, the feature extraction
module struggles to balance the global receptive field and computational efficiency, which limits
improvements in image reconstruction details. To address these challenges, we propose a multi-scale
gradient-guided unrolling architecture with adaptive Mamba for CS, named MambaCS. Specifically, we
utilize our customized Adaptive State-Space Block (A-SSB) to unroll the well-known Proximal Gradient
Descent (PGD) algorithm across multiple feature levels to extract comprehensive image features while
maintaining computational efficiency. Moreover, we design a High-Dimensional Gradient Fusion (HDGF)
that ensures the persistent and stable injection of gradient-guided information across various
scales and dimensions, while effectively eliminating information bottlenecks. Finally, we develop a
Feature-Adaptive Proximal Operator (FAPO), using A-SSB as an extension of the sparse basis
associated with the PGD proximal operator, which enhances sensitivity to multi-scale features and
improves detail reconstruction. Extensive experiments demonstrate the significant advantages of our
proposed MambaCS over the current SOTA methods. Our code is available at
https://github.com/nikou-arch/MambaCS.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/4018 - Multi-Scale Gradient-Guided Unrolling Architecture with Adaptive Mamba for Compressive Sensing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Le, Gan, Hongping

