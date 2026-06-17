---
doc_type: short
full_text: sources/0314 - LiDAR Prompted Spatio-Temporal Multi-View Stereo for Autonomous Driving.md
---

# 0314. LiDAR Prompted Spatio-Temporal Multi-View Stereo for Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** LiDAR Prompted Spatio-Temporal Multi-View Stereo for Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_LiDAR_Prompted_Spatio-Temporal_Multi-View_Stereo_for_Autonomous_Driving_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_LiDAR_Prompted_Spatio-Temporal_Multi-View_Stereo_for_Autonomous_Driving_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate metric depth is critical for autonomous driving perception and simulation, yet current
approaches struggle to achieve high metric accuracy, multi-view and temporal consistency, and
cross-domain generalization. To address these challenges, we present DriveMVS, a novel multi-view
stereo framework that reconciles these competing objectives through two key insights: (1) Sparse but
metrically accurate LiDAR observations can serve as geometric prompts to anchor depth estimation in
absolute scale, and (2) deep fusion of diverse cues is essential for resolving ambiguities and
enhancing robustness, while a spatio-temporal decoder ensures consistency across frames. Built upon
these principles, DriveMVS embeds the LiDAR prompt in two ways: as a hard geometric prior that
anchors the cost volume, and as soft feature-wise guidance fused by a triple-cue combiner. Regarding
temporal consistency, DriveMVS employs a spatio-temporal decoder that jointly leverages geometric
cues from the MVS cost volume and temporal context from neighboring frames. Experiments show that
DriveMVS achieves state-of-the-art performance on multiple benchmarks, excelling in metric accuracy,
temporal stability, and zero-shot cross-domain transfer, demonstrating its practical value for
scalable, reliable autonomous driving systems. Code: https://github.com/Akina2001/DriveMVS.git.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/metric-depth-estimation|Metric Depth Estimation]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/0314 - LiDAR Prompted Spatio-Temporal Multi-View Stereo for Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Qihao, Liu, Jiarun, Ni, Ziqian, Xu, Jianyun, Yang, Sheng, Xie, Tao, Zhao, Lijun, Li, Ruifeng

