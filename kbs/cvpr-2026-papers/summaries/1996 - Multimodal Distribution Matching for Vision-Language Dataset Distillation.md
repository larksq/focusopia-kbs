---
doc_type: short
full_text: sources/1996 - Multimodal Distribution Matching for Vision-Language Dataset Distillation.md
---

# 1996. Multimodal Distribution Matching for Vision-Language Dataset Distillation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Multimodal Distribution Matching for Vision-Language Dataset Distillation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jeong_Multimodal_Distribution_Matching_for_Vision-Language_Dataset_Distillation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jeong_Multimodal_Distribution_Matching_for_Vision-Language_Dataset_Distillation_CVPR_2026_paper.pdf

## Abstract-backed summary

Dataset distillation compresses large training sets into compact synthetic datasets while preserving
downstream performance. As modern systems increasingly operate on paired vision-language inputs,
multimodal distillation must preserve representation quality and cross-modal alignment under tight
compute and memory budgets, yet prior methods often require heavy computes and overlook their
correlations. To address this, we present Multimodal Distribution Matching (MDM), a geometry-aware
framework for efficient and generalizable multimodal distillation. Specifically, MDM integrates
complementary components at the data, model, and loss levels. At the data level, it initializes
synthetic image-text pairs by sampling from clusters in the joint embedding space. At the model
level, it forms a mixed teacher by interpolating independently fine-tuned models in weight space
according to their angular deviation from the pretrained anchor. At the loss level, it matches joint
distributions on the unit hypersphere using a geometry-aware matching objective that exploits the
joint features in the cross-modal alignment and discrepancy directions along with symmetric
contrastive learning. Across image-text retrieval benchmarks with cross-architecture evaluation, MDM
yields compact synthetic sets that preserve multimodal semantics, substantially reduce distillation
cost, and remain robust across architectures.

## Key concepts

- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1996 - Multimodal Distribution Matching for Vision-Language Dataset Distillation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jeong, Jongoh, Kwon, Hoyong, Kim, Minseok, Yoon, Kuk-Jin

