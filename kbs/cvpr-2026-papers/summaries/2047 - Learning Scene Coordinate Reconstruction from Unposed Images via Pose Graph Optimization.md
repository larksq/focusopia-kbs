---
doc_type: short
full_text: sources/2047 - Learning Scene Coordinate Reconstruction from Unposed Images via Pose Graph Optimization.md
---

# 2047. Learning Scene Coordinate Reconstruction from Unposed Images via Pose Graph Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning Scene Coordinate Reconstruction from Unposed Images via Pose Graph Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tse_Learning_Scene_Coordinate_Reconstruction_from_Unposed_Images_via_Pose_Graph_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tse_Learning_Scene_Coordinate_Reconstruction_from_Unposed_Images_via_Pose_Graph_CVPR_2026_paper.pdf

## Abstract-backed summary

Learning-based structure-from-motion methods such as ACE-Zero have demonstrated strong performance
in estimating camera poses and scene coordinates from unordered image collections without requiring
ground truth supervision. However, the lack of global and multi-view consistency constraints in
ACE-Zero can lead to pose drift and misalignment, particularly in complex or ambiguous scenes. In
this work, we propose a hybrid framework that integrates pose graph optimization (PGO) into ACE-Zero
to refine camera poses and suppress incorrect refinements. We construct pose graphs directly from
ACE-Zero outputs by extracting relative pose constraints from predicted scene coordinates.
Furthermore, we introduce an uncertainty-aware optimization strategy by estimating confidence scores
using geometric priors, including epipolar and optical flow consistencies across views. Our approach
improves the robustness and accuracy of pose estimation, demonstrating that global geometric
reasoning can effectively complement learning-based inference in structure-from-motion.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/pose-free-3d-reconstruction|Pose-Free 3D Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/2047 - Learning Scene Coordinate Reconstruction from Unposed Images via Pose Graph Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tse, Tze Ho Elden, Peng, Jizong, Yao, Angela

