---
doc_type: short
full_text: sources/2498 - LEADER - Learning Reliable Local-to-Global Correspondences for LiDAR Relocalization.md
---

# 2498. LEADER: Learning Reliable Local-to-Global Correspondences for LiDAR Relocalization

**Source type:** CVPR 2026 accepted paper
**Paper title:** LEADER: Learning Reliable Local-to-Global Correspondences for LiDAR Relocalization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_LEADER_Learning_Reliable_Local-to-Global_Correspondences_for_LiDAR_Relocalization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_LEADER_Learning_Reliable_Local-to-Global_Correspondences_for_LiDAR_Relocalization_CVPR_2026_paper.pdf

## Abstract-backed summary

LiDAR relocalization has attracted increasing attention as it can deliver accurate 6-DoF pose
estimation in complex 3D environments. Recent learning-based regression methods offer efficient
solutions by directly predicting global poses without the need for explicit map storage. However,
these methods often struggle in challenging scenes due to their equal treatment of all predicted
points, which is vulnerable to noise and outliers. In this paper, we propose LEADER, a robust
LiDAR-based relocalization framework enhanced by a simple, yet effective geometric encoder.
Specifically, a Robust Projection-based Geometric Encoder architecture which captures multi-scale
geometric features is first presented to enhance descriptiveness in geometric representation. A
Truncated Relative Reliability loss is then formulated to model point-wise ambiguity and mitigate
the influence of unreliable predictions. Extensive experiments on the Oxford RobotCar and NCLT
datasets demonstrate that LEADER outperforms state-of-the-art methods, achieving 24.1% and 73.9%
relative reductions in position error over existing techniques, respectively. The source code is
released on https://github.com/JiansW/LEADER.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/cross-view-geo-localization|Cross-View Geo-Localization]]
- [[concepts/feature-matching|Feature Matching]]

## Source note

- [[sources/2498 - LEADER - Learning Reliable Local-to-Global Correspondences for LiDAR Relocalization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Jianshi, Zhu, Minghang, Liu, Dunqiang, Li, Wen, Ao, Sheng, Shen, Siqi, Wen, Chenglu, Wang, Cheng

