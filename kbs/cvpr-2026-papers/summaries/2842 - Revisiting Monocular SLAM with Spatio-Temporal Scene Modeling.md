---
doc_type: short
full_text: sources/2842 - Revisiting Monocular SLAM with Spatio-Temporal Scene Modeling.md
---

# 2842. Revisiting Monocular SLAM with Spatio-Temporal Scene Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** Revisiting Monocular SLAM with Spatio-Temporal Scene Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Piedade_Revisiting_Monocular_SLAM_with_Spatio-Temporal_Scene_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Piedade_Revisiting_Monocular_SLAM_with_Spatio-Temporal_Scene_Modeling_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual SLAM is one of the most fundamental problems in computer vision, with direct applications to
real-time localization tasks such as AR/VR, robotics, and 3D scene reconstruction. Although
significant progress has been made in both sparse and dense approaches, real-time monocular SLAM
remains challenging--particularly in the uncalibrated setting, where existing methods are often
inefficient and lack modularity. In this paper, we present a new visual SLAM pipeline, called
SLAM-MER, which is implemented from scratch in C++ explicitly leveraging the spatio-temporal
structure of the SLAM problem for improved localization, and has modular design to easily integrate
off-the-shelf components. We introduce a temporal representation based on a buffer of recent
keyframes that preserves short-term scene continuity. We complement this by incorporating a spatial
representation based on a 3D cell-based scene model, enabling efficient retrieval of relevant 3D
points from previously reconstructed regions. Leveraging recent feed-forward geometry estimators,
our hybrid design combines sparse keypoint-based localization with a semi-dense anchor-point-driven
spatial representation. This integration allows us to achieve real-time performance (exceeding 80
FPS) and a substantial efficiency improvement compared to existing uncalibrated monocular SLAM
pipelines, while maintaining or improving localization accuracy.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/slam|SLAM]]
- [[concepts/visual-slam|Visual SLAM]]

## Source note

- [[sources/2842 - Revisiting Monocular SLAM with Spatio-Temporal Scene Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Piedade, Valter, Manam, Lalit, Yamazaki, Masashi, Miraldo, Pedro

