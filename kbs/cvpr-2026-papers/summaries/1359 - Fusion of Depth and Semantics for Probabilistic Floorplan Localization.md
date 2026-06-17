---
doc_type: short
full_text: sources/1359 - Fusion of Depth and Semantics for Probabilistic Floorplan Localization.md
---

# 1359. Fusion of Depth and Semantics for Probabilistic Floorplan Localization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Fusion of Depth and Semantics for Probabilistic Floorplan Localization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ye_Fusion_of_Depth_and_Semantics_for_Probabilistic_Floorplan_Localization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_Fusion_of_Depth_and_Semantics_for_Probabilistic_Floorplan_Localization_CVPR_2026_paper.pdf

## Abstract-backed summary

Floorplan localization aims to estimate the camera pose of a query image with respect to a 2D
floorplan, providing a lightweight and long-term stable alternative to localization based on 3D maps
or large image databases for indoor robotics and AR. Recent methods frame the problem as ray-based
matching, representing the image as a set of rays annotated with depth or semantic labels and
aligning them with the floorplan. However, they still face challenges in addressing the complexity
of indoor environments, which can be decomposed into environmental, geometric, and semantic
ambiguities.To address these ambiguities, we propose a floorplan-aware probabilistic fusion
framework that models both depth and semantic information within a unified architecture. Our
framework also combines a distribution-based ray confidence estimator, which down-weights uncertain
geometric hypotheses, with a probabilistic semantic matching scheme based on Jensen-Shannon
divergence (JSD), which preserves and leverages informative semantic ambiguity instead of collapsing
it into hard labels. Experiments on challenging benchmarks demonstrate that our approach
significantly outperforms prior methods in both robustness and accuracy.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/1359 - Fusion of Depth and Semantics for Probabilistic Floorplan Localization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ye, Kecheng, Chen, Mao, Zhang, Xiangkai, Yang, Xu

