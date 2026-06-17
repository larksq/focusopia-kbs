---
doc_type: short
full_text: sources/2630 - RaGS - Unleashing 3D Gaussian Splatting from 4D Radar and Monocular Cue for 3D Object Detection.md
---

# 2630. RaGS: Unleashing 3D Gaussian Splatting from 4D Radar and Monocular Cue for 3D Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** RaGS: Unleashing 3D Gaussian Splatting from 4D Radar and Monocular Cue for 3D Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bai_RaGS_Unleashing_3D_Gaussian_Splatting_from_4D_Radar_and_Monocular_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bai_RaGS_Unleashing_3D_Gaussian_Splatting_from_4D_Radar_and_Monocular_CVPR_2026_paper.pdf

## Abstract-backed summary

4D millimeter-wave radar is a promising sensing modality for autonomous driving, yet effective 3D
object detection from 4D radar and monocular images remains challenging. Existing fusion approaches
either rely on instance proposals lacking global context or dense BEV grids constrained by rigid
structures, lacking a flexible and adaptive representation for diverse scenes. To address this, we
propose RaGS, the first framework that models the scene as a continuous field of Gaussians, enabling
dynamic resource allocation to foreground objects detection while maintaining flexibility and
efficiency. Specifically, RaGS adopts a cascaded pipeline to construct and progressively refine the
Gaussian field. It begins with Frustum-based Localization Initiation (FLI), which unprojects
foreground pixels to initialize coarse Gaussian centers. Then, Iterative Multimodal Aggregation
(IMA) explicitly exploits image semantics and implicitly integrates 4D radar velocity geometry to
refine the Gaussians within regions of interest. Finally, Multi-level Gaussian Fusion (MGF) renders
the Gaussian field into hierarchical BEV features for 3D object detection. By dynamically focusing
on sparse and informative regions, RaGS achieves object-centric precision and comprehensive scene
perception. Extensive experiments on View-of-Delft, TJ4DRadSet, and OmniHD-Scenes demonstrate its
robustness and SOTA performance. Source code is available at https://github.com/shawnnnkb/RaGS.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/2630 - RaGS - Unleashing 3D Gaussian Splatting from 4D Radar and Monocular Cue for 3D Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bai, Xiaokai, Zhou, Chenxu, Zheng, Lianqing, Liu, Jianan, Cao, Si-Yuan, Zhang, Xiaohan, Li, Yiming, Zhang, Zhengzhuang, Shen, Hui-Liang

