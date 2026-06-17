---
doc_type: source
venue: CVPR 2026
paper_index: 1583
---

# 1583. PositionIC: Unified Position and Identity Consistency for Image Customization

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_PositionIC_Unified_Position_and_Identity_Consistency_for_Image_Customization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_PositionIC_Unified_Position_and_Identity_Consistency_for_Image_Customization_CVPR_2026_paper.pdf
- Authors: Hu, Junjie, Han, Tianyang, Ma, Kai, Gao, Jialin, Song, Yang, He, Xianhua, Luo, Junfeng, Wei, Xiaoming, Zhang, Wenqiang
- Local PDF: not downloaded

## Linked summary

- [[summaries/1583 - PositionIC - Unified Position and Identity Consistency for Image Customization]]

## Concepts

- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/subject-driven-image-generation|Subject-Driven Image Generation]]

## Abstract

Recent subject-driven image customization excels in fidelity, yet fine-grained instance-level
spatial control remains an elusive challenge, hindering real-world applications. This limitation
stems from two factors: a scarcity of scalable, position-annotated datasets, and the entanglement of
identity and layout by global attention mechanisms. To this end, we introduce PositionIC, a unified
framework for high-fidelity, spatially controllable multi-subject customization. First, we present
BMPDS, the first automatic data-synthesis pipeline for position-annotated multi-subject datasets,
effectively providing crucial spatial supervision. Second, we design a lightweight, layout-aware
diffusion framework that integrates a novel visibility-aware attention mechanism. This mechanism
explicitly models spatial relationships via an NeRF-inspired volumetric weight regulation to
effectively decouple instance-level spatial embeddings from semantic identity features, enabling
precise, occlusion-aware placement of multiple subjects. Extensive experiments demonstrate
PositionIC achieves state-of-the-art performance on public benchmarks, setting new records for
spatial precision and identity consistency. Our work represents a significant step towards truly
controllable, high-fidelity image customization in multi-entity scenarios.Code and data:
https://github.com/MeiGen-AI/PositionIC.

