---
doc_type: source
venue: CVPR 2026
paper_index: 3220
---

# 3220. A Cross-view Fusion Framework for Robust 6-DoF Grasp Pose Estimation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_A_Cross-view_Fusion_Framework_for_Robust_6-DoF_Grasp_Pose_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_A_Cross-view_Fusion_Framework_for_Robust_6-DoF_Grasp_Pose_Estimation_CVPR_2026_paper.pdf
- Authors: Zhu, Kangjian, Jiang, Haobo, Qian, Jianjun, Xie, Jin
- Local PDF: not downloaded

## Linked summary

- [[summaries/3220 - A Cross-view Fusion Framework for Robust 6-DoF Grasp Pose Estimation]]

## Concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/6d-pose-estimation|6D Pose Estimation]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Abstract

In this paper, we propose a cross-view fusion framework that enhances the robustness of 6-DoF grasp
pose estimation in corner views.Our framework alleviates occlusion by incorporating an auxiliary
view and avoids the time-consuming, task-agnostic multi-view reconstruction through a post-fusion
strategy.To enable cross-view fusion, we propose a self-supervised contrastive learning strategy
that leverages cross-view associations to regularize point cloud features.In brief, a cross-view
point pair is considered a match if the two points correspond to the same 3D location, and a
non-match if they represent distinct grasp directions.The learning strategy significantly enhances
the spatial consistency and direction distinctiveness of point features, thereby facilitating
cross-view fusion and improving estimation robustness.Furthermore, we propose a cross-view-aligned
cylinder integration module to fuse grasp-relevant geometry into a comprehensive
representation.Specifically, the module first aligns the cross-view points and features according to
their similarity to enhance the robustness against noise.Subsequently, these points are registered
into the cylindrical coordinate frame, emphasizing the rotation-symmetric geometry which is
important for grasping.Finally, local self-attention and seed cross-attention layers are alternately
employed, respectively enabling interactions within single views and across views, which supports
fine-grained representation of grasp-relevant geometry.Our framework achieves strong performance on
the GraspNet-1Billion benchmark and in real-world applications. Code is available at GitHub.

