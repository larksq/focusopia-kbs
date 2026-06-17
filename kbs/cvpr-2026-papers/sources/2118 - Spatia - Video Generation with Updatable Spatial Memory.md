---
doc_type: source
venue: CVPR 2026
paper_index: 2118
---

# 2118. Spatia: Video Generation with Updatable Spatial Memory

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Spatia_Video_Generation_with_Updatable_Spatial_Memory_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_Spatia_Video_Generation_with_Updatable_Spatial_Memory_CVPR_2026_paper.pdf
- Authors: Zhao, Jinjing, Wei, Fangyun, Liu, Zhening, Zhang, Hongyang, Xu, Chang, Lu, Yan
- Local PDF: not downloaded

## Linked summary

- [[summaries/2118 - Spatia - Video Generation with Updatable Spatial Memory]]

## Concepts

- [[concepts/slam|SLAM]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/visual-slam|Visual SLAM]]

## Abstract

Existing video generation models struggle to maintain long-term spatial and temporal consistency due
to the dense, high-dimensional nature of video signals. To overcome this limitation, we propose
Spatia, a spatial memory-aware video generation framework that explicitly preserves a 3D scene point
cloud as persistent spatial memory. Spatia iteratively generates video clips conditioned on this
spatial memory and continuously updates it through visual SLAM. This dynamic-static disentanglement
design enhances spatial consistency throughout the generation process while preserving the model's
ability to produce realistic dynamic entities. Furthermore, Spatia enables applications such as
explicit camera control and 3D-aware interactive editing, providing a geometrically grounded
framework for scalable, memory-driven video generation.

