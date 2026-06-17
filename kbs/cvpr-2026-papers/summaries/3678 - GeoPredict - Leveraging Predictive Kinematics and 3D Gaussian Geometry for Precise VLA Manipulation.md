---
doc_type: short
full_text: sources/3678 - GeoPredict - Leveraging Predictive Kinematics and 3D Gaussian Geometry for Precise VLA Manipulation.md
---

# 3678. GeoPredict: Leveraging Predictive Kinematics and 3D Gaussian Geometry for Precise VLA Manipulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** GeoPredict: Leveraging Predictive Kinematics and 3D Gaussian Geometry for Precise VLA Manipulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qian_GeoPredict_Leveraging_Predictive_Kinematics_and_3D_Gaussian_Geometry_for_Precise_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qian_GeoPredict_Leveraging_Predictive_Kinematics_and_3D_Gaussian_Geometry_for_Precise_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3678 - GeoPredict - Leveraging Predictive Kinematics and 3D Gaussian Geometry for Precise VLA Manipulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qian, Jingjing, Han, Boyao, Shi, Chen, Xiao, Lei, Yang, Long, Shi, Shaoshuai, Jiang, Li

