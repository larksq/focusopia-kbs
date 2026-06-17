---
doc_type: source
venue: CVPR 2026
paper_index: 987
---

# 0987. Enhancing Unregistered Hyperspectral Image Super-Resolution via Unmixing-based Abundance Fusion Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Enhancing_Unregistered_Hyperspectral_Image_Super-Resolution_via_Unmixing-based_Abundance_Fusion_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Enhancing_Unregistered_Hyperspectral_Image_Super-Resolution_via_Unmixing-based_Abundance_Fusion_Learning_CVPR_2026_paper.pdf
- Authors: Zhang, Yingkai, Zhang, Tao, Nie, Jing, Fu, Ying
- Local PDF: not downloaded

## Linked summary

- [[summaries/0987 - Enhancing Unregistered Hyperspectral Image Super-Resolution via Unmixing-based Abundance Fusion Learning]]

## Concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Abstract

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

