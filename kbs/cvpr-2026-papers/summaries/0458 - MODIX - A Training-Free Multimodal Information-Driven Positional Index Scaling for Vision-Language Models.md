---
doc_type: short
full_text: sources/0458 - MODIX - A Training-Free Multimodal Information-Driven Positional Index Scaling for Vision-Language Models.md
---

# 0458. MODIX: A Training-Free Multimodal Information-Driven Positional Index Scaling for Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** MODIX: A Training-Free Multimodal Information-Driven Positional Index Scaling for Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_MODIX_A_Training-Free_Multimodal_Information-Driven_Positional_Index_Scaling_for_Vision-Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_MODIX_A_Training-Free_Multimodal_Information-Driven_Positional_Index_Scaling_for_Vision-Language_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Models (VLMs) have achieved remarkable progress in multimodal understanding, yet
their positional encoding mechanisms remain suboptimal. Existing approaches uniformly assign
positional indices to all tokens, overlooking variations in information density within and across
modalities, which leads to inefficient attention allocation where redundant visual regions dominate
while informative content is underrepresented. We identify positional granularity as an implicit
resource and propose MODIX (Multimodal Information-Driven Positional IndeX Scaling), a training-free
framework that dynamically adapts positional strides based on modality-specific contributions. MODIX
jointly models intra-modal density via covariance-based entropy and inter-modal interaction via
cross-modal alignment to derive unified scores, which rescale positional indices to allocate finer
granularity to informative modalities while compressing redundant ones, without requiring any
modification to model parameters or architecture. Experiments across diverse architectures and
benchmarks demonstrate that MODIX consistently improves multimodal reasoning and adaptively
reallocates attention according to task-dependent information distributions, suggesting that
positional encoding should be treated as an adaptive resource in Transformers for multimodal
sequence modeling.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0458 - MODIX - A Training-Free Multimodal Information-Driven Positional Index Scaling for Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Ruoxiang, Yuan, Zhen

