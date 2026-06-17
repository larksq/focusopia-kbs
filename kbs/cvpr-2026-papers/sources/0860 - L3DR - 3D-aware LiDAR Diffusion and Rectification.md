---
doc_type: source
venue: CVPR 2026
paper_index: 860
---

# 0860. L3DR: 3D-aware LiDAR Diffusion and Rectification

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_L3DR_3D-aware_LiDAR_Diffusion_and_Rectification_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_L3DR_3D-aware_LiDAR_Diffusion_and_Rectification_CVPR_2026_paper.pdf
- Authors: Liu, Quan, Zhang, Xiaoqin, Shao, Ling, Lu, Shijian
- Local PDF: not downloaded

## Linked summary

- [[summaries/0860 - L3DR - 3D-aware LiDAR Diffusion and Rectification]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Range-view (RV) based LiDAR diffusion has recently made huge strides towards 2D photo-realism.
However, it neglects 3D geometry realism and often generates various RV artifacts such as depth
bleeding and wavy surfaces. We design L3DR, a 3D-aware LiDAR Diffusion and Rectification framework
that can regress and cancel RV artifacts in 3D space and restore local geometry accurately. Our
theoretical and empirical analysis reveals that 3D models are inherently superior to 2D models in
generating sharp and authentic boundaries. Leveraging such analysis, we design a 3D residual
regression network that rectifies RV artifacts and achieves superb geometry realism by predicting
point-level offsets in 3D space. On top of that, we design a Welsch Loss that helps focus on local
geometry and ignore anomalous regions effectively. Extensive experiments over multiple benchmarks
including KITTI, KITTI360, nuScenes and Waymo show that the proposed L3DR achieves state-of-the-art
generation and superior geometry-realism consistently. In addition, L3DR is generally applicable to
different LiDAR diffusion models with little computational overhead.

