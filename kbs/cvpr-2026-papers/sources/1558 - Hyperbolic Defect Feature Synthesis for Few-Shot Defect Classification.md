---
doc_type: source
venue: CVPR 2026
paper_index: 1558
---

# 1558. Hyperbolic Defect Feature Synthesis for Few-Shot Defect Classification

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Hyperbolic_Defect_Feature_Synthesis_for_Few-Shot_Defect_Classification_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Hyperbolic_Defect_Feature_Synthesis_for_Few-Shot_Defect_Classification_CVPR_2026_paper.pdf
- Authors: Li, Huimin, Hu, Boxuan, Zhang, Yulin, Zhou, Xiuzhuang, Hu, Junlin
- Local PDF: not downloaded

## Linked summary

- [[summaries/1558 - Hyperbolic Defect Feature Synthesis for Few-Shot Defect Classification]]

## Concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]

## Abstract

Defect synthesis, as a core technology for addressing the problem of few-shot defect classification,
has been widely adopted in industrial scenarios. It helps alleviate the problem of insufficient
model generalization capability owing to data scarcity by establishing a data augmentation pipeline.
Recently, remarkable progress has been achieved in both explicit defect image generation and
implicit defect feature synthesis approaches. However, existing methods are always conducted in
Euclidean space. Constrained by the flatness of Euclidean space, it is difficult to synthesize
defect data containing complex structures. In this paper, we attempt to explore defect generation in
hyperbolic space and propose a hyperbolic defect feature synthesis (HypDFS) method. By modeling the
potential defect distribution via a small number of hyperbolic defect prototypes and further
optimizing the synthetic defect features with the hierarchical defect contrastive loss in hyperbolic
space, our HypDFS method can obtain a better generalized defect representation that is more
conducive to downstream few-shot defect classification task. Extensive experiments on the MVTec-FS
benchmark and standard MTD dataset under the few-shot settings demonstrate that the proposed HypDFS
surpasses the Euclidean baseline by a large margin, showing promising prospects for defect synthesis
in hyperbolic space.

