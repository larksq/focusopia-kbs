---
doc_type: source
venue: CVPR 2026
paper_index: 780
---

# 0780. MGDHand: Multi-Granularity Prior-to-Inertial Distillation Framework for Sequential 3D Hand Pose Estimation from Sparse IMUs

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_MGDHand_Multi-Granularity_Prior-to-Inertial_Distillation_Framework_for_Sequential_3D_Hand_Pose_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_MGDHand_Multi-Granularity_Prior-to-Inertial_Distillation_Framework_for_Sequential_3D_Hand_Pose_CVPR_2026_paper.pdf
- Authors: Wang, Xinyi, Ren, Pengfei, Zhang, Haoyang, Zhan, Hanling, Li, Yingxi, Xie, Liang, Gao, Yue, Yin, Erwei
- Local PDF: not downloaded

## Linked summary

- [[summaries/0780 - MGDHand - Multi-Granularity Prior-to-Inertial Distillation Framework for Sequential 3D Hand Pose Estimation from Sparse IMUs]]

## Concepts

- [[concepts/3d-hand-modeling|3D Hand Modeling]]
- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/visual-slam|Visual SLAM]]

## Abstract

3D hand pose estimation (HPE) from sparse inertial measurement units (IMUs) has shown great
potential in human-computer interaction. However, due to the significant semantic gap between sparse
local motion information and structured global pose information, estimating hand poses from sparse
IMU signals is ambiguous and challenging. Knowledge distillation can transfer rich knowledge from
the stronger teacher to the student model, so that the student enhances performance. Existing
approaches distill morphological priors into the IMU-based student model, effectively improving its
accuracy in complex scenarios. Nevertheless, overlooking the visual-inertial inherent semantic
mismatch and information density difference leads to difficulties for students to learn coupled
priors. In this paper, we propose a Multi-Granularity Prior-to-Inertial Distillation Framework for
Sequential 3D HPE from Sparse IMUs (MGDHand). We first pre-train a MANO-IMU fusion model as a
teacher to encode static geometric morphology prior, dynamic kinematic prior and temporal motion
prior. Then, a Multi-Granularity Decoupled Distillation (MGDistill) scheme is proposed to bridge the
semantic gap. MGDistill includes a Static Shape Distillation module to transfer time-invariant hand
shape priors, and a Dynamic Pose Distillation module to transfer complex joint kinematics and dense
pose priors. Additionally, a Temporal Motion Distillation module transfers the fast-changing motion
priors (velocity and acceleration). Extensive experiments on public dataset demonstrate that our
method significantly outperforms state-of-the-art approaches under sparse IMUs.

