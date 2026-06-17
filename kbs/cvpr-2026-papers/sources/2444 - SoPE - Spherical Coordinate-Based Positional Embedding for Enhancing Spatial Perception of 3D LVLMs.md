---
doc_type: source
venue: CVPR 2026
paper_index: 2444
---

# 2444. SoPE: Spherical Coordinate-Based Positional Embedding for Enhancing Spatial Perception of 3D LVLMs

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yip_SoPE_Spherical_Coordinate-Based_Positional_Embedding_for_Enhancing_Spatial_Perception_of_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yip_SoPE_Spherical_Coordinate-Based_Positional_Embedding_for_Enhancing_Spatial_Perception_of_CVPR_2026_paper.pdf
- Authors: Yip, Koonting, Zhao, Qiyan, Yu, Wenhao, Yuen, Liangyu, Li, Mingkai, Zhang, Xiaofeng, Ji, Jianmin, Zhang, Yanyong, Jiang, Qing, Yuen, Ka-Veng
- Local PDF: not downloaded

## Linked summary

- [[summaries/2444 - SoPE - Spherical Coordinate-Based Positional Embedding for Enhancing Spatial Perception of 3D LVLMs]]

## Concepts

- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

3D Large Vision-Language Models (3D LVLMs) built upon Large Language Models (LLMs) have achieved
remarkable progress across various multimodal tasks. However, their inherited position-dependent
modeling mechanism, Rotary Position Embedding (RoPE), remains suboptimal for 3D multimodal
understanding. The vanilla RoPE formulation fails to preserve essential three-dimensional spatial
structures when encoding 3D tokens, and its relative distance computation overlooks angular
dependencies hindering the model's ability to capture directional variations in visual
representations. To overcome these limitations, we introduce Spherical Coordinate-based Positional
Embedding (SoPE). Our method maps point-cloud token indices into a 3D spherical coordinate space,
enabling unified modeling of spatial locations and directional angles. This formulation preserves
the inherent geometric structure of point-cloud data, enhances spatial awareness, and yields more
consistent and expressive geometric representations for multimodal learning. In addition, we
introduce a multi-scale frequency mixing strategy to fuse feature information across different
frequency domains. Experimental results on multiple 3D scene benchmarks validate the effectiveness
of our approach, while real-world deployment experiments further demonstrate its strong
generalization capability.

