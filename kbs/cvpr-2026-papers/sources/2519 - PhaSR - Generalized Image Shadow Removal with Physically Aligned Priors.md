---
doc_type: source
venue: CVPR 2026
paper_index: 2519
---

# 2519. PhaSR: Generalized Image Shadow Removal with Physically Aligned Priors

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_PhaSR_Generalized_Image_Shadow_Removal_with_Physically_Aligned_Priors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_PhaSR_Generalized_Image_Shadow_Removal_with_Physically_Aligned_Priors_CVPR_2026_paper.pdf
- Authors: Lee, Chia-Ming, Lin, Yu-Fan, Hsiao, Yu-Jou, Jiang, Jin-Hui, Liu, Yu-Lun, Hsu, Chih-Chung
- Local PDF: not downloaded

## Linked summary

- [[summaries/2519 - PhaSR - Generalized Image Shadow Removal with Physically Aligned Priors]]

## Concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/low-light-image-enhancement|Low-Light Image Enhancement]]

## Abstract

Shadow removal under diverse lighting conditions requires disentangling illumination from intrinsic
reflectance--a challenge compounded when physical priors are not properly aligned. We propose PhaSR
(Physically Aligned Shadow Removal), addressing this through dual-level prior alignment to enable
robust performance from single-light shadows to multi-source ambient lighting. First, Physically
Aligned Normalization (PAN) performs closed-form illumination correction via Gray-world
normalization, log-domain Retinex decomposition, and dynamic range recombination, suppressing
chromatic bias. Second, Geometric-Semantic Rectification Attention (GSRA) extends differential
attention to cross-modal alignment, harmonizing depth-derived geometry with DINO-v2 semantic
embeddings to resolve modal conflicts under varying illumination. Experiments show competitive
performance in shadow removal with lower complexity and generalization to ambient lighting where
traditional methods fail under multi-source illumination.

