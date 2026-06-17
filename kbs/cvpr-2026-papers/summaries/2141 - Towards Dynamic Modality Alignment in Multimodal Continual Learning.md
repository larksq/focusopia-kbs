---
doc_type: short
full_text: sources/2141 - Towards Dynamic Modality Alignment in Multimodal Continual Learning.md
---

# 2141. Towards Dynamic Modality Alignment in Multimodal Continual Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Dynamic Modality Alignment in Multimodal Continual Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tan_Towards_Dynamic_Modality_Alignment_in_Multimodal_Continual_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_Towards_Dynamic_Modality_Alignment_in_Multimodal_Continual_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Continual Learning (MMCL) aims to enable models to continuously accumulate knowledge
across multiple tasks and modalities without forgetting prior information. MMCL presents more
challenges than single-modal continual learning, as it requires effective cooperation and
complementarity between modalities. Existing methods often treat modality alignment as a static
process, assuming once alignment is established, it remains fixed. However, we argue that modality
alignment is inherently dynamic, evolving with task learning and feature propagation across layers.
To address this, we introduce Dynamic Alignment Graph Regularization (DAGR), a novel approach that
explicitly models the evolving alignment across layers. By incorporating multi-level graph
regularization, our method stabilizes the alignment process and mitigates catastrophic forgetting.
Extensive experiments on benchmarks, such as MTIL, show that DAGR outperforms static alignment-based
methods and other continual learning techniques, achieving superior stability.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2141 - Towards Dynamic Modality Alignment in Multimodal Continual Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tan, Jiayao, Lyu, Fan, Liu, Tianle, Hu, Fuyuan, Feng, Wei

