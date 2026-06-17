---
doc_type: short
full_text: sources/3493 - Geometry-as-context - Modulating Explicit 3D in Scene-consistent Video Generation to Geometry Context.md
---

# 3493. Geometry-as-context: Modulating Explicit 3D in Scene-consistent Video Generation to Geometry Context

**Source type:** CVPR 2026 accepted paper
**Paper title:** Geometry-as-context: Modulating Explicit 3D in Scene-consistent Video Generation to Geometry Context
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_Geometry-as-context_Modulating_Explicit_3D_in_Scene-consistent_Video_Generation_to_Geometry_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_Geometry-as-context_Modulating_Explicit_3D_in_Scene-consistent_Video_Generation_to_Geometry_CVPR_2026_paper.pdf

## Abstract-backed summary

Scene-consistent video generation aims to create videos that explore 3D scenes based on a camera
trajectory. Previous methods rely on video generation models with external memory for consistency,
or iterative 3D reconstruction and inpainting, which accumulate errors during inference due to
incorrect intermediary outputs, non-differentiable processes, and separate models. To overcome these
limitations, we introduce "geometry-as-context". It iteratively completes the following steps using
an autoregressive camera-controlled video generation model: (1) estimates the geometry of the
current view necessary for 3D reconstruction, and (2) simulates and restores novel view images
rendered by the 3D scene. Under this multi-task framework, we develop the camera gated attention
module to enhance the model's capability to effectively leverage camera poses. During the training
phase, text contexts are utilized to ascertain whether geometric or RGB images should be generated.
To ensure that the model can generate RGB-only outputs during inference, the geometry context is
randomly dropped from the interleaved text-image-geometry training sequence. The method has been
tested on scene video generation with one-direction and forth-and-back trajectories. The results
show its superiority over previous approaches in maintaining scene consistency and camera control.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3493 - Geometry-as-context - Modulating Explicit 3D in Scene-consistent Video Generation to Geometry Context]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hu, JiaKui, Liu, Jialun, Yang, Liying, Zhang, Xinliang, Li, Kaiwen, Zeng, Shuang, Li, Yuanwei, Huang, Haibin, Zhang, Chi, Lu, Yanye

