---
doc_type: source
venue: CVPR 2026
paper_index: 1495
---

# 1495. Expanding mmWave Datasets for Human Pose Estimation with Unlabeled Data and LiDAR Datasets

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_Expanding_mmWave_Datasets_for_Human_Pose_Estimation_with_Unlabeled_Data_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_Expanding_mmWave_Datasets_for_Human_Pose_Estimation_with_Unlabeled_Data_CVPR_2026_paper.pdf
- Authors: Peng, Zhuoxuan, Zhu, Boan, Zhang, Xingjian, Li, Wenying, Chan, S.-H. Gary
- Local PDF: not downloaded

## Linked summary

- [[summaries/1495 - Expanding mmWave Datasets for Human Pose Estimation with Unlabeled Data and LiDAR Datasets]]

## Concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-pose-estimation|Human Pose Estimation]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]

## Abstract

Current millimeter-wave (mmWave) datasets for human pose estimation (HPE) are scarce and lack
diversity in both point cloud (PC) attributes and human poses, hindering the generalization ability
of their trained models. On the other hand, unlabeled mmWave HPE data and diverse LiDAR HPE datasets
are readily available. We propose EMDUL, a novel approach to expand the volume and diversity of an
existing mmWave dataset using unlabeled mmWave data and LiDAR datasets. EMDUL consists of two
independent modules, namely a pseudo-label estimator to annotate unlabeled mmWave data, and a
closed-form converter that translates an annotated LiDAR PC to its mmWave counterpart. Expanding the
original dataset with both LiDAR-converted and pseudo-labeled mmWave PCs significantly boosts the
performance and generalization ability of all the examined HPE models, reducing 15.1% and 18.9%
error for in-domain and out-of-domain settings, respectively. Code is available at
https://github.com/Shimmer93/EMDUL.

