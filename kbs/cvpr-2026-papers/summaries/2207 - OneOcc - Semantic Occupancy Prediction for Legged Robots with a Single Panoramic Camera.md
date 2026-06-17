---
doc_type: short
full_text: sources/2207 - OneOcc - Semantic Occupancy Prediction for Legged Robots with a Single Panoramic Camera.md
---

# 2207. OneOcc: Semantic Occupancy Prediction for Legged Robots with a Single Panoramic Camera

**Source type:** CVPR 2026 accepted paper
**Paper title:** OneOcc: Semantic Occupancy Prediction for Legged Robots with a Single Panoramic Camera
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_OneOcc_Semantic_Occupancy_Prediction_for_Legged_Robots_with_a_Single_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_OneOcc_Semantic_Occupancy_Prediction_for_Legged_Robots_with_a_Single_CVPR_2026_paper.pdf

## Abstract-backed summary

Robust 3D semantic occupancy is essential for legged and humanoid robots, yet most Semantic Scene
Completion (SSC) systems are built for wheeled platforms with forward-facing sensors. We present
OneOcc, a vision-only panoramic SSC framework tailored to severe body jitter and 360deg continuity.
OneOcc integrates four complementary modules: (i) Dual-Projection fusion (DP-ER), which jointly
exploits the raw annular panorama and its equirectangular unfolding to preserve true 360deg
continuity while enabling grid-aligned feature extraction and seam-aware context; (ii) Bi-Grid
Voxelization (BGV), which reasons in Cartesian and polar/cylindrical voxel spaces to reduce
discretization bias and better align with panoramic geometry, yielding sharper free/occupied
boundaries; (iii) a lightweight decoder with Hierarchical AMoE-3D fusion that dynamically routes
multi-scale 3D features to specialized experts, improving long-range context and occlusion handling;
and (iv) a plug-and-play Gait Displacement Compensation (GDC) module that learns feature-level
motion correction from gait, stabilizing representations without extra sensors. We also release two
panoramic occupancy benchmarks: QuadOcc (real quadruped, first-person 360deg) and Human360Occ (H3O)
(CARLA human-ego 360deg with RGB/Depth/semantic-occupancy and standardized within-/cross-city
splits). OneOcc sets new SOTA: on QuadOcc it exceeds strong vision baselines and even popular LiDAR
methods, and on H3O it improves within-city by +3.83 mIoU and cross-city by +8.08. The modules are
lightweight, enabling deployable full-surround semantic perception for legged and humanoid robots.

## Key concepts

- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/bird-s-eye-view-perception|Bird's-Eye View Perception]]
- [[concepts/semantic-occupancy-prediction|Semantic Occupancy Prediction]]

## Source note

- [[sources/2207 - OneOcc - Semantic Occupancy Prediction for Legged Robots with a Single Panoramic Camera]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shi, Hao, Wang, Ze, Guo, Shangwei, Duan, Mengfei, Wang, Song, Chen, Teng, Yang, Kailun, Wang, Lin, Wang, Kaiwei

