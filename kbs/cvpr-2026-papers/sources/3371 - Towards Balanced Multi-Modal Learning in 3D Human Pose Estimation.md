---
doc_type: source
venue: CVPR 2026
paper_index: 3371
---

# 3371. Towards Balanced Multi-Modal Learning in 3D Human Pose Estimation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qi_Towards_Balanced_Multi-Modal_Learning_in_3D_Human_Pose_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qi_Towards_Balanced_Multi-Modal_Learning_in_3D_Human_Pose_Estimation_CVPR_2026_paper.pdf
- Authors: Qi, Mengshi, Peng, Jiaxuan, Zhang, Xianlin, Ma, Huadong
- Local PDF: not downloaded

## Linked summary

- [[summaries/3371 - Towards Balanced Multi-Modal Learning in 3D Human Pose Estimation]]

## Concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-pose-estimation|Human Pose Estimation]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]

## Abstract

3D human pose estimation (3D HPE) has emerged as a prominent research topic, particularly in the
realm of RGB-based methods. However, the use of RGB images is often limited by issues such as
occlusion and privacy constraints. Consequently, multi-modal sensing, which leverages non-intrusive
sensors, is gaining increasing attention. Nevertheless, multi-modal 3D HPE still faces challenges,
including modality imbalance. In this work, we introduce a novel balanced multi-modal learning
method for 3D HPE, which harnesses the power of RGB, LiDAR, mmWave, and WiFi. Specifically, we
propose a Shapley value-based contribution algorithm to assess the contribution of each modality and
detect modality imbalance. To address this imbalance, we design a modality learning regulation
strategy that decelerates the learning process during the early stages of training. We conduct
extensive experiments on the widely adopted multi-modal dataset, MM-Fi, demonstrating the
superiority of our approach in enhancing 3D pose estimation under complex conditions. Our source
code is available at https://github.com/MICLAB-BUPT/AWC.

