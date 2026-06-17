---
doc_type: short
full_text: sources/3858 - Adaptive 3D Perception for Small Aerial Targets Under Sparse Sampling via Reinforcement Learning.md
---

# 3858. Adaptive 3D Perception for Small Aerial Targets Under Sparse Sampling via Reinforcement Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Adaptive 3D Perception for Small Aerial Targets Under Sparse Sampling via Reinforcement Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yuan_Adaptive_3D_Perception_for_Small_Aerial_Targets_Under_Sparse_Sampling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yuan_Adaptive_3D_Perception_for_Small_Aerial_Targets_Under_Sparse_Sampling_CVPR_2026_paper.pdf

## Abstract-backed summary

Detecting small aerial targets (SATs) in long-range LiDAR is challenging because motion causes
extreme variations in point density, breaking fixed-voxel and static-threshold assumptions in
standard 3D detection and tracking. To address the challenges, we introduce A3PRL, an RL-driven
adaptive perception framework that closes the loop between LiDAR sensing and tracking. A3PRL uses a
sparsity-aware proposal stage with Temporal Dispersion Signatures and velocity-change cues, and a
lightweight 5D policy that jointly adjusts voxel resolution, detection sensitivity, and association
gating from label-free statistics of sparsity, foreground acceptance, and track stability. The
policy is trained with privileged ground-truth trajectories to optimize a reward balancing geometric
accuracy, temporal stability, and regularized acceptance, but runs fully label-free at test time. On
the public MMAUD benchmark, training on V1 and evaluating on unseen V2/V3, A3PRL reduces 3D
localization error by about 19% over its non-RL counterpart and consistently outperforms LiDAR-only
and multimodal baselines under both day and night conditions. The same policy is able to transfer to
other SAT datasets with heterogeneous scan patterns, maintaining accurate and stable trajectories.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/3858 - Adaptive 3D Perception for Small Aerial Targets Under Sparse Sampling via Reinforcement Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yuan, Shenghai, Yihan, Wei, Yee, Jason, Qiao, Zhuoran, lou, boyang, Hu, Enwen

