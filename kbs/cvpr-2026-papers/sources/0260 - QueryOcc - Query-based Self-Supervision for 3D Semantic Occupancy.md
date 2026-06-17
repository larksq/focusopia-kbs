---
doc_type: source
venue: CVPR 2026
paper_index: 260
---

# 0260. QueryOcc: Query-based Self-Supervision for 3D Semantic Occupancy

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lilja_QueryOcc_Query-based_Self-Supervision_for_3D_Semantic_Occupancy_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lilja_QueryOcc_Query-based_Self-Supervision_for_3D_Semantic_Occupancy_CVPR_2026_paper.pdf
- Authors: Lilja, Adam, Lan, Ji, Fu, Junsheng, Hammarstrand, Lars
- Local PDF: not downloaded

## Linked summary

- [[summaries/0260 - QueryOcc - Query-based Self-Supervision for 3D Semantic Occupancy]]

## Concepts

- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/semantic-occupancy-prediction|Semantic Occupancy Prediction]]

## Abstract

Learning 3D scene geometry and semantics from images is a core challenge in computer vision and a
key capability for autonomous driving. Since large-scale 3D annotation is prohibitively expensive,
recent work explores self-supervised learning directly from sensor data without manual labels.
Existing approaches either rely on 2D rendering consistency, where 3D structure emerges only
implicitly, or on discretized voxel grids from accumulated lidar point clouds, limiting spatial
precision and scalability. We introduce QueryOcc, a query-based self-supervised framework that
learns continuous 3D semantic occupancy directly through independent 4D spatio-temporal queries
sampled across adjacent frames. The framework supports supervision from either pseudo-point clouds
derived from vision foundation models or raw lidar data. To enable long-range supervision and
reasoning under constant memory, we introduce a contractive scene representation that preserves
near-field detail while smoothly compressing distant regions.QueryOcc surpasses previous
camera-based methods by 26% in semantic RayIoU on the self-supervised Occ3D-nuScenes benchmark while
running at 11.6 FPS, demonstrating that direct 4D query supervision enables strong self-supervised
occupancy learning.

