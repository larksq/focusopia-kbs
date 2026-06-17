---
doc_type: short
full_text: sources/0909 - Urban-GS - A Unified 3D Gaussian Splatting Framework for Compact and High-Fidelity Aerial-to-Street Reconstruction.md
---

# 0909. Urban-GS: A Unified 3D Gaussian Splatting Framework for Compact and High-Fidelity Aerial-to-Street Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Urban-GS: A Unified 3D Gaussian Splatting Framework for Compact and High-Fidelity Aerial-to-Street Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Urban-GS_A_Unified_3D_Gaussian_Splatting_Framework_for_Compact_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Urban-GS_A_Unified_3D_Gaussian_Splatting_Framework_for_Compact_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Recently, 3D Gaussian Splatting (3DGS) has revolutionized radiance field reconstruction, enabling
efficient and high-fidelity novel view synthesis. However, seamless integration of both aerial and
street view images to model urban scenes remains a significant challenge for 3DGS. This joint
setting suffers from extreme view coverage disparity, complex multi-scale details, and imbalanced
viewpoint distributions.In this work, we present Urban-GS, a novel framework built upon Gaussian
Splatting for the compact unified reconstruction and high-fidelity rendering of urban scenes from
both aerial and street views. Specifically, we first develop an Aerial-Street Joint Adaptive
Densification method to resolve the densification conflicts arising from large view coverage
disparity. We then introduce a Contribution-based Anchor Pruning strategy to effectively mitigate
the storage overhead from capturing multi-scale scene details. Furthermore, we propose a
Global-to-Local Optimization strategy to refine the reconstruction of under-optimized regions
resulting from imbalanced view distributions. Experiments across diverse urban scene datasets
demonstrate that Urban-GS significantly outperforms the state-of-the-art method in novel-view
rendering quality, while simultaneously reducing storage overhead by an average of 41%.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/0909 - Urban-GS - A Unified 3D Gaussian Splatting Framework for Compact and High-Fidelity Aerial-to-Street Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Meng, Xia, Changqun, Wang, Yuze, Wang, Junyi, Duan, Wantong, Xie, Xinxiong, Qi, Yue

