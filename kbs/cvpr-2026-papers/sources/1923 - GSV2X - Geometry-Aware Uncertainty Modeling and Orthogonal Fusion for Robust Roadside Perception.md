---
doc_type: source
venue: CVPR 2026
paper_index: 1923
---

# 1923. GSV2X: Geometry-Aware Uncertainty Modeling and Orthogonal Fusion for Robust Roadside Perception

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_GSV2X_Geometry-Aware_Uncertainty_Modeling_and_Orthogonal_Fusion_for_Robust_Roadside_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_GSV2X_Geometry-Aware_Uncertainty_Modeling_and_Orthogonal_Fusion_for_Robust_Roadside_CVPR_2026_paper.pdf
- Authors: Xu, Jianqiang, Pei, Gensheng, Liu, Huafeng, Yao, Yazhou
- Local PDF: not downloaded

## Linked summary

- [[summaries/1923 - GSV2X - Geometry-Aware Uncertainty Modeling and Orthogonal Fusion for Robust Roadside Perception]]

## Concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/bird-s-eye-view-perception|Bird's-Eye View Perception]]
- [[concepts/conformal-risk-control|Conformal Risk Control]]

## Abstract

Reliable 3D perception from multi-view roadside sensors hinges on the robust fusion of camera and
LiDAR data, a task complicated by geometric misalignments and sensor calibration errors. This paper
presents GSV2X, a fusion framework that tackles these challenges through two core contributions.
First, to achieve robustness against spatial uncertainty, we lift 2D image features into a unified
Bird's-Eye-View (BEV) space by representing them as 3D Gaussian distributions. By incorporating
learnable perturbations guided by camera geometry, our model explicitly accounts for potential
calibration inaccuracies. Second, to maximize the synergy between modalities, we propose a new
orthogonal fusion module. This module employs constrained attention to enforce orthogonality between
camera and LiDAR features, effectively disentangling redundant information and promoting the
learning of complementary representations. Extensive experiments on the challenging RCooper dataset
demonstrate that GSV2X sets a new state-of-the-art in multi-view roadside perception and exhibits
remarkable robustness in complex, real-world scenarios.

