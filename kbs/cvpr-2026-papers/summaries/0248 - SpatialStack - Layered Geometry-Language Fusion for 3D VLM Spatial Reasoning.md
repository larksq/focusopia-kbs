---
doc_type: short
full_text: sources/0248 - SpatialStack - Layered Geometry-Language Fusion for 3D VLM Spatial Reasoning.md
---

# 0248. SpatialStack: Layered Geometry-Language Fusion for 3D VLM Spatial Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** SpatialStack: Layered Geometry-Language Fusion for 3D VLM Spatial Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_SpatialStack_Layered_Geometry-Language_Fusion_for_3D_VLM_Spatial_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_SpatialStack_Layered_Geometry-Language_Fusion_for_3D_VLM_Spatial_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Large vision-language models (VLMs) still struggle with reliable 3D spatial reasoning, a core
capability for embodied and physical AI systems. This limitation arises from their inability to
capture fine-grained 3D geometry and spatial relationships. While recent efforts have introduced
multi-view geometry transformers into VLMs, they typically fuse only the deep-layer features from
vision and geometry encoders, discarding rich hierarchical signals and creating a fundamental
bottleneck for spatial understanding. To overcome this, we propose SpatialStack, a general
hierarchical fusion framework that progressively aligns vision, geometry, and language
representations across the model hierarchy. Moving beyond conventional late-stage vision-geometry
fusion, SpatialStack stacks and synchronizes multi-level geometric features with the language
backbone, enabling the model to capture both local geometric precision and global contextual
semantics. Building upon this framework, we develop VLM-SpatialStack, a model that achieves
state-of-the-art performance on multiple 3D spatial reasoning benchmarks. Extensive experiments and
ablations demonstrate that our multi-level fusion strategy consistently enhances 3D understanding
and generalizes robustly across diverse spatial reasoning tasks, establishing SpatialStack as an
effective and extensible design paradigm for vision-language-geometry integration in next-generation
multimodal physical AI systems.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Source note

- [[sources/0248 - SpatialStack - Layered Geometry-Language Fusion for 3D VLM Spatial Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Jian, Zhou, Shijie, Liu, Bangya, Kadambi, Achuta, Fan, Zhiwen

