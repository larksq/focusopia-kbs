---
doc_type: short
full_text: sources/2407 - Learning Spatial-Temporal Consistency for 3D Semantic Scene Completion.md
---

# 2407. Learning Spatial-Temporal Consistency for 3D Semantic Scene Completion

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning Spatial-Temporal Consistency for 3D Semantic Scene Completion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xue_Learning_Spatial-Temporal_Consistency_for_3D_Semantic_Scene_Completion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xue_Learning_Spatial-Temporal_Consistency_for_3D_Semantic_Scene_Completion_CVPR_2026_paper.pdf

## Abstract-backed summary

Camera-based Semantic Scene Completion (SSC) is able to comprehensively understand the entire scene,
but it suffers from ambiguous predictions due to occlusions and incomplete information. Temporal SSC
alleviates this issue, but existing models simply stack multi-frame temporal features, which can
lead to inconsistencies between geometry and semantics over time. In this paper, we present ConSSC,
a novel SSC method that learns Spatial-Temporal Consistency. It works by lifting historical frames
into a 3D scene-level occupancy framework, aggregating 2D and 3D historical features from current
voxels, and learning from 2D visibility and similarity cues in a temporal buffer. Specifically, our
framework introduces two key components: the Hierarchical Voxel Refinement module, which extracts a
coarse occupancy from depth and refines it through voxel-level representations, recovering missing
information. The Temporal Semantic Aggregation module effectively integrates semantic features from
different viewpoints and time points, enabling the reconstruction of occluded regions in the current
frame using historical context, aggregating them into corresponding voxel features. Without
additional sensors or data, ConSSC improves both geometric and semantic consistency. Extensive
experiments on the SemanticKITTI and SSCBench-KITTI-360 datasets show that ConSSC outperforms
state-of-the-art camera-based and temporal SSC baselines by a significant margin in terms of IoU and
mIoU.

## Key concepts

- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/3d-semantic-segmentation|3D Semantic Segmentation]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Source note

- [[sources/2407 - Learning Spatial-Temporal Consistency for 3D Semantic Scene Completion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xue, Yujie, Wang, Meng, Li, Ruihui, Wu, Fan, Liu, Zhizhong, Tang, Zhuo, Li, Kenli

