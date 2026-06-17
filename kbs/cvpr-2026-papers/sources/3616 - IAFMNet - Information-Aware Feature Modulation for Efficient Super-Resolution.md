---
doc_type: source
venue: CVPR 2026
paper_index: 3616
---

# 3616. IAFMNet: Information-Aware Feature Modulation for Efficient Super-Resolution

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_IAFMNet_Information-Aware_Feature_Modulation_for_Efficient_Super-Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_IAFMNet_Information-Aware_Feature_Modulation_for_Efficient_Super-Resolution_CVPR_2026_paper.pdf
- Authors: Xu, Junwei, Liu, Mengzu, Wang, Zhenyu, Wu, Fangfang, Wu, Sijia, Huang, Tao, Dong, Weisheng
- Local PDF: not downloaded

## Linked summary

- [[summaries/3616 - IAFMNet - Information-Aware Feature Modulation for Efficient Super-Resolution]]

## Concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Abstract

Single Image Super-Resolution (SISR) aims to reconstruct a high-resolution (HR) image from a
low-resolution (LR) input, a task that becomes increasingly challenging under real-world
computational constraints. However, most efficient SISR methods adopt lightweight, spatially uniform
strategies that allocate equal computation and attention across all regions, ignoring the uneven
distribution of visual complexity. From an information-theoretic perspective, textures and edges
inherently carry more critical information, resulting in reconstruction errors that are
disproportionately concentrated in these regions. This motivates the allocation of greater
computational resources and attention to these informative areas. In this paper, we propose IAFMNet,
an Information-Aware Feature Modulation network for efficient SR. At its core lies the Information
Density Map (IDM), which is estimated in an unsupervised manner by minimizing the Information
Entropy Loss, thereby highlighting informative regions with high estimated encoding costs. Guided by
the IDM, IAFMNet adopts a synergistic dual-branch design: (1) a sparse convolution branch that
dynamically allocates computation to informative areas while bypassing low-information regions, and
(2) an implicit modulation branch that adaptively emphasizes complex regions through
information-aware affine transformations. Extensive experiments demonstrate that IAFMNet effectively
identifies informative regions and achieves superior visual fidelity with reduced computational
overhead.

