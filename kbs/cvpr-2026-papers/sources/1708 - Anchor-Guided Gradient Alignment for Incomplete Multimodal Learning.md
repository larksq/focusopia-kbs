---
doc_type: source
venue: CVPR 2026
paper_index: 1708
---

# 1708. Anchor-Guided Gradient Alignment for Incomplete Multimodal Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guan_Anchor-Guided_Gradient_Alignment_for_Incomplete_Multimodal_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guan_Anchor-Guided_Gradient_Alignment_for_Incomplete_Multimodal_Learning_CVPR_2026_paper.pdf
- Authors: Guan, Zhi-Hao, Huang, Longfei, Yang, Yang
- Local PDF: not downloaded

## Linked summary

- [[summaries/1708 - Anchor-Guided Gradient Alignment for Incomplete Multimodal Learning]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Vision-language pre-training (VLP) has achieved remarkable performance across diverse multimodal
learning (MML) tasks. Recently, many efforts have focused on reconstructing missing modalities to
improve the adaptability of VLP models in incomplete MML scenarios. However, these approaches
overlook the learning imbalance under severe missing-modality conditions, i.e., the optimization
process is dominated by reconstructed samples, thereby weakening complete-sample representations. In
this paper, we propose a novel ANchor-guided Gradient Alignment (ANGA) framework to address this
issue. Specifically, we first retrieve similar instances to reconstruct the missing modalities,
thereby alleviating information deficiency. We then introduce an entropy-driven curriculum that
progressively incorporates reliable reconstructed samples together with complete ones to form an
optimization anchor, which guides gradient alignment to mitigate learning imbalance. Furthermore, we
design a semantic-enhanced adapter that leverages the retrieved instances to generate dynamic
prompts, further enhancing the robustness of the VLP model. Extensive experiments on widely used
datasets demonstrate the superiority of ANGA over state-of-the-art (SOTA) baselines across various
missing-modality scenarios. The code is available at this repository.

