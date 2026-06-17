---
doc_type: source
venue: CVPR 2026
paper_index: 3680
---

# 3680. PoseGAM: Robust Unseen Object Pose Estimation via Geometry-Aware Multi-View Reasoning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_PoseGAM_Robust_Unseen_Object_Pose_Estimation_via_Geometry-Aware_Multi-View_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_PoseGAM_Robust_Unseen_Object_Pose_Estimation_via_Geometry-Aware_Multi-View_Reasoning_CVPR_2026_paper.pdf
- Authors: Chen, Jianqi, Zhang, Biao, Tang, Xiangjun, Wonka, Peter
- Local PDF: not downloaded

## Linked summary

- [[summaries/3680 - PoseGAM - Robust Unseen Object Pose Estimation via Geometry-Aware Multi-View Reasoning]]

## Concepts

- [[concepts/6d-pose-estimation|6D Pose Estimation]]
- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Abstract

6D object pose estimation, which predicts the transformation of an object relative to the camera,
remains challenging for unseen objects. Existing approaches typically rely on explicitly
constructing feature correspondences between the query image and either the object model or template
images. In this work, we propose PoseGAM, a geometry-aware multi-view framework that directly
predicts object pose from a query image and multiple template images, eliminating the need for
explicit matching. Built upon recent multi-view-based foundation model architectures, the method
integrates object geometry information through two complementary mechanisms: explicit point-based
geometry and learned features from geometry representation networks. In addition, we construct a
large-scale synthetic dataset containing more than 190k objects under diverse environmental
conditions to enhance robustness and generalization. Extensive evaluations across multiple
benchmarks demonstrate our state-of-the-art performance, yielding an average AR improvement of 5.1%
over prior methods and achieving up to 17.6% gains on individual datasets, indicating strong
generalization to unseen objects.

