---
doc_type: short
full_text: sources/0015 - Quantized Residuals to Continuous Prompts for Few-Shot Class Incremental Learning in Vision-Language Models.md
---

# 0015. Quantized Residuals to Continuous Prompts for Few-Shot Class Incremental Learning in Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Quantized Residuals to Continuous Prompts for Few-Shot Class Incremental Learning in Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sinha_Quantized_Residuals_to_Continuous_Prompts_for_Few-Shot_Class_Incremental_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sinha_Quantized_Residuals_to_Continuous_Prompts_for_Few-Shot_Class_Incremental_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Few-shot Class-Incremental Learning (FSCIL) requires learning new classes from very limited data
while preventing catastrophic forgetting. Existing methods rely mainly on visual features and are
prone to overfitting, while recent vision-language models (VLMs) offer better transferability but
suppress fine-grained information due to contrastive feature decorrelation. Moreover, current FSCIL
approaches often use static or fully optimizable prompts, making them either rigid or susceptible to
semantic drift in incremental sessions. We introduce QR-Prompt, a residual-driven framework that
leverages the visual-textual feature residual of VLMs to recover discriminative fine-grained cues
missing from the contrastive space. To ensure stability, we propose Discriminative Subspace
Quantization (DSQ), which builds a discrete memory of residual subspaces. To enable plasticity, a
Hierarchical Prompt Encoder (HPE) and Prompt Composer (PC) transform these discrete codes into
continuous, class-adaptive prompts for novel classes. We derive bounds relating DSQ codebook size to
generalization and classification margin, and achieve consistent improvements over state-of-the-art
FSCIL methods on CUB200, CIFAR100, and miniImageNet. Our results show that residual-based
quantization combined with hierarchical prompt composition yields stable and expressive VLM
adaptation for FSCIL.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0015 - Quantized Residuals to Continuous Prompts for Few-Shot Class Incremental Learning in Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sinha, Abhishek Kumar, Dube, Nitant, Biswas, Soma

