---
doc_type: short
full_text: sources/3363 - MetroGS - Efficient and Stable Reconstruction of Geometrically Accurate High-Fidelity Large-Scale Scenes.md
---

# 3363. MetroGS: Efficient and Stable Reconstruction of Geometrically Accurate High-Fidelity Large-Scale Scenes

**Source type:** CVPR 2026 accepted paper
**Paper title:** MetroGS: Efficient and Stable Reconstruction of Geometrically Accurate High-Fidelity Large-Scale Scenes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_MetroGS_Efficient_and_Stable_Reconstruction_of_Geometrically_Accurate_High-Fidelity_Large-Scale_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_MetroGS_Efficient_and_Stable_Reconstruction_of_Geometrically_Accurate_High-Fidelity_Large-Scale_CVPR_2026_paper.pdf

## Abstract-backed summary

Recently, 3D Gaussian Splatting and its derivatives have achieved significant breakthroughs in
large-scale scene reconstruction. However, how to efficiently and stably achieve high-quality
geometric fidelity remains a core challenge. To address this issue, we introduce MetroGS, a novel
Gaussian Splatting framework for efficient and robust reconstruction in complex urban environments.
Our method is built upon a distributed 2D Gaussian Splatting representation as the core foundation,
serving as a unified backbone for subsequent modules. To handle potential sparse regions in complex
scenes, we propose a structured dense enhancement scheme that utilizes SfM priors and a pointmap
model to achieve a denser initialization, while incorporating a sparsity compensation mechanism to
improve reconstruction completeness. Furthermore, we design a progressive hybrid geometric
optimization strategy that organically integrates monocular and multi-view optimization to achieve
efficient and accurate geometric refinement. Finally, to address the appearance inconsistency
commonly observed in large-scale scenes, we introduce a depth-guided appearance modeling approach
that learns spatial features with 3D consistency, facilitating effective decoupling between geometry
and appearance and further enhancing reconstruction stability. Experiments on large-scale urban
datasets demonstrate that MetroGS achieves superior geometric accuracy, rendering quality, offering
a unified solution for high-fidelity large-scale scene reconstruction. Project page:
https://m3phist0.github.io/MetroGS.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/3363 - MetroGS - Efficient and Stable Reconstruction of Geometrically Accurate High-Fidelity Large-Scale Scenes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Kehua, Mao, Tianlu, Ma, Xinzhu, Jiang, Hao, Li, Zehao, Liu, Zihan, Gao, Shuqin, Zhao, Honglong, Dai, Feng, Zhang, Yucheng, Wang, Zhaoqi

