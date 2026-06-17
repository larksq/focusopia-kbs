---
doc_type: source
venue: CVPR 2026
paper_index: 3349
---

# 3349. SEA-Flow3D: Simplified, Efficient, and Accurate Scene Flow via Spatial Vector Sampling and Multi-scale Refinement

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ling_SEA-Flow3D_Simplified_Efficient_and_Accurate_Scene_Flow_via_Spatial_Vector_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ling_SEA-Flow3D_Simplified_Efficient_and_Accurate_Scene_Flow_via_Spatial_Vector_CVPR_2026_paper.pdf
- Authors: Ling, Han, Sun, Quansen, Yao, Yinghua, Tsang, Ivor, Sun, Yinghui
- Local PDF: not downloaded

## Linked summary

- [[summaries/3349 - SEA-Flow3D - Simplified, Efficient, and Accurate Scene Flow via Spatial Vector Sampling and Multi-scale Refinement]]

## Concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/scene-flow-estimation|Scene Flow Estimation]]

## Abstract

Although depth-assisted scene flow estimation has advanced rapidly, mainstream dense frameworks
(e.g., RAFT-3D) still rely primarily on 2D feature correlations to optimize 3D motion fields, which
hinders their ability to exploit 3D structural priors effectively and consequently limits robustness
in complex scenes. We present SEA-Flow3D, a simple, efficient, and accurate framework for dense
scene flow estimation. At its core lies a Spatial Vector Sampling (SVS) module that jointly samples
3D coordinates and correlation volumes within the local neighborhood of matched points, producing a
direction-aware correlation representation with explicit spatial vectors and providing strong
geometric guidance for subsequent optimization. Following the simplicity-and-efficiency principle,
SEA-Flow3D adopts a RAFT-style multi-scale recurrent refinement architecture, integrating an
RNN-based optimizer with context-guided upsampling to achieve higher accuracy with fewer iterations.
Extensive experiments on KITTI and Sintel demonstrate that SEA-Flow3D achieves state-of-the-art
performance while maintaining remarkable efficiency and a lightweight design. Code page:
https://github.com/HanLingsgjk/SEAFLOW3D.

