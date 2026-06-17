---
doc_type: short
full_text: sources/0630 - HOLO - Homography-Guided Pose Estimator Network for Fine-Grained Visual Localization on SD Maps.md
---

# 0630. HOLO: Homography-Guided Pose Estimator Network for Fine-Grained Visual Localization on SD Maps

**Source type:** CVPR 2026 accepted paper
**Paper title:** HOLO: Homography-Guided Pose Estimator Network for Fine-Grained Visual Localization on SD Maps
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhong_HOLO_Homography-Guided_Pose_Estimator_Network_for_Fine-Grained_Visual_Localization_on_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhong_HOLO_Homography-Guided_Pose_Estimator_Network_for_Fine-Grained_Visual_Localization_on_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual localization on standard-definition (SD) maps has emerged as a promising low-cost and
scalable solution for autonomous driving. However, existing regression-based approaches often
overlook inherent geometric priors, resulting in suboptimal training efficiency and limited
localization accuracy. In this paper, we propose a novel homography-guided pose estimator network
for fine-grained visual localization between multi-view images and standard-definition (SD) maps. We
construct input pairs that satisfy a homography constraint by projecting ground-view features into
the BEV domain and enforcing semantic alignment with map features. Then we leverage homography
relationships to guide feature fusion and restrict the pose outputs to a valid feasible region,
which significantly improves training efficiency and localization accuracy compared to prior methods
relying on attention-based fusion and direct 3-DoF pose regression. To the best of our knowledge,
this is the first work to unify BEV semantic reasoning with homography learning for image-to-map
localization. Furthermore, by explicitly modeling homography transformations, the proposed framework
naturally supports cross-resolution inputs, enhancing model flexibility. Extensive experiments on
the nuScenes dataset demonstrate that our approach significantly outperforms existing
state-of-the-art visual localization methods. Code and pretrained models will be publicly available
at https://github.com/Quartararo0714/HOLO.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/visual-localization|Visual Localization]]

## Source note

- [[sources/0630 - HOLO - Homography-Guided Pose Estimator Network for Fine-Grained Visual Localization on SD Maps]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhong, Xuchang, Cao, Xu, Feng, Jinke, Fang, Hao

