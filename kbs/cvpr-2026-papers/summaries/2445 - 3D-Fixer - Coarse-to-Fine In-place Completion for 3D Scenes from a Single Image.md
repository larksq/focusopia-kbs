---
doc_type: short
full_text: sources/2445 - 3D-Fixer - Coarse-to-Fine In-place Completion for 3D Scenes from a Single Image.md
---

# 2445. 3D-Fixer: Coarse-to-Fine In-place Completion for 3D Scenes from a Single Image

**Source type:** CVPR 2026 accepted paper
**Paper title:** 3D-Fixer: Coarse-to-Fine In-place Completion for 3D Scenes from a Single Image
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yin_3D-Fixer_Coarse-to-Fine_In-place_Completion_for_3D_Scenes_from_a_Single_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yin_3D-Fixer_Coarse-to-Fine_In-place_Completion_for_3D_Scenes_from_a_Single_CVPR_2026_paper.pdf

## Abstract-backed summary

Compositional 3D scene generation from a single view requires the simultaneous recovery of scene
layout and 3D assets. Existing approaches mainly fall into two categories: feed-forward generation
methods and per-instance generation methods. The former directly predict 3D assets with explicit
6DoF poses through efficient network inference, but they generalize poorly to complex scenes. The
latter improve generalization through a divide-and-conquer strategy, but suffer from time-consuming
pose optimization. To bridge this gap, we introduce 3D-Fixer, a novel in-place completion paradigm.
Specifically, 3D-Fixer extends 3D object generative priors to generate complete 3D assets
conditioned on the partially visible point cloud at the original locations, which are cropped from
the fragmented geometry obtained from the geometry estimation methods. Unlike prior works that
require explicit pose alignment, 3D-Fixer uses fragmented geometry as a spatial anchor to preserve
layout fidelity. At its core, we propose a coarse-to-fine generation scheme to resolve boundary
ambiguity under occlusion, supported by a dual-branch conditioning network and an Occlusion-Robust
Feature Alignment (ORFA) strategy for stable training. Furthermore, to address the data scarcity
bottleneck, we present ARSG-110K, the largest scene-level dataset to date, comprising over 110K
diverse scenes and 3M annotated images with high-fidelity 3D ground truth. Extensive experiments
show that 3D-Fixer achieves state-of-the-art geometric accuracy, which significantly outperforms
baselines such as MIDI and Gen3DSR, while maintaining the efficiency of the diffusion process. Code
and data will be publicly available at https://zx-yin.github.io/3dfixer.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]

## Source note

- [[sources/2445 - 3D-Fixer - Coarse-to-Fine In-place Completion for 3D Scenes from a Single Image]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yin, Ze-Xin, Liu, Liu, Wang, Xinjie, Sui, Wei, Su, Zhizhong, Yang, Jian, Xie, Jin

