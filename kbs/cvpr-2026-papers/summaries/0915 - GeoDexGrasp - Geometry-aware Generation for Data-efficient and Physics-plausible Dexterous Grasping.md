---
doc_type: short
full_text: sources/0915 - GeoDexGrasp - Geometry-aware Generation for Data-efficient and Physics-plausible Dexterous Grasping.md
---

# 0915. GeoDexGrasp: Geometry-aware Generation for Data-efficient and Physics-plausible Dexterous Grasping

**Source type:** CVPR 2026 accepted paper
**Paper title:** GeoDexGrasp: Geometry-aware Generation for Data-efficient and Physics-plausible Dexterous Grasping
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_GeoDexGrasp_Geometry-aware_Generation_for_Data-efficient_and_Physics-plausible_Dexterous_Grasping_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_GeoDexGrasp_Geometry-aware_Generation_for_Data-efficient_and_Physics-plausible_Dexterous_Grasping_CVPR_2026_paper.pdf

## Abstract-backed summary

Achieving dexterous grasping remains a key challenge in robotics. Recent generative approaches
enable diverse grasps through large-scale data-driven training, yet they often neglect geometric
priors of objects, which leads to low data efficiency and poor physical plausibility. We propose
GeoDexGrasp, a geometry-aware generation framework for dexterous grasping built upon object-centric
geometric representations. We introduce a SIM(3)-equivariant network equipped with a self-supervised
disentanglement strategy to extract interpretable and transferable geometric features, including
shape, size, pose, and interaction direction. The overall generation process is then decomposed into
two stages: first, root rotation generation conditioned on pose and interaction direction; second,
hand grasp generation guided by shape and size. By leveraging geometric representations, GeoDexGrasp
achieves SOTA physical plausibility (reducing 40% penetration depth) across five datasets, and
exhibits improved data efficiency. Additionally, GeoDexGrasp is also lightweight (using less than
20% of the parameters of the previous SOTA method) and attains a comparable grasp success rate.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0915 - GeoDexGrasp - Geometry-aware Generation for Data-efficient and Physics-plausible Dexterous Grasping]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Bing, Liu, Weiyuan, Zhang, Changlong, Wang, Chenxi, Zhao, Zhibin, Zhai, Zhi

