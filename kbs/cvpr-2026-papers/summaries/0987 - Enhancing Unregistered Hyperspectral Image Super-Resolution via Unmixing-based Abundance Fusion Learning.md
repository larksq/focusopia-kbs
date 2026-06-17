---
doc_type: short
full_text: sources/0987 - Enhancing Unregistered Hyperspectral Image Super-Resolution via Unmixing-based Abundance Fusion Learning.md
---

# 0987. Enhancing Unregistered Hyperspectral Image Super-Resolution via Unmixing-based Abundance Fusion Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Enhancing Unregistered Hyperspectral Image Super-Resolution via Unmixing-based Abundance Fusion Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Enhancing_Unregistered_Hyperspectral_Image_Super-Resolution_via_Unmixing-based_Abundance_Fusion_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Enhancing_Unregistered_Hyperspectral_Image_Super-Resolution_via_Unmixing-based_Abundance_Fusion_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Unregistered hyperspectral image (HSI) super-resolution (SR) typically aims to enhance a
low-resolution HSI using an unregistered high-resolution reference image. In this paper, we propose
an unmixing-based fusion framework that decouples spatial-spectral information to simultaneously
mitigate the impact of unregistered fusion and enhance the learnability of SR models. Specifically,
we first utilize singular value decomposition for initial spectral unmixing, preserving the original
endmembers while dedicating the subsequent network to enhancing the initial abundance map. To
leverage the spatial texture of the unregistered reference, we introduce a coarse-to-fine deformable
aggregation module, which first estimates a pixel-level flow and a similarity map using a coarse
pyramid predictor. It further performs fine sub-pixel refinement to achieve deformable aggregation
of the reference features. The aggregative features are then refined via a series of spatial-channel
abundance cross-attention blocks. Furthermore, a spatial-channel modulated fusion module is
presented to merge encoder-decoder features using dynamic gating weights, yielding a high-quality,
high-resolution HSI. Experimental results on simulated and real datasets confirm that our proposed
method achieves state-of-the-art super-resolution performance. The code will be available at
https://github.com/yingkai-zhang/UAFL.

## Key concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Source note

- [[sources/0987 - Enhancing Unregistered Hyperspectral Image Super-Resolution via Unmixing-based Abundance Fusion Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yingkai, Zhang, Tao, Nie, Jing, Fu, Ying

