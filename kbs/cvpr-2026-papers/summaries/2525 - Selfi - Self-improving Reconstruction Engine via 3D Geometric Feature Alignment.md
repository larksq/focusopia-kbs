---
doc_type: short
full_text: sources/2525 - Selfi - Self-improving Reconstruction Engine via 3D Geometric Feature Alignment.md
---

# 2525. Selfi: Self-improving Reconstruction Engine via 3D Geometric Feature Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** Selfi: Self-improving Reconstruction Engine via 3D Geometric Feature Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Deng_Selfi_Self-improving_Reconstruction_Engine_via_3D_Geometric_Feature_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Deng_Selfi_Self-improving_Reconstruction_Engine_via_3D_Geometric_Feature_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

Novel View Synthesis (NVS) has traditionally relied on models with explicit 3D inductive biases
combined with known camera parameters from Structure-from-Motion (SfM) beforehand. Recent vision
foundation models like VGGT take an orthogonal approach -- 3D knowledge is gained implicitly through
training data and loss objectives, enabling feed-forward prediction of both camera parameters and 3D
representations directly from a set of uncalibrated images. While flexible, VGGT features lack
explicit multi-view geometric consistency, and we find that improving such 3D feature consistency
benefits both NVS and pose estimation tasks. We introduce Selfi, a self-improving 3D reconstruction
pipeline via feature alignment, transforming a VGGT backbone into a high-fidelity 3D reconstruction
engine by leveraging its own outputs as pseudo-ground-truth. Specifically, we train a lightweight
feature adapter using a reprojection-based consistency loss, which distills VGGT outputs into a new
geometrically-aligned feature space that captures spatial proximity in 3D. This enables
state-of-the-art performance in both NVS and camera pose estimation, demonstrating that feature
alignment is a highly beneficial step for downstream 3D reasoning. More details on our project page:
https://denghilbert.github.io/selfi

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/2525 - Selfi - Self-improving Reconstruction Engine via 3D Geometric Feature Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Deng, Youming, Peng, Songyou, Zhang, Junyi, Heal, Kathryn, Sun, Tiancheng, Flynn, John, Marschner, Steve, Chai, Lucy

