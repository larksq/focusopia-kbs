---
doc_type: short
full_text: sources/2099 - Olbedo - An Albedo and Shading Aerial Dataset for Large-Scale Outdoor Environments.md
---

# 2099. Olbedo: An Albedo and Shading Aerial Dataset for Large-Scale Outdoor Environments

**Source type:** CVPR 2026 accepted paper
**Paper title:** Olbedo: An Albedo and Shading Aerial Dataset for Large-Scale Outdoor Environments
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Song_Olbedo_An_Albedo_and_Shading_Aerial_Dataset_for_Large-Scale_Outdoor_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Song_Olbedo_An_Albedo_and_Shading_Aerial_Dataset_for_Large-Scale_Outdoor_CVPR_2026_paper.pdf

## Abstract-backed summary

Intrinsic image decomposition (IID) of outdoor scenes is crucial for relighting, editing, and
understanding large-scale environments, but progress has been limited by the lack of real-world
datasets with reliable albedo and shading supervision. We introduce Olbedo, a large-scale aerial
dataset for outdoor albedo--shading decomposition in the wild. Olbedo contains 5,664 UAV images
captured across four landscape types, multiple years, and diverse illumination conditions. Each view
is accompanied by multi-view consistent albedo and shading maps, metric depth, surface normals, sun
and sky shading components, camera poses, and, for recent flights, measured HDR sky domes. These
annotations are derived from an inverse-rendering refinement pipeline over multi-view stereo
reconstructions and calibrated sky illumination, together with per-pixel confidence masks. We
demonstrate that Olbedo enables state-of-the-art IID models, including both CNN-based and
diffusion-based architectures originally trained on synthetic indoor data, to generalize to real
outdoor imagery: fine-tuning on Olbedo significantly improves single-view outdoor albedo prediction
on the MatrixCity benchmark. We further illustrate applications of Olbedo-trained models to
multi-view consistent relighting of 3D assets, material editing, and scene change analysis for urban
digital twins. We release the dataset, baseline models, and an evaluation protocol to support future
research in outdoor intrinsic decomposition and illumination-aware aerial vision.

## Key concepts

- [[concepts/inverse-rendering|Inverse Rendering]]
- [[concepts/layered-image-decomposition|Layered Image Decomposition]]
- [[concepts/metric-depth-estimation|Metric Depth Estimation]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]

## Source note

- [[sources/2099 - Olbedo - An Albedo and Shading Aerial Dataset for Large-Scale Outdoor Environments]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Song, Shuang, Huang, Debao, Deng, Deyan, Xiong, Haolin, Tang, Yang, Zhao, Yajie, Qin, Rongjun

