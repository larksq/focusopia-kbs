---
doc_type: source
venue: CVPR 2026
paper_index: 2741
---

# 2741. High-Fidelity Diffusion Face Swapping with ID-Constrained Facial Conditioning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_High-Fidelity_Diffusion_Face_Swapping_with_ID-Constrained_Facial_Conditioning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_High-Fidelity_Diffusion_Face_Swapping_with_ID-Constrained_Facial_Conditioning_CVPR_2026_paper.pdf
- Authors: He, Dailan, Wang, Xiahong, Wang, Shulun, Shao, Hao, Ma, Bingqi, Song, Guanglu, Liu, Yu, Li, Hongsheng
- Local PDF: not downloaded

## Linked summary

- [[summaries/2741 - High-Fidelity Diffusion Face Swapping with ID-Constrained Facial Conditioning]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Face swapping aims to seamlessly transfer a source facial identity onto a target while preserving
target attributes such as pose and expression. Diffusion models, known for their superior generative
capabilities, have recently shown promise in advancing face-swapping quality. This paper addresses
two key challenges in diffusion-based face swapping: the prioritized preservation of identity over
target attributes and the inherent conflict between identity and attribute conditioning. To tackle
these issues, we introduce an identity-constrained attribute-tuning framework for face swapping that
first ensures identity preservation and then fine-tunes for attribute alignment, achieved through a
decoupled condition injection. We further enhance fidelity by incorporating identity and adversarial
losses in a post-training refinement stage. Our proposed identity-constrained diffusion-based
face-swapping model outperforms existing methods in both qualitative and quantitative evaluations,
demonstrating superior identity similarity and attribute consistency, achieving a new
state-of-the-art performance in high-fidelity face swapping.

