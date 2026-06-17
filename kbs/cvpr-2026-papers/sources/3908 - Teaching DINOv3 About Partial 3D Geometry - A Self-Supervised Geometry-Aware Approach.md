---
doc_type: source
venue: CVPR 2026
paper_index: 3908
---

# 3908. Teaching DINOv3 About Partial 3D Geometry: A Self-Supervised Geometry-Aware Approach

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ehm_Teaching_DINOv3_About_Partial_3D_Geometry_A_Self-Supervised_Geometry-Aware_Approach_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ehm_Teaching_DINOv3_About_Partial_3D_Geometry_A_Self-Supervised_Geometry-Aware_Approach_CVPR_2026_paper.pdf
- Authors: Ehm, Viktoria, Cao, Dongliang, Marin, Riccardo, Scholz, Daniel, Wang, Weikang, Bernard, Florian, Cremers, Daniel
- Local PDF: not downloaded

## Linked summary

- [[summaries/3908 - Teaching DINOv3 About Partial 3D Geometry - A Self-Supervised Geometry-Aware Approach]]

## Concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Abstract

Partial shape matching is a crucial yet underexplored problem in 3D vision, with significant
relevance to real-world scenarios where shapes are often only partially observed. Existing feature
descriptors face difficulties in this setting, as traditional representations either struggle with
the boundaries of partial shapes or heavily depend on the shape's spatial position. While existing
approaches have employed DINO features for partial shape matching, these features are not inherently
suited for handling partial observations. In this work, we propose a method to refine DINO features
using LoRA-based self-supervised learning, enabling the generation of feature descriptors that are
robust to partiality. Our features substantially improve performance on partial shape matching
compared to traditional or vision foundation features. Additionally, when integrated into existing
partial shape matching pipelines, we achieve state-of-the-art results on partial shape matching and
left-right prediction benchmarks.

