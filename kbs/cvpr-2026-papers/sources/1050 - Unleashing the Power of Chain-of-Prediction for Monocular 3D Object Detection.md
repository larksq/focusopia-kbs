---
doc_type: source
venue: CVPR 2026
paper_index: 1050
---

# 1050. Unleashing the Power of Chain-of-Prediction for Monocular 3D Object Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Unleashing_the_Power_of_Chain-of-Prediction_for_Monocular_3D_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Unleashing_the_Power_of_Chain-of-Prediction_for_Monocular_3D_Object_Detection_CVPR_2026_paper.pdf
- Authors: Zhang, Zhihao, Kumar, Abhinav, Ganesan, Girish Chandar, Liu, Xiaoming
- Local PDF: not downloaded

## Linked summary

- [[summaries/1050 - Unleashing the Power of Chain-of-Prediction for Monocular 3D Object Detection]]

## Concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/object-detection|Object Detection]]

## Abstract

Monocular 3D detection (Mono3D) aims to infer 3D bounding boxes from a single RGB image.Without
auxiliary sensors such as LiDAR, this task is inherently ill-posed since the 3D-to-2D projection
introduces depth ambiguity.Previous works often predict 3D attributes (e.g., depth, size, and
orientation) in parallel, overlooking that these attributes are inherently correlated through the
3D-to-2D projection.However, simply enforcing such correlations through sequential prediction can
propagate errors across attributes, especially when objects are occluded or truncated, where
inaccurate size or orientation predictions can further amplify depth errors.Therefore, neither
parallel nor sequential prediction is optimal.In this paper, we propose MonoCoP, an adaptive
framework that learns when and how to leverage inter-attribute correlations with two complementary
designs.A Chain-of-Prediction (CoP) explores inter-attribute correlations through feature-level
learning, propagation, and aggregation, while an Uncertainty-Guided Selector (GS) dynamically
switches between CoP and parallel paradigms for each object based on the predicted uncertainty.By
combining their strengths, MonoCoP achieves state-of-the-art (SOTA) performance on KITTI, nuScenes,
and Waymo, significantly improving depth accuracy, particularly for distant objects.

