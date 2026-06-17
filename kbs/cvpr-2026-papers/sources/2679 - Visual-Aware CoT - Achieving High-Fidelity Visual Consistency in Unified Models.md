---
doc_type: source
venue: CVPR 2026
paper_index: 2679
---

# 2679. Visual-Aware CoT: Achieving High-Fidelity Visual Consistency in Unified Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ye_Visual-Aware_CoT_Achieving_High-Fidelity_Visual_Consistency_in_Unified_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_Visual-Aware_CoT_Achieving_High-Fidelity_Visual_Consistency_in_Unified_Models_CVPR_2026_paper.pdf
- Authors: Ye, Zixuan, Liu, Quande, Wei, Cong, Zhang, Yuanxing, Wang, Xintao, Wan, Pengfei, Gai, Kun, Luo, Wenhan
- Local PDF: not downloaded

## Linked summary

- [[summaries/2679 - Visual-Aware CoT - Achieving High-Fidelity Visual Consistency in Unified Models]]

## Concepts

- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Recently, the introduction of Chain-of-Thought (CoT) has largely improved generation ability of
unified models. However, it is observed that the current thinking process during generation mainly
focuses on the text consistency with the text prompt, ignoring the visual context consistency with
the visual reference images during the multi-modal generation, e.g., multi-reference generation. The
lack of such consistency results in the failure in maintaining key visual features (like human ID,
object attribute, style). To this end, we integrate the visual context consistency into the
reasoning of unified models, explicitly motivating the model to sustain such consistency by 1)
Adaptive Visual Planning: generating structured visual check list to figure out the visual element
of needed consistency keeping, and 2) Iterative Visual Correction: performing self-reflection with
the guidance of check lists and refining the generated result in an iterative manner. To achieve
this, we use supervised finetuning to teach the model how to plan the visual checking, conduct
self-reflection and self-refinement, and use flow-GRPO to further enhance the visual consistency
through a customized visual checking reward. The experiments show that our method outperforms both
zero-shot unified models and those with text CoTs in multi-modal generation, demonstrating higher
visual context consistency.

