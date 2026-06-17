---
doc_type: short
full_text: sources/2784 - SDGS - Spatial Difference Guided Gaussian Splatting for Simultaneous Localization and 3D Reconstruction.md
---

# 2784. SDGS: Spatial Difference Guided Gaussian Splatting for Simultaneous Localization and 3D Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** SDGS: Spatial Difference Guided Gaussian Splatting for Simultaneous Localization and 3D Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tian_SDGS_Spatial_Difference_Guided_Gaussian_Splatting_for_Simultaneous_Localization_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tian_SDGS_Spatial_Difference_Guided_Gaussian_Splatting_for_Simultaneous_Localization_and_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting (3DGS) has recently emerged as a powerful explicit 3D representation, enabling
photorealistic and real-time novel view synthesis. However, most 3DGS pipelines still assume
precomputed camera poses and offline optimization, which introduces latency and makes them brittle
in fast-motion, real-world scenarios. Existing online 3DGS systems mostly fall into two camps: (1)
hybrid systems that rely on a separate traditional SLAM system for camera poses and optimize
Gaussians decoupled from tracking, increasing system complexity; and (2) purely Gaussian-based
systems that estimate poses from dense photometric errors, requiring repeated rendering of a large
number of Gaussians and thus incurring high computational cost. Moreover, current online methods are
often sensitive to motion blur and high dynamic range scenes, limiting their applicability in
practice.We address these limitations with a sparse, edge-guided online 3DGS framework. Our method
represents the scene as an edge-aligned sparse Gaussian map and estimates 6-DoF camera poses by
aligning rendered 3D edges with observed 2D edges using a distance transform based objective,
yielding roughly 2x faster per-iteration pose optimization than existing Gaussian-based systems
while recovering clear scene geometry. We further leverage a dual-channel hybrid pixel vision sensor
that outputs blur-free, high-frame-rate spatial-difference edge signals alongside RGB images, and
use these signals both for robust edge-based tracking and for a mutual supervision scheme that
mitigates motion blur in dense 3D reconstruction. Our system maintains stable tracking and
high-fidelity geometry under extremely high-speed motion, where existing RGB-only methods fail,
while remaining compatible with standard RGB cameras and achieving competitive tracking accuracy.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/2784 - SDGS - Spatial Difference Guided Gaussian Splatting for Simultaneous Localization and 3D Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tian, Yijian, Ou, Mingtao, Pan, Zijian, Ji, Xinglong

