---
doc_type: short
full_text: sources/1050 - Unleashing the Power of Chain-of-Prediction for Monocular 3D Object Detection.md
---

# 1050. Unleashing the Power of Chain-of-Prediction for Monocular 3D Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unleashing the Power of Chain-of-Prediction for Monocular 3D Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Unleashing_the_Power_of_Chain-of-Prediction_for_Monocular_3D_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Unleashing_the_Power_of_Chain-of-Prediction_for_Monocular_3D_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/1050 - Unleashing the Power of Chain-of-Prediction for Monocular 3D Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Zhihao, Kumar, Abhinav, Ganesan, Girish Chandar, Liu, Xiaoming

