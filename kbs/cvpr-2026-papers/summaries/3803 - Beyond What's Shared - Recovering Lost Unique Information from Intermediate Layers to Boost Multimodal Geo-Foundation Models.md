---
doc_type: short
full_text: sources/3803 - Beyond What's Shared - Recovering Lost Unique Information from Intermediate Layers to Boost Multimodal Geo-Foundation Models.md
---

# 3803. Beyond What's Shared: Recovering Lost Unique Information from Intermediate Layers to Boost Multimodal Geo-Foundation Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond What's Shared: Recovering Lost Unique Information from Intermediate Layers to Boost Multimodal Geo-Foundation Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Beyond_Whats_Shared_Recovering_Lost_Unique_Information_from_Intermediate_Layers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Beyond_Whats_Shared_Recovering_Lost_Unique_Information_from_Intermediate_Layers_CVPR_2026_paper.pdf

## Abstract-backed summary

Learning general-purpose representations of geographic locations has become essential to geospatial
tasks such as population estimation and environmental monitoring. To obtain such representations,
multimodal geo-foundation models often use contrastive learning (CL) to align satellite imagery with
geo-coordinates, implicitly assuming that cross-modal (shared) information suffices for downstream
tasks. However, given the breadth of tasks, task-relevant information may lie beyond the shared
space, so retaining modality-specific (unique) features can improve task performance. Prior methods
retain unique information through extra training objectives or external models, increasing training
complexity. Motivated by the conventional wisdom that earlier layers capture general input features
while later layers become task-specific, we hypothesize that intermediate layers in CL models retain
more modality-specific structure than the alignment-optimized final layer. Through a trifecta
layerwise analysis of modality gap, representation similarity, and mutual information, we validate
this trend and find that fusing intermediate (more unique) and final (more shared) representations
yields consistent gains on diverse geospatial tasks. Our findings reveal underutilized information
diversity in CL models and show that simple layerwise fusion is an efficient path to richer
geo-embeddings.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3803 - Beyond What's Shared - Recovering Lost Unique Information from Intermediate Layers to Boost Multimodal Geo-Foundation Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, JangHyeon, Dias, Philipe Ambrozio, Chiang, Yao-Yi, Lunga, Dalton

