---
doc_type: short
full_text: sources/1009 - OccuFly - A 3D Vision Benchmark for Semantic Scene Completion from the Aerial Perspective.md
---

# 1009. OccuFly: A 3D Vision Benchmark for Semantic Scene Completion from the Aerial Perspective

**Source type:** CVPR 2026 accepted paper
**Paper title:** OccuFly: A 3D Vision Benchmark for Semantic Scene Completion from the Aerial Perspective
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gross_OccuFly_A_3D_Vision_Benchmark_for_Semantic_Scene_Completion_from_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gross_OccuFly_A_3D_Vision_Benchmark_for_Semantic_Scene_Completion_from_CVPR_2026_paper.pdf

## Abstract-backed summary

Semantic Scene Completion (SSC) is essential for 3D perception in mobile robotics, as it enables
holistic scene understanding by jointly estimating dense volumetric occupancy and per-voxel
semantics. Although SSC has been widely studied in terrestrial domains such as autonomous driving,
aerial settings like autonomous flying remain largely unexplored, thereby limiting progress on
downstream applications. Furthermore, LiDAR sensors are the primary modality for SSC data
generation, which poses challenges for most uncrewed aerial vehicles (UAVs) due to flight
regulations, mass and energy constraints, and the sparsity of LiDAR point clouds from elevated
viewpoints. To address these limitations, we propose a LiDAR-free, camera-based data generation
framework. By leveraging classical 3D reconstruction, our framework automates semantic label
transfer by lifting <10% of annotated images into the reconstructed point cloud, substantially
minimizing manual 3D annotation effort. Based on this framework, we introduce OccuFly, the first
real-world, camera-based aerial SSC benchmark, captured across multiple altitudes and all seasons.
OccuFly provides over 20,000 samples of images, semantic voxel grids, and metric depth maps across
21 semantic classes in urban, industrial, and rural environments, and follows established data
organization for seamless integration. We benchmark both SSC and metric monocular depth estimation
on OccuFly, revealing fundamental limitations of current vision foundation models in aerial settings
and establishing new challenges for robust 3D scene understanding in the aerial domain. Visit
https://github.com/markus-42/occufly.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/3d-semantic-segmentation|3D Semantic Segmentation]]
- [[concepts/metric-depth-estimation|Metric Depth Estimation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/1009 - OccuFly - A 3D Vision Benchmark for Semantic Scene Completion from the Aerial Perspective]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gross, Markus, Matha, Sai B., Fahmy, Aya, Song, Rui, Cremers, Daniel, Meeß, Henri

