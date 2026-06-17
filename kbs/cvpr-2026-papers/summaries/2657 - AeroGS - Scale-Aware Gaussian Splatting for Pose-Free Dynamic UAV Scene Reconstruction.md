---
doc_type: short
full_text: sources/2657 - AeroGS - Scale-Aware Gaussian Splatting for Pose-Free Dynamic UAV Scene Reconstruction.md
---

# 2657. AeroGS: Scale-Aware Gaussian Splatting for Pose-Free Dynamic UAV Scene Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** AeroGS: Scale-Aware Gaussian Splatting for Pose-Free Dynamic UAV Scene Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_AeroGS_Scale-Aware_Gaussian_Splatting_for_Pose-Free_Dynamic_UAV_Scene_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_AeroGS_Scale-Aware_Gaussian_Splatting_for_Pose-Free_Dynamic_UAV_Scene_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

Monocular UAV videos pose a fundamental challenge for 3D reconstruction: dynamic scene modeling
requires accurate camera poses, yet recovering poses from long UAV trajectories often fails in
texture-sparse regions and in the presence of moving objects. Existing approaches typically handle
either pose-free static reconstruction or dynamic reconstruction with known poses, but jointly
solving both from casual aerial footage remains difficult due to motion coupling and severe scale
variation. We introduce AeroGS, a scale-aware Gaussian splatting framework that jointly recovers
camera trajectories and reconstructs dynamic scenes from pose-free monocular videos. Central to our
method are scale-aware spatio-temporal anchors (S2A-Anchors), which enable a unified optimization
via three key decoupling mechanisms: (i) separating ego-motion from object motion, (ii) isolating
static geometry from temporal deformation, and (iii) adapting to scale variation between distant
terrain and nearby objects. This design effectively stabilizes optimization under large motion and
scale imbalance. Extensive experiments on UAV and driving benchmarks show that AeroGS achieves
state-of-the-art rendering quality (PSNR/LPIPS), precise trajectory recovery (ATE/RPE), and faithful
motion reconstruction, consistently surpassing recent pose-free baselines.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/2657 - AeroGS - Scale-Aware Gaussian Splatting for Pose-Free Dynamic UAV Scene Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Tingyun, Liu, Xinyi, Zhang, Yongjun, Wan, Yi, Liu, Xiaoan, Fan, Weiwei, Liu, Jiahao

