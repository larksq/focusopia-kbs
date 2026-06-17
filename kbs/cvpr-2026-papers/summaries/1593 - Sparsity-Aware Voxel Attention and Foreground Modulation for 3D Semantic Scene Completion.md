---
doc_type: short
full_text: sources/1593 - Sparsity-Aware Voxel Attention and Foreground Modulation for 3D Semantic Scene Completion.md
---

# 1593. Sparsity-Aware Voxel Attention and Foreground Modulation for 3D Semantic Scene Completion

**Source type:** CVPR 2026 accepted paper
**Paper title:** Sparsity-Aware Voxel Attention and Foreground Modulation for 3D Semantic Scene Completion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xue_Sparsity-Aware_Voxel_Attention_and_Foreground_Modulation_for_3D_Semantic_Scene_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xue_Sparsity-Aware_Voxel_Attention_and_Foreground_Modulation_for_3D_Semantic_Scene_CVPR_2026_paper.pdf

## Abstract-backed summary

Monocular Semantic Scene Completion (SSC) aims to reconstruct complete 3D semantic scenes from a
single RGB image, offering a cost-effective solution for autonomous driving and robotics. However,
the inherently imbalanced nature of voxel distributions--where over 93% of voxels are empty and
foreground classes are rare--poses significant challenges. Existing methods often suffer from
redundant emphasis on uninformative voxels and poor generalization to long-tailed categories. To
address these issues, we propose VoxSAMNet (Voxel Sparsity-Aware Modulation Network), a unified
framework that explicitly models voxel sparsity and semantic imbalance. Our approach introduces: (1)
a Dummy Shortcut for Feature Refinement (DSFR) module that bypasses empty voxels via a shared dummy
node while refining occupied ones with deformable attention; (2) a Foreground Modulation Strategy
combining Foreground Dropout (FD) and Text-Guided Image Filter (TGIF) to alleviate overfitting and
enhance class-relevant features. Extensive experiments on the public benchmarks SemanticKITTI and
SSCBench-KITTI-360 demonstrate that VoxSAMNet achieves state-of-the-art performance, surpassing
prior monocular and stereo baselines with mIoU scores of 18.2% and 20.2%, respectively. Our results
highlight the importance of sparsity-aware and semantics-guided design for efficient and accurate 3D
scene completion, offering a promising direction for future research.

## Key concepts

- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/3d-semantic-segmentation|3D Semantic Segmentation]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/semantic-occupancy-prediction|Semantic Occupancy Prediction]]

## Source note

- [[sources/1593 - Sparsity-Aware Voxel Attention and Foreground Modulation for 3D Semantic Scene Completion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xue, Yu, Gao, Longjun, Su, Yuanqi, Lu, HaoAng, Zhang, Xiaoning

