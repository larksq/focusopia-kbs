---
doc_type: source
venue: CVPR 2026
paper_index: 4020
---

# 4020. Bayesian Decomposition and Semantic Completion for Few-shot Semantic Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_Bayesian_Decomposition_and_Semantic_Completion_for_Few-shot_Semantic_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Bayesian_Decomposition_and_Semantic_Completion_for_Few-shot_Semantic_Segmentation_CVPR_2026_paper.pdf
- Authors: Shi, Guangchen, Wu, Yirui, Zhu, Wei, Wang, Tao, Zhang, Hao, Li, Bo, Lu, Tong
- Local PDF: not downloaded

## Linked summary

- [[summaries/4020 - Bayesian Decomposition and Semantic Completion for Few-shot Semantic Segmentation]]

## Concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Few-shot Semantic Segmentation (FSS) aims to segment objects of novel categories given only a
handful of labeled examples. However, existing methods often rely on complex category-specific
modeling, resulting in high computational cost and limited generalization under low-data regimes. To
address these challenges, we propose a Bayesian Probabilistic Network (BPNet) that reformulates FSS
as a composition of three interpretable components: a prior, a likelihood, and a class-consistency
term. Specifically, an efficient Segment Anything Model (SAM) is employed to generate fragmented
prior regions for the query image, while both the likelihood and the consistency terms are estimated
by a lightweight Class-Agnostic Localization Model (CALM). CALM simultaneously predicts the class
consistency between support-query pairs through a binary classification head and estimates the
likelihood by localizing the target region in the support image. By evaluating SAM-generated regions
in parallel, CALM can efficiently identify the core region, thereby transforming the segmentation
problem into a simple binary classification task. Furthermore, to mitigate the semantic
incompleteness of SAM proposals, we introduce an attention-based Semantic Completion Module (SCM),
which leverages local and global context cues to integrate fragmented regions into semantically
complete masks. Extensive experiments demonstrate that BPNet achieves state-of-the-art performance
while maintaining high efficiency.

