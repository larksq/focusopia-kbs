---
doc_type: short
full_text: sources/2717 - CaT-GS - Efficient 3DGS Rendering for Large-Scale Scenes with Inter-frame Caching and Tile Scheduling.md
---

# 2717. CaT-GS: Efficient 3DGS Rendering for Large-Scale Scenes with Inter-frame Caching and Tile Scheduling

**Source type:** CVPR 2026 accepted paper
**Paper title:** CaT-GS: Efficient 3DGS Rendering for Large-Scale Scenes with Inter-frame Caching and Tile Scheduling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_CaT-GS_Efficient_3DGS_Rendering_for_Large-Scale_Scenes_with_Inter-frame_Caching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_CaT-GS_Efficient_3DGS_Rendering_for_Large-Scale_Scenes_with_Inter-frame_Caching_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent breakthroughs in 3D Gaussian Splatting (3DGS) have advanced neural rendering with high
fidelity and speed. However, its performance degrades significantly in large-scale scenes due to the
computational burden of tile-based rasterization. Existing optimization efforts either require
costly scene re-training or focus on narrow aspects of the pipeline, overlooking critical
inefficiencies in real-world deployments. Through a comprehensive analysis, we identify three
primary sources of redundancy and low GPU utilization: redundant inter-frame pre-processing,
viewpoint-based occlusion redundancy, and severe tile-level load imbalance. To address these issues,
we propose CaT-GS, a novel and efficient 3DGS rendering pipeline. CaT-GS introduces a speculative
multi-frame preprocessing method to eliminate redundant computations across consecutive frames, and
an inter-frame caching mechanism to eliminate viewpoint redundant rendering stages. Furthermore, it
refactors rasterization tasks with a dedicated kernel to mitigate tile load imbalance, significantly
boosting GPU utilization. Extensive experiments demonstrate that CaT-GS achieves a speedup of up to
10 times over the original 3DGS and up to 70% over previous state-of-the-art methods, establishing a
new benchmark for high-fidelity, real-time rendering of large-scale scenes.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/2717 - CaT-GS - Efficient 3DGS Rendering for Large-Scale Scenes with Inter-frame Caching and Tile Scheduling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Tingjia, Chen, Bo, Liu, Shengzhong, Wu, Fan, Chen, Guihai

