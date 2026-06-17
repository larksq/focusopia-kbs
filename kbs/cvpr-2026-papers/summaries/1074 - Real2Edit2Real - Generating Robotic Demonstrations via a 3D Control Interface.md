---
doc_type: short
full_text: sources/1074 - Real2Edit2Real - Generating Robotic Demonstrations via a 3D Control Interface.md
---

# 1074. Real2Edit2Real: Generating Robotic Demonstrations via a 3D Control Interface

**Source type:** CVPR 2026 accepted paper
**Paper title:** Real2Edit2Real: Generating Robotic Demonstrations via a 3D Control Interface
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Real2Edit2Real_Generating_Robotic_Demonstrations_via_a_3D_Control_Interface_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_Real2Edit2Real_Generating_Robotic_Demonstrations_via_a_3D_Control_Interface_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent progress in robot learning has been driven by large-scale datasets and powerful visuomotor
policy architectures, yet policy robustness remains limited by the substantial cost of collecting
diverse demonstrations, particularly for spatial generalization in manipulation tasks. To reduce
repetitive data collection, we present Real2Edit2Real, a framework that generates new demonstrations
by bridging 3D editability with 2D visual data through a 3D control interface. Our approach first
reconstructs scene geometry from multi-view RGB observations with a metric-scale 3D reconstruction
model. Based on the reconstructed geometry, we perform depth-reliable 3D editing on point clouds to
generate new manipulation trajectories while geometrically correcting the robot poses to recover
physically consistent depth, which serves as a reliable condition for synthesizing new
demonstrations. Finally, we propose a multi-conditional video generation model guided by depth as
the primary control signal, together with action, edge, and ray maps, to synthesize spatially
augmented multi-view manipulation videos. Experiments on four real-world manipulation tasks
demonstrate that policies trained on data generated from only 1-5 source demonstrations can match or
outperform those trained on 50 real-world demonstrations, improving data efficiency by up to 10-50x.
Moreover, experimental results on height and texture editing demonstrate the framework's flexibility
and extensibility, indicating its potential to serve as a unified data generation framework.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1074 - Real2Edit2Real - Generating Robotic Demonstrations via a 3D Control Interface]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Yujie, Fan, Hongwei, Chen, Di, Chen, Shengcong, Chen, Liliang, Li, Xiaoqi, Ren, Guanghui, Dong, Hao

