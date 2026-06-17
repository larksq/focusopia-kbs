---
doc_type: short
full_text: sources/3285 - VIMCAN - Visual-Inertial 3D Human Pose Estimation with Hybrid Mamba-Cross-Attention Network.md
---

# 3285. VIMCAN: Visual-Inertial 3D Human Pose Estimation with Hybrid Mamba-Cross-Attention Network

**Source type:** CVPR 2026 accepted paper
**Paper title:** VIMCAN: Visual-Inertial 3D Human Pose Estimation with Hybrid Mamba-Cross-Attention Network
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_VIMCAN_Visual-Inertial_3D_Human_Pose_Estimation_with_Hybrid_Mamba-Cross-Attention_Network_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_VIMCAN_Visual-Inertial_3D_Human_Pose_Estimation_with_Hybrid_Mamba-Cross-Attention_Network_CVPR_2026_paper.pdf

## Abstract-backed summary

The rapid advances in deep learning have significantly enhanced the accuracy of multimodal 3D human
pose estimation (HPE). However, the state-of-the-art (SOTA) HPE pipelines still rely on
Transformers, whose quadratic complexity makes real-time processing for long sequences impractical.
Mamba addresses this issue through selective state-space modeling, enabling efficient sequence
processing without sacrificing representational power. Nevertheless, it struggles to capture complex
spatial dependencies in multimodal settings. To bridge this gap, we propose VIMCAN, a hybrid
architecture that combines the efficient sequence modeling of Mamba with the spatial reasoning of
Cross-Attention, and performs robust visual-inertial fusion and human pose estimation between RGB
keypoints and wearable IMU data. By leveraging Mamba's dynamic parameterization for temporal
modeling and Attention for spatial dependency extraction, VIMCAN achieves superior accuracy, with
mean per-joint position errors (MPJPE) of 17.2 mm on TotalCapture and 45.3 mm on 3DPW. VIMCAN
outperforms prior Transformer-based and other SOTA approaches while supporting real-time inference
at over 60 frames per second on consumer-grade hardware. The source code will be available on
GitHub.

## Key concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/human-pose-estimation|Human Pose Estimation]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Source note

- [[sources/3285 - VIMCAN - Visual-Inertial 3D Human Pose Estimation with Hybrid Mamba-Cross-Attention Network]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Zepeng, Bai, Junxuan, Li, Hao, Dai, Ju, Pan, Junjun, Yin, Yongfeng, Li, Bin

