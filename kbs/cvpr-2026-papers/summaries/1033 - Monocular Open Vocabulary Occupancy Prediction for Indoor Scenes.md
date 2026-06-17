---
doc_type: short
full_text: sources/1033 - Monocular Open Vocabulary Occupancy Prediction for Indoor Scenes.md
---

# 1033. Monocular Open Vocabulary Occupancy Prediction for Indoor Scenes

**Source type:** CVPR 2026 accepted paper
**Paper title:** Monocular Open Vocabulary Occupancy Prediction for Indoor Scenes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Monocular_Open_Vocabulary_Occupancy_Prediction_for_Indoor_Scenes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Monocular_Open_Vocabulary_Occupancy_Prediction_for_Indoor_Scenes_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-vocabulary 3D occupancy is vital for embodied agents, which need to understand complex indoor
environments where semantic categories are abundant and evolve beyond fixed taxonomies. While recent
work has explored open-vocabulary occupancy in outdoor driving scenarios, such methods transfer
poorly indoors, where geometry is denser, layouts are more intricate, and semantics are far more
fine-grained. To address these challenges, we adopt a geometry-only supervision paradigm that uses
only binary occupancy labels (occupied vs. free). Our framework builds upon 3D Language-Embedded
Gaussians, which serve as a unified intermediate representation coupling fine-grained 3D geometry
with a language-aligned semantic embedding. On the geometry side, we find that existing
Gaussian-to-Occupancy operators fail to converge under such weak supervision, and we introduce an
opacity-aware, Poisson-based approach that stabilizes volumetric aggregation. On the semantic side,
direct alignment between rendered features and open-vocabulary segmentation features suffers from
feature mixing; we therefore propose a Progressive Temperature Decay schedule that gradually
sharpens opacities during splatting, strengthening Gaussian-language alignment. On Occ-ScanNet, our
framework achieves 59.50 IoU and 21.05 mIoU in the open-vocabulary setting, surpassing all existing
occupancy methods in IoU and outperforming prior open-vocabulary approaches by a large margin in
mIoU. Code will be released at https://github.com/JuIvyy/LegoOcc.

## Key concepts

- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/semantic-occupancy-prediction|Semantic Occupancy Prediction]]

## Source note

- [[sources/1033 - Monocular Open Vocabulary Occupancy Prediction for Indoor Scenes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Changqing, Luo, Yueru, Zhang, Han, Jiang, Zeyu, Chen, Changhao

