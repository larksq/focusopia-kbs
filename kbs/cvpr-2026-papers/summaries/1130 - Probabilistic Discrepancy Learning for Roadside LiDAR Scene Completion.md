---
doc_type: short
full_text: sources/1130 - Probabilistic Discrepancy Learning for Roadside LiDAR Scene Completion.md
---

# 1130. Probabilistic Discrepancy Learning for Roadside LiDAR Scene Completion

**Source type:** CVPR 2026 accepted paper
**Paper title:** Probabilistic Discrepancy Learning for Roadside LiDAR Scene Completion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Probabilistic_Discrepancy_Learning_for_Roadside_LiDAR_Scene_Completion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Probabilistic_Discrepancy_Learning_for_Roadside_LiDAR_Scene_Completion_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose a probabilistic discrepancy learning approach for roadside LiDAR scene completion (PDL).
Conventional methods focus on object-level completion and scene completion from ego-vehicle
viewpoint. These methods struggle to cope with long-term or severe occlusions caused by roadside
sensors with fixed viewpoints. To address this issue, we compensate for occlusion roadside point
clouds by introducing external visual information. Specifically, the PDL is mainly divided into
probabilistic pose discrepancy minimization and scene discrepancy learning. We employ probabilistic
pose discrepancy minimization to correct noisy poses from vision-based detectors, while utilizing a
diffusion model within scene discrepancy learning for robust full-scene completion. Furthermore, we
design regional and global sampling discrepancy learning losses to achieve robust and efficient
training. We conducted extensive experiments on the V2X-Seq and TUMTraf-V2X roadside datasets.
Results demonstrate that PDL achieves state-of-the-art performance, with average reductions of 14.5%
in chamfer distance (CD) and 6% in 3D Jensen Shannon divergence (JSD) compared to existing methods.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/diffusion-models|Diffusion Models]]

## Source note

- [[sources/1130 - Probabilistic Discrepancy Learning for Roadside LiDAR Scene Completion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Xiaogang, Hu, Jinchao, Wang, Zixian, Liu, Dun, Cheng, BoXiang, Wu, Yiqiang

