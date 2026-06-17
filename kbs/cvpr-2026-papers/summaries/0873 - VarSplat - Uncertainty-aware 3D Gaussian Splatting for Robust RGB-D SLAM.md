---
doc_type: short
full_text: sources/0873 - VarSplat - Uncertainty-aware 3D Gaussian Splatting for Robust RGB-D SLAM.md
---

# 0873. VarSplat: Uncertainty-aware 3D Gaussian Splatting for Robust RGB-D SLAM

**Source type:** CVPR 2026 accepted paper
**Paper title:** VarSplat: Uncertainty-aware 3D Gaussian Splatting for Robust RGB-D SLAM
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tran_VarSplat_Uncertainty-aware_3D_Gaussian_Splatting_for_Robust_RGB-D_SLAM_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tran_VarSplat_Uncertainty-aware_3D_Gaussian_Splatting_for_Robust_RGB-D_SLAM_CVPR_2026_paper.pdf

## Abstract-backed summary

Simultaneous Localization and Mapping (SLAM) with 3D Gaussian Splatting (3DGS) enables fast,
differentiable rendering and high-fidelity reconstruction across diverse real-world scenes. However,
existing 3DGS-SLAM approaches handle measurement reliability implicitly, making pose estimation and
global alignment susceptible to drift in low-texture regions, transparent surfaces, or areas with
complex reflectance properties. To this end, we introduce VarSplat, an uncertainty-aware 3DGS-SLAM
system that explicitly learns per-splat appearance variance. By using the law of total variance with
alpha compositing, we then render differentiable per-pixel uncertainty map via efficient,
single-pass rasterization. This map guides tracking, submap registration, and loop detection toward
focusing on reliable regions and contributes to more stable optimization. Experimental results on
Replica (synthetic) and TUM-RGBD, ScanNet, and ScanNet++ (real-world) show that VarSplat improves
robustness and achieves competitive or superior tracking, mapping, and novel view synthesis
rendering compared to existing studies for dense RGB-D SLAM.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/slam|SLAM]]
- [[concepts/visual-slam|Visual SLAM]]

## Source note

- [[sources/0873 - VarSplat - Uncertainty-aware 3D Gaussian Splatting for Robust RGB-D SLAM]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tran, Anh Thuan, Kosecka, Jana

