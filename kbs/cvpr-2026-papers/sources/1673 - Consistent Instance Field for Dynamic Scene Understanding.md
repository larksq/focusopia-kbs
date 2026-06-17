---
doc_type: source
venue: CVPR 2026
paper_index: 1673
---

# 1673. Consistent Instance Field for Dynamic Scene Understanding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Consistent_Instance_Field_for_Dynamic_Scene_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Consistent_Instance_Field_for_Dynamic_Scene_Understanding_CVPR_2026_paper.pdf
- Authors: Wu, Junyi, Nguyen, Van Nguyen, Planche, Benjamin, Tao, Jiachen, Sun, Changchang, Gao, Zhongpai, Zhao, Zhenghao, Choudhuri, Anwesa, Zhang, Gengyu, Zheng, Meng, Wang, Feiran, Chen, Terrence, Yan, Yan, Wu, Ziyan
- Local PDF: not downloaded

## Linked summary

- [[summaries/1673 - Consistent Instance Field for Dynamic Scene Understanding]]

## Concepts

- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Abstract

We introduce Consistent Instance Field, a continuous and probabilistic spatio-temporal
representation for dynamic scene understanding.Unlike prior methods that rely on discrete tracking
or view-dependent features, our approach disentangles visibility from persistent object identity by
modeling each space-time point with an occupancy probability and a conditional instance
distribution. To realize this, we introduce a novel instance-embedded representation based on
deformable 3D Gaussians, which jointly encode radiance and semantic information and are learned
directly from input RGB images and instance masks through differentiable rasterization.Furthermore,
we introduce new mechanisms to calibrate per-Gaussian identities and resample Gaussians toward
semantically active regions, ensuring consistent instance representations across space and time.
Experiments on HyperNeRF and Neu3D datasets demonstrate that our method significantly outperforms
state-of-the-art methods on novel-view panoptic segmentation and open-vocabulary 4D querying tasks.

