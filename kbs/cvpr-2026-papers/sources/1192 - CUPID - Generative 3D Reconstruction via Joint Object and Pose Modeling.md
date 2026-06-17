---
doc_type: source
venue: CVPR 2026
paper_index: 1192
---

# 1192. CUPID: Generative 3D Reconstruction via Joint Object and Pose Modeling

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_CUPID_Generative_3D_Reconstruction_via_Joint_Object_and_Pose_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_CUPID_Generative_3D_Reconstruction_via_Joint_Object_and_Pose_Modeling_CVPR_2026_paper.pdf
- Authors: Huang, Binbin, Duan, Haobin, Zhao, Yiqun, Zhao, Zibo, Ma, Yi, Gao, Shenghua
- Local PDF: not downloaded

## Linked summary

- [[summaries/1192 - CUPID - Generative 3D Reconstruction via Joint Object and Pose Modeling]]

## Concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Abstract

We introduce Cupid, a generative 3D reconstruction framework that jointly models the full
distribution over both canonical objects and camera poses. Our two-stage flow-based model first
generates a coarse 3D structure and 2D-3D correspondences to estimate the camera pose robustly.
Conditioned on this pose, a refinement stage injects pixel-aligned image features directly into the
generative process, marrying the rich prior of a generative model with the geometric fidelity of
reconstruction. This strategy achieves exceptional faithfulness, outperforming state-of-the-art
reconstruction methods by over 3 dB PSNR and 10% in Chamfer Distance. As a unified generative model
that decouples the object and camera pose, Cupid naturally extends to multi-view and scene-level
reconstruction tasks without requiring post-hoc optimization or fine-tuning.

