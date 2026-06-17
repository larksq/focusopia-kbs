---
doc_type: source
venue: CVPR 2026
paper_index: 89
---

# 0089. Beyond Text Prompts: Precise Concept Erasure through Text-Image Collaboration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Beyond_Text_Prompts_Precise_Concept_Erasure_through_Text-Image_Collaboration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Beyond_Text_Prompts_Precise_Concept_Erasure_through_Text-Image_Collaboration_CVPR_2026_paper.pdf
- Authors: Li, Jun, Xiong, Lizhi, Li, Ziqiang, Jiang, Weiwei, Fu, Zhangjie, Li, Yong, Xie, Guo-Sen
- Local PDF: not downloaded

## Linked summary

- [[summaries/0089 - Beyond Text Prompts - Precise Concept Erasure through Text-Image Collaboration]]

## Concepts

- [[concepts/concept-erasure|Concept Erasure]]
- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/open-vocabulary-detection|Open-Vocabulary Detection]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Text-to-image generative models have achieved impressive fidelity and diversity, but can
inadvertently produce unsafe or undesirable content due to implicit biases embedded in large-scale
training datasets.Existing concept erasure methods, whether text-only or image-assisted, face
trade-offs: textual approaches often fail to fully suppress concepts, while naive image-guided
methods risk over-erasing unrelated content. We propose TICoE, a Text-Image Collaborative Erasing
framework that achieves precise and faithful concept removal through a continuous convex concept
manifold and hierarchical visual representation learning. TICoE precisely removes target concepts
while preserving unrelated semantic and visual content. To objectively assess the quality of
erasure, we further introduce a fidelity-oriented evaluation strategy that measures post-erasure
usability. Experiments on multiple benchmarks show that TICoE surpasses prior methods in concept
removal precision and content fidelity, enabling safer, more controllable text-to-image generation.

