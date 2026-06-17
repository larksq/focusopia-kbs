---
doc_type: short
full_text: sources/0442 - Semi-SMD - Semi-Supervised Metric Depth Estimation Via Surrounding Cameras for Autonomous Driving.md
---

# 0442. Semi-SMD: Semi-Supervised Metric Depth Estimation Via Surrounding Cameras for Autonomous Driving

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Semi-SMD: Semi-Supervised Metric Depth Estimation Via Surrounding Cameras for Autonomous Driving
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2503.19713v3
- PDF: https://arxiv.org/pdf/2503.19713v3

## Abstract-backed summary

In this paper, we introduce Semi-SMD, a novel metric depth estimation framework tailored for
surrounding cameras equipment in autonomous driving. In this work, the input data consists of
adjacent surrounding frames and camera parameters. We propose a unified spatial-temporal-semantic
fusion module to construct the visual fused features. Cross-attention components for surrounding
cameras and adjacent frames are utilized to focus on metric scale information refinement and
temporal feature matching. Building on this, we propose a pose estimation framework using
surrounding cameras, their corresponding estimated depths, and extrinsic parameters, which
effectively address the scale ambiguity in multi-camera setups. Moreover, semantic world model and
monocular depth estimation world model are integrated to supervised the depth estimation, which
improve the quality of depth estimation. We evaluate our algorithm on DDAD and nuScenes datasets,
and the results demonstrate that our method achieves state-of-the-art performance in terms of
surrounding camera based depth estimation quality. The source code will be available on
https://github.com/xieyuser/Semi-SMD.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/pose-estimation|Pose Estimation]]

## Source note

- [[sources/0442 - Semi-SMD - Semi-Supervised Metric Depth Estimation Via Surrounding Cameras for Autonomous Driving]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yusen Xie, Zhengmin Huang, Shaojie Shen, Jun Ma

