---
doc_type: short
full_text: sources/1385 - StreamVLO - Streaming Visual-LiDAR Odometry with Cumulative Drift Compensation.md
---

# 1385. StreamVLO: Streaming Visual-LiDAR Odometry with Cumulative Drift Compensation

**Source type:** CVPR 2026 accepted paper
**Paper title:** StreamVLO: Streaming Visual-LiDAR Odometry with Cumulative Drift Compensation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_StreamVLO_Streaming_Visual-LiDAR_Odometry_with_Cumulative_Drift_Compensation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_StreamVLO_Streaming_Visual-LiDAR_Odometry_with_Cumulative_Drift_Compensation_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose StreamVLO, a streaming visual-LiDAR odometry framework that performs unified
spatio-temporal correlation with Mamba models and tackles the long-standing cumulative drift problem
via an online Cumulative Drift Compensation scheme for localization in 4D dynamic environments.
Specifically, StreamVLO introduces a unified spatio-temporal correlation module built on Mamba to
fuse heterogeneous visual and LiDAR cues across multi-frame clips, overcoming the limited temporal
exploration of prior pairwise methods. Furthermore, a Cumulative Drift Compensation module minimizes
cumulative drift by iteratively learning residual corrections from multiple historical frames in a
causal manner. To strengthen spatial feature representation on salient regions, we adopt a
Keypoint-Aware Auxiliary Loss with a winner-takes-all strategy. StreamVLO achieves state-of-the-art
performance on two commonly used autonomous driving datasets, reducing errors by 19% t_rel and 22%
r_rel on KITTI, and by 18% ATE and 16% RPE on Argoverse, while remaining suitable for real-time
deployment.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/visual-tracking|Visual Tracking]]

## Source note

- [[sources/1385 - StreamVLO - Streaming Visual-LiDAR Odometry with Cumulative Drift Compensation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Mengmeng, Liu, Jiuming, Yang, Michael Ying, Jiang, Chaokang, Li, Jiangtao, Zhang, Yunpeng, Wang, Hesheng, Nex, Francesco, Cheng, Hao

