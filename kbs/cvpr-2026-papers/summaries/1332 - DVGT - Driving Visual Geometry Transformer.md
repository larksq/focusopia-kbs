---
doc_type: short
full_text: sources/1332 - DVGT - Driving Visual Geometry Transformer.md
---

# 1332. DVGT: Driving Visual Geometry Transformer

**Source type:** CVPR 2026 accepted paper
**Paper title:** DVGT: Driving Visual Geometry Transformer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zuo_DVGT_Driving_Visual_Geometry_Transformer_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zuo_DVGT_Driving_Visual_Geometry_Transformer_CVPR_2026_paper.pdf

## Abstract-backed summary

Perceiving and reconstructing 3D scene geometry from visual inputs is crucial for autonomous
driving. However, there still lacks a driving-targeted dense geometry perception model that can
adapt to different scenarios and camera configurations. To bridge this gap, we propose a Driving
Visual Geometry Transformer (DVGT), which reconstructs a global dense 3D point map from a sequence
of unposed multi-view visual inputs. We first extract visual features for each image using a DINO
backbone, and employ alternating intra-view local attention, cross-view spatial attention, and
cross-frame temporal attention to infer geometric relations across images. We then use multiple
heads to decode a global point map in the ego coordinate of the first frame and the ego poses for
each frame. Unlike conventional methods that rely on precise camera parameters, DVGT is free of
explicit 3D geometric priors, enabling flexible processing of arbitrary camera configurations. DVGT
directly predicts metric-scaled geometry from image sequences, eliminating the need for
post-alignment with external sensors. Trained on a large mixture of driving datasets including
nuScenes, OpenScene, Waymo, KITTI, and DDAD, DVGT significantly outperforms existing models on
various scenarios.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]

## Source note

- [[sources/1332 - DVGT - Driving Visual Geometry Transformer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zuo, Sicheng, Xie, Zixun, Zheng, Wenzhao, Xu, Shaoqing, Li, Fang, Jiang, Shengyin, Chen, Long, Yang, Zhi-Xin, Lu, Jiwen

