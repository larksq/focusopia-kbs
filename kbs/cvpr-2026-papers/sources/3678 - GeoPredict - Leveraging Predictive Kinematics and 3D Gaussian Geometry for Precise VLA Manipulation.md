---
doc_type: source
venue: CVPR 2026
paper_index: 3678
---

# 3678. GeoPredict: Leveraging Predictive Kinematics and 3D Gaussian Geometry for Precise VLA Manipulation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qian_GeoPredict_Leveraging_Predictive_Kinematics_and_3D_Gaussian_Geometry_for_Precise_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qian_GeoPredict_Leveraging_Predictive_Kinematics_and_3D_Gaussian_Geometry_for_Precise_CVPR_2026_paper.pdf
- Authors: Qian, Jingjing, Han, Boyao, Shi, Chen, Xiao, Lei, Yang, Long, Shi, Shaoshuai, Jiang, Li
- Local PDF: not downloaded

## Linked summary

- [[summaries/3678 - GeoPredict - Leveraging Predictive Kinematics and 3D Gaussian Geometry for Precise VLA Manipulation]]

## Concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Vision-Language-Action (VLA) models achieve strong generalization in robotic manipulation but remain
largely reactive and 2D-centric, making them unreliable in tasks that require precise 3D reasoning.
We propose GeoPredict, a geometry-aware VLA framework that augments a continuous-action policy with
predictive kinematic and geometric priors. GeoPredict introduces a trajectory-level module that
encodes motion history and predicts multi-step 3D keypoint trajectories of robot arms, and a
predictive 3D Gaussian geometry module that forecasts workspace geometry with track-guided
refinement along future keypoint trajectories. These predictive modules serve exclusively as
training-time supervision through depth-based rendering, while inference requires only lightweight
additional query tokens without invoking any 3D decoding. Experiments on RoboCasa Human-50, LIBERO,
and real-world manipulation tasks show that GeoPredict consistently outperforms strong VLA
baselines, especially in geometry-intensive and spatially demanding scenarios.

