---
doc_type: short
full_text: sources/1544 - Gradient Knows Best - Mixed-Precision Quantization via Gradient-Guided Bit Allocation for Super-Resolution.md
---

# 1544. Gradient Knows Best: Mixed-Precision Quantization via Gradient-Guided Bit Allocation for Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** Gradient Knows Best: Mixed-Precision Quantization via Gradient-Guided Bit Allocation for Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Gradient_Knows_Best_Mixed-Precision_Quantization_via_Gradient-Guided_Bit_Allocation_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Gradient_Knows_Best_Mixed-Precision_Quantization_via_Gradient-Guided_Bit_Allocation_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Although deep learning-based image super-resolution (SR) models have achieved remarkable progress in
reconstruction quality, their high computational and memory demands make them unsuitable for
lightweight platforms. To address this issue, various quantization techniques have been introduced.
Among them, mixed-precision quantization (MPQ) introduces a layer-wise bit-width allocation to
balance computational efficiency with reconstruction quality. However, existing MPQ methods based on
post-training quantization (PTQ) for SR models face two critical limitations. First, quantization
sensitivity estimation using static statistics fails to capture the accurate quantization error
induced by each layer, resulting in suboptimal bit allocation. Second, removing batch normalization
(BN) to preserve high-frequency details leads to scale inconsistencies across activations, making
fixed quantization ranges insufficient to accurately represent their distribution. Therefore, we
propose a novel PTQ-based MPQ framework tailored for SR models. Our method estimates the
quantization sensitivity of weights and activations by leveraging gradients of the objective
function with respect to bit-widths, enabling adaptive layer-wise bit allocation and fast
convergence. Additionally, we introduce a dynamic activation range normalization that alleviates the
distributional imbalance caused by the absence of BN, ensuring stable quantization under fixed range
constraints. Our method outperforms existing PTQ-based methods by 1.26 dB in peak signal-to-noise
ratio (PSNR) on the Urban100 dataset and reduces quantization time by x1.9 for 3-bit quantization of
EDSR x4.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/model-quantization|Model Quantization]]
- [[concepts/post-training-quantization|Post-Training Quantization]]

## Source note

- [[sources/1544 - Gradient Knows Best - Mixed-Precision Quantization via Gradient-Guided Bit Allocation for Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Jun Young, Jeon, Joo Hyeon, Ahn, Sangyeon, Park, Yoonseo, Oh, Yong Seok, Kim, Bogyeong, Cho, Sung In

