---
doc_type: short
full_text: sources/0002 - DirectFisheye-GS - Enabling Native Fisheye Input in Gaussian Splatting with Cross-View Joint Optimization.md
---

# 0002. DirectFisheye-GS: Enabling Native Fisheye Input in Gaussian Splatting with Cross-View Joint Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** DirectFisheye-GS: Enabling Native Fisheye Input in Gaussian Splatting with Cross-View Joint Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_DirectFisheye-GS_Enabling_Native_Fisheye_Input_in_Gaussian_Splatting_with_Cross-View_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_DirectFisheye-GS_Enabling_Native_Fisheye_Input_in_Gaussian_Splatting_with_Cross-View_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting (3DGS) has enabled efficient 3D scene reconstruction from everyday images with
real-time, high-fidelity rendering, greatly advancing VR/AR applications. Fisheye cameras, with
their wider field of view (FOV), promise high-quality reconstructions from fewer inputs and have
recently attracted much attention. However, since 3DGS relies on rasterization, most subsequent
works involving fisheye camera inputs first undistort images before training, which introduces two
problems: 1) Black borders at image edges cause information loss and negate the fisheye's large FOV
advantage; 2) Undistortion's stretch-and-interpolate resampling spreads each pixel's value over a
larger area, diluting detail density-- causes 3DGS overfitting these low-frequency zones, producing
blur and floating artifacts. In this work, we integrate fisheye camera model into the original 3DGS
framework, enabling native fisheye image input for training without preprocessing. Despite correct
modeling, we observed that the reconstructed scenes still exhibit floaters at image edges:
Distortion increases toward the periphery, and 3DGS's original per-iteration random-selecting-view
optimization ignores the cross-view correlations of a Gaussian, leading to extreme shapes (e.g.,
oversized or elongated) that degrade reconstruction quality. To address this, we introduce a
feature-overlap-driven cross-view joint optimization strategy that establishes consistent geometric
and photometric constraints across views--a technique equally applicable to existing
pinhole-camera-based pipelines. Our DirectFisheye-GS matches or surpasses state-of-the-art
performance on public datasets.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/0002 - DirectFisheye-GS - Enabling Native Fisheye Input in Gaussian Splatting with Cross-View Joint Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Zhengxian, Xie, Fei, Xue, Xutao, Zhang, Rui, Huang, Taicheng, Liu, Yang, Ji, Mengqi, Yu, Tao

