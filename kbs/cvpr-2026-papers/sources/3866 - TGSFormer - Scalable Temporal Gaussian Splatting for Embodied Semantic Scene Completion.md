---
doc_type: source
venue: CVPR 2026
paper_index: 3866
---

# 3866. TGSFormer: Scalable Temporal Gaussian Splatting for Embodied Semantic Scene Completion

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qian_TGSFormer_Scalable_Temporal_Gaussian_Splatting_for_Embodied_Semantic_Scene_Completion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qian_TGSFormer_Scalable_Temporal_Gaussian_Splatting_for_Embodied_Semantic_Scene_Completion_CVPR_2026_paper.pdf
- Authors: Qian, Rui, Cao, Haozhi, Deng, Tianchen, Hu, Tianxin, Guo, Weixiang, Yuan, Shenghai, Xie, Lihua
- Local PDF: not downloaded

## Linked summary

- [[summaries/3866 - TGSFormer - Scalable Temporal Gaussian Splatting for Embodied Semantic Scene Completion]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-semantic-segmentation|3D Semantic Segmentation]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/semantic-occupancy-prediction|Semantic Occupancy Prediction]]

## Abstract

Embodied 3D Semantic Scene Completion (SSC) infers dense geometry and semantics from continuous
egocentric observations. Most existing Gaussian-based methods rely on random initialization of many
primitives within predefined spatial bounds, resulting in redundancy and poor scalability to
unbounded scenes. Recent depth-guided approach alleviates this issue but remains local, suffering
from latency and memory overhead as scale increases. To overcome these challenges, we propose
TGSFormer, a scalable Temporal Gaussian Splatting framework for embodied SSC. It maintains a
persistent Gaussian memory for temporal prediction, without relying on image coherence or frame
caches. For temporal fusion, a Dual Temporal Encoder jointly processes current and historical
Gaussian features through confidence-aware cross-attention. Subsequently, a Confidence-aware Voxel
Fusion module merges overlapping primitives into voxel-aligned representations, regulating density
and maintaining compactness. Extensive experiments demonstrate that TGSFormer achieves
state-of-the-art results on both local and embodied SSC benchmarks, offering superior accuracy and
scalability with significantly fewer primitives while maintaining consistent long-term scene
integrity. The code will be released upon acceptance.

