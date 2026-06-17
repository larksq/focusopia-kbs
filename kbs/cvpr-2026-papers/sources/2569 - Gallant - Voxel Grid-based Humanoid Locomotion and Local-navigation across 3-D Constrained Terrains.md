---
doc_type: source
venue: CVPR 2026
paper_index: 2569
---

# 2569. Gallant: Voxel Grid-based Humanoid Locomotion and Local-navigation across 3-D Constrained Terrains

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ben_Gallant_Voxel_Grid-based_Humanoid_Locomotion_and_Local-navigation_across_3-D_Constrained_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ben_Gallant_Voxel_Grid-based_Humanoid_Locomotion_and_Local-navigation_across_3-D_Constrained_CVPR_2026_paper.pdf
- Authors: Ben, Qingwei, Xu, Botian, Li, Kailin, Jia, Feiyu, Zhang, Wentao, Wang, Jingping, Wang, Jingbo, Lin, Dahua, Pang, Jiangmiao
- Local PDF: not downloaded

## Linked summary

- [[summaries/2569 - Gallant - Voxel Grid-based Humanoid Locomotion and Local-navigation across 3-D Constrained Terrains]]

## Concepts

- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/embodied-navigation|Embodied Navigation]]

## Abstract

Robust humanoid locomotion requires accurate and globally consistent perception of the surrounding
3D environment. However, existing perception modules, mainly based on depth images or elevation
maps, offer only partial and locally flattened views of the environment, failing to capture the full
3D structure. This paper presents Gallant, a voxel-grid-based framework for humanoid locomotion and
local navigation in 3D constrained terrains. It leverages voxelized LiDAR data as a lightweight and
structured perceptual representation, and employs a z-grouped 2D CNN to map this representation to
the control policy, enabling fully end-to-end optimization. A high-fidelity LiDAR simulation that
dynamically generates realistic observations is developed to support scalable, LiDAR-based training
and ensure sim-to-real consistency. Experimental results show that Gallant's broader perceptual
coverage facilitates the use of a single policy that goes beyond the limitations of previous methods
confined to ground-level obstacles, extending to lateral clutter, overhead constraints, multi-level
structures, and narrow passages. Gallant also firstly achieves over-90% success rates in challenging
scenarios such as stair climbing and stepping onto elevated platforms through improved end-to-end
optimization. Website: https://gallantloco.github.io/.

