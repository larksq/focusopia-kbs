---
doc_type: source
venue: CVPR 2026
paper_index: 1033
---

# 1033. Monocular Open Vocabulary Occupancy Prediction for Indoor Scenes

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Monocular_Open_Vocabulary_Occupancy_Prediction_for_Indoor_Scenes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Monocular_Open_Vocabulary_Occupancy_Prediction_for_Indoor_Scenes_CVPR_2026_paper.pdf
- Authors: Zhou, Changqing, Luo, Yueru, Zhang, Han, Jiang, Zeyu, Chen, Changhao
- Local PDF: not downloaded

## Linked summary

- [[summaries/1033 - Monocular Open Vocabulary Occupancy Prediction for Indoor Scenes]]

## Concepts

- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/semantic-occupancy-prediction|Semantic Occupancy Prediction]]

## Abstract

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

