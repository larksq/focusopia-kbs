---
doc_type: source
venue: CVPR 2026
paper_index: 2455
---

# 2455. Granulon: Awakening Pixel-Level Visual Encoders with Adaptive Multi-Granularity Semantics for MLLM

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mao_Granulon_Awakening_Pixel-Level_Visual_Encoders_with_Adaptive_Multi-Granularity_Semantics_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mao_Granulon_Awakening_Pixel-Level_Visual_Encoders_with_Adaptive_Multi-Granularity_Semantics_for_CVPR_2026_paper.pdf
- Authors: Mao, Junyuan, Li, Qiankun, Meng, Linghao, He, Zhicheng, Zhou, Xinliang, Wang, Kun, Liu, Yang, Jin, Yueming
- Local PDF: not downloaded

## Linked summary

- [[summaries/2455 - Granulon - Awakening Pixel-Level Visual Encoders with Adaptive Multi-Granularity Semantics for MLLM]]

## Concepts

- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Recent advances in multimodal large language models largely rely on CLIP-based visual encoders,
which emphasize global semantic alignment but struggle with fine-grained visual understanding. In
contrast, DINOv3 provides strong pixel-level perception yet lacks coarse-grained semantic
abstraction, leading to limited multi-granularity reasoning. To address this gap, we propose
Granulon, a novel DINOv3-based MLLM with adaptive granularity augmentation. Granulon introduces a
text-conditioned granularity Controller that dynamically adjusts the visual abstraction level
according to the semantic scope of the textual input, and an Adaptive Token Aggregation module that
performs granularity-guided pooling and relation-aware clustering to produce compact, semantically
rich visual tokens. This design enables unified "pixel-to-fine-to-coarse" reasoning within a single
forward pass. Extensive and interpretable experiments demonstrate that Granulon improves accuracy by
30% and reduces hallucination by 20%, outperforming all visual encoders under identical settings.
Code is available at the Supplementary.

