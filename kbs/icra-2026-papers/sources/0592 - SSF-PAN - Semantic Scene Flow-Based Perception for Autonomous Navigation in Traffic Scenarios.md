---
doc_type: source
venue: ICRA 2026
paper_index: 592
---

# 0592. SSF-PAN: Semantic Scene Flow-Based Perception for Autonomous Navigation in Traffic Scenarios

## Provenance

- arXiv: http://arxiv.org/abs/2501.16754v1
- PDF: https://arxiv.org/pdf/2501.16754v1
- Authors: Yinqi Chen, Meiying Zhang, Qi Hao, Guang Zhou
- Local PDF: not downloaded

## Linked summary

- [[summaries/0592 - SSF-PAN - Semantic Scene Flow-Based Perception for Autonomous Navigation in Traffic Scenarios]]

## Concepts

- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/methods-often|Methods Often]]
- [[concepts/navigation-complex|Navigation Complex]]
- [[concepts/neural-network|Neural Network]]

## Abstract

Vehicle detection and localization in complex traffic scenarios pose significant challenges due to
the interference of moving objects. Traditional methods often rely on outlier exclusions or semantic
segmentations, which suffer from low computational efficiency and accuracy. The proposed SSF-PAN can
achieve the functionalities of LiDAR point cloud based object detection/localization and SLAM
(Simultaneous Localization and Mapping) with high computational efficiency and accuracy, enabling
map-free navigation frameworks. The novelty of this work is threefold: 1) developing a neural
network which can achieve segmentation among static and dynamic objects within the scene flows with
different motion features, that is, semantic scene flow (SSF); 2) developing an iterative framework
which can further optimize the quality of input scene flows and output segmentation results; 3)
developing a scene flow-based navigation platform which can test the performance of the SSF
perception system in the simulation environment. The proposed SSF-PAN method is validated using the
SUScape-CARLA and the KITTI datasets, as well as on the CARLA simulator. Experimental results
demonstrate that the proposed approach outperforms traditional methods in terms of scene flow
computation accuracy, moving object detection accuracy, computational efficiency, and autonomous
navigation effectiveness.

