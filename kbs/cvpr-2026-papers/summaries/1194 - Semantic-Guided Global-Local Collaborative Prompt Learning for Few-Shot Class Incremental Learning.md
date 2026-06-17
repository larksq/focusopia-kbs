---
doc_type: short
full_text: sources/1194 - Semantic-Guided Global-Local Collaborative Prompt Learning for Few-Shot Class Incremental Learning.md
---

# 1194. Semantic-Guided Global-Local Collaborative Prompt Learning for Few-Shot Class Incremental Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Semantic-Guided Global-Local Collaborative Prompt Learning for Few-Shot Class Incremental Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yan_Semantic-Guided_Global-Local_Collaborative_Prompt_Learning_for_Few-Shot_Class_Incremental_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yan_Semantic-Guided_Global-Local_Collaborative_Prompt_Learning_for_Few-Shot_Class_Incremental_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Few-Shot Class-Incremental Learning (FSCIL) poses a critical challenge in machine learning,
requiring models to continuously integrate novel classes with limited samples while preserving
knowledge of previously seen classes. While existing FSCIL approaches have demonstrated promising
results, they still suffer from catastrophic forgetting and few-shot overfitting due to the
challenge of balancing old knowledge retention with new knowledge acquisition. To address these
challenges, we propose an innovative Semantic-Guided Global-Local Collaborative Prompt Learning
(SGLC) framework. Built upon powerful pre-trained Vision-Language Models (VLMs), the framework first
introduces a dual-alignment mechanism: globally aligning visual features with visual-textual
prototypes and locally aligning multi-view visual features with local textual attribute features,
which facilitates effective knowledge learning while preserving existing knowledge via frozen
prototypes of previous classes. Furthermore, to alleviate overfitting, we incorporate Large Language
Models (LLMs) to generate semantically rich textual descriptions, which simultaneously guide both
global and local prompt learning through knowledge distillation. Extensive experiments on the
miniImageNet, CIFAR-100, and CUB200 datasets demonstrate that SGLC performs favorably against the
state-of-the-art methods.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/prompt-learning|Prompt Learning]]

## Source note

- [[sources/1194 - Semantic-Guided Global-Local Collaborative Prompt Learning for Few-Shot Class Incremental Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yan, Yongxin, Chen, Weisen, Chen, Xingye, Shao, Yuanjie, Zuo, Zhengrong, Tan, Wenming, Ren, Wenqi, Gao, Changxin, Sang, Nong

