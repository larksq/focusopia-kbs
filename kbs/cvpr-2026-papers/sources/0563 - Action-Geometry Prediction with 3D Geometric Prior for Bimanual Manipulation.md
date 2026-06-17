---
doc_type: source
venue: CVPR 2026
paper_index: 563
---

# 0563. Action-Geometry Prediction with 3D Geometric Prior for Bimanual Manipulation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Action-Geometry_Prediction_with_3D_Geometric_Prior_for_Bimanual_Manipulation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Action-Geometry_Prediction_with_3D_Geometric_Prior_for_Bimanual_Manipulation_CVPR_2026_paper.pdf
- Authors: Xu, Chongyang, Li, Haipeng, Cheng, Shen, Fan, Haoqiang, Feng, Ziliang, Liu, Shuaicheng
- Local PDF: not downloaded

## Linked summary

- [[summaries/0563 - Action-Geometry Prediction with 3D Geometric Prior for Bimanual Manipulation]]

## Concepts

- [[concepts/3d-hand-modeling|3D Hand Modeling]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Bimanual manipulation requires policies that can reason about 3D geometry, anticipate how it evolves
under action, and generate smooth, coordinated motions. However, existing methods typically rely on
2D features with limited spatial awareness, or require explicit point clouds that are difficult to
obtain reliably in real-world settings. Meanwhile, recent 3D geometric foundation models show that
accurate and diverse 3D structure can be reconstructed directly from RGB images in a fast and robust
manner. Building on these advances, we propose a framework that builds bimanual manipulation
directly on a pre-trained 3D geometric foundation model. Our policy fuses geometry-aware latents, 2D
semantic features, and proprioception into a unified state representation, and uses a diffusion
model to jointly predict an action chunk and a future 3D latent, which decodes into a dense point
map. By explicitly predicting how the 3D scene will evolve together with the action sequence, the
policy gains strong spatial understanding and predictive capability using only RGB observations. We
evaluate our method both in simulation on the RoboTwin benchmark and in real-world robot executions.
Our approach consistently outperforms 2D-based and point-cloud-based baselines, achieving
state-of-the-art performance in manipulation success, inter-arm coordination, and 3D spatial
prediction accuracy. Code is available at https://github.com/Chongyang-99/GAP.git.

