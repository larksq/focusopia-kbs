---
doc_type: short
full_text: sources/3702 - AG-VAS - Anchor-Guided Zero-Shot Visual Anomaly Segmentation with Large Multimodal Models.md
---

# 3702. AG-VAS: Anchor-Guided Zero-Shot Visual Anomaly Segmentation with Large Multimodal Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** AG-VAS: Anchor-Guided Zero-Shot Visual Anomaly Segmentation with Large Multimodal Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qu_AG-VAS_Anchor-Guided_Zero-Shot_Visual_Anomaly_Segmentation_with_Large_Multimodal_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qu_AG-VAS_Anchor-Guided_Zero-Shot_Visual_Anomaly_Segmentation_with_Large_Multimodal_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Large multimodal models (LMMs) exhibit strong task generalization capabilities, offering new
opportunities for zero-shot visual anomaly segmentation (ZSAS). However, existing LMM-based
segmentation approaches still face fundamental limitations: anomaly concepts are inherently abstract
and context-dependent, lacking stable visual prototypes, and the weak alignment between high-level
semantic embeddings and pixel-level spatial features hinders precise anomaly localization. To
address these challenges, we present AG-VAS (Anchor-Guided Visual Anomaly Segmentation), a new
framework that expands the LMM vocabulary with three learnable semantic anchor tokens--[SEG], [NOR],
and [ANO], establishing a unified anchor-guided segmentation paradigm. Specifically, [SEG] serves as
an absolute semantic anchor that translates abstract anomaly semantics into explicit, spatially
grounded visual entities (e.g., holes or scratches), while [NOR] and [ANO] act as relative anchors
that model the contextual contrast between normal and abnormal patterns across categories. To
further enhance cross-modal alignment, we introduce a Semantic-Pixel Alignment Module (SPAM) that
aligns language-level semantic embeddings with high-resolution visual features, along with an
Anchor-Guided Mask Decoder (AGMD) that performs anchor-conditioned mask prediction for precise
anomaly localization. In addition, we curate Anomaly-Instruct20K, a large-scale instruction dataset
that organizes anomaly knowledge into structured descriptions of appearance, shape, and spatial
attributes, facilitating effective learning and integration of the proposed semantic anchors.
Extensive experiments on six industrial and medical benchmarks demonstrate that AG-VAS achieves
consistent state-of-the-art performance in the zero-shot setting.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/3702 - AG-VAS - Anchor-Guided Zero-Shot Visual Anomaly Segmentation with Large Multimodal Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qu, Zhen, Tao, Xian, Bao, Xiaoyi, Wang, Dingrong, Qu, ShiChen, Zhang, Zhengtao, Wang, Xingang

