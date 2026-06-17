---
doc_type: short
full_text: sources/3732 - TIM - Temporal Decoupling with Iterative Mutual-Refinement Model for Longitudinal Radiology Report Generation.md
---

# 3732. TIM: Temporal Decoupling with Iterative Mutual-Refinement Model for Longitudinal Radiology Report Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** TIM: Temporal Decoupling with Iterative Mutual-Refinement Model for Longitudinal Radiology Report Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dong_TIM_Temporal_Decoupling_with_Iterative_Mutual-Refinement_Model_for_Longitudinal_Radiology_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dong_TIM_Temporal_Decoupling_with_Iterative_Mutual-Refinement_Model_for_Longitudinal_Radiology_CVPR_2026_paper.pdf

## Abstract-backed summary

Automatic radiology report generation (RRG) aims to translate medical images into diagnostic text,
reducing radiologists' workload and standardizing clinical documentation. Nonetheless, existing
approaches mainly focus on single-time point analysis and fail to capture temporal disease evolution
across longitudinal examinations. While recent longitudinal RRG (LRRG) approaches incorporate
historical data, they often combine images from different time points within a single representation
space, leading to blurred semantics and inconsistent temporal reasoning. In this work, we propose a
Temporal Decoupling with Iterative MutualRefinement Model (TIM), a two-stage framework that
explicitly decouples spatial pathology from temporal progression and iteratively refines reports
through mutual feedback. Stage I performs temporal-decoupled representation learning, separating
temporal evolution patterns from disease-specific features and generating radiology reports for both
prior and current studies. Stage II introduces a mutual report refinement mechanism that identifies
diagnostic inconsistencies within prior reports and iteratively rectifies both prior and current
reports through error-sensitive feedback. Experiments on the Longitudinal-MIMIC dataset demonstrate
that TIM surpasses existing single-image and longitudinal baselines, achieving new state-of-the-art
performance across both language and clinical metrics. Code is available at
https://github.com/yihengd/TIM.

## Key concepts

- [[concepts/medical-vision-language-learning|Medical Vision-Language Learning]]
- [[concepts/medical-vision-language-models|Medical Vision-Language Models]]
- [[concepts/radiology-report-generation|Radiology Report Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3732 - TIM - Temporal Decoupling with Iterative Mutual-Refinement Model for Longitudinal Radiology Report Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dong, Yiheng, Lin, Yi, Huang, Shilong, Yang, Xiyan, Yang, Xin

