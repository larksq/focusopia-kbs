---
doc_type: short
full_text: sources/3875 - MetricHMSR - Metric Human Mesh and Scene Recovery from Monocular Images.md
---

# 3875. MetricHMSR: Metric Human Mesh and Scene Recovery from Monocular Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** MetricHMSR: Metric Human Mesh and Scene Recovery from Monocular Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Song_MetricHMSR_Metric_Human_Mesh_and_Scene_Recovery_from_Monocular_Images_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Song_MetricHMSR_Metric_Human_Mesh_and_Scene_Recovery_from_Monocular_Images_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce MetricHMSR (Metric Human Mesh and Scene Recovery), a novel approach for metric human
mesh and scene recovery from monocular images. Due to unrealistic assumptions in the camera model
and inherent challenges in metric perception, existing approaches struggle to achieve human pose and
metric 3D position estimation through a unified module.To address this limitation, MetricHMSR
incorporates camera rays to comprehensively encode both the bounding box information and the
intrinsic parameters of perspective projection. Then we proposed Human Mixture-of-Experts (MoE), the
model dynamically routes image features and ray features to task-specific experts for specialized
understanding of different data aspects, enabling a unified framework that simultaneously perceives
the local pose and the global 3D position.Based on the results above, we further refine the existing
monocular metric depth estimation method to achieve more accurate results, ultimately enabling the
seamless overlay of humans and scenes in 3D space.Comprehensive experimental results demonstrate
that the proposed method achieves state-of-the-art performance on both human mesh and scene
recovery.

## Key concepts

- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/metric-depth-estimation|Metric Depth Estimation]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/3875 - MetricHMSR - Metric Human Mesh and Scene Recovery from Monocular Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Song, Chentao, Zhang, He, Yuan, Haolei, Lin, Haozhe, Tao, Jianhua, Zhang, Hongwen, Yu, Tao

