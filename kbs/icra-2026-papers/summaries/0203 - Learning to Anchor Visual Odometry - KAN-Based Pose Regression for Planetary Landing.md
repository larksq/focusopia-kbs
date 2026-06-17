---
doc_type: short
full_text: sources/0203 - Learning to Anchor Visual Odometry - KAN-Based Pose Regression for Planetary Landing.md
---

# 0203. Learning to Anchor Visual Odometry: KAN-Based Pose Regression for Planetary Landing

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Learning to Anchor Visual Odometry: KAN-Based Pose Regression for Planetary Landing
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.06968v1
- PDF: https://arxiv.org/pdf/2602.06968v1

## Abstract-backed summary

Accurate and real-time 6-DoF localization is mission-critical for autonomous lunar landing, yet
existing approaches remain limited: visual odometry (VO) drifts unboundedly, while map-based
absolute localization fails in texture-sparse or low-light terrain. We introduce KANLoc, a monocular
localization framework that tightly couples VO with a lightweight but robust absolute pose
regressor. At its core is a Kolmogorov-Arnold Network (KAN) that learns the complex mapping from
image features to map coordinates, producing sparse but highly reliable global pose anchors. These
anchors are fused into a bundle adjustment framework, effectively canceling drift while retaining
local motion precision. KANLoc delivers three key advances: (i) a KAN-based pose regressor that
achieves high accuracy with remarkable parameter efficiency, (ii) a hybrid VO-absolute localization
scheme that yields globally consistent real-time trajectories (>=15 FPS), and (iii) a tailored data
augmentation strategy that improves robustness to sensor occlusion. On both realistic synthetic and
real lunar landing datasets, KANLoc reduces average translation and rotation error by 32% and 45%,
respectively, with per-trajectory gains of up to 45%/48%, outperforming strong baselines.

## Key concepts

- [[concepts/inertial-odometry|Inertial Odometry]]
- [[concepts/low-light|Low Light]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/yet-existing|Yet Existing]]

## Source note

- [[sources/0203 - Learning to Anchor Visual Odometry - KAN-Based Pose Regression for Planetary Landing]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Xubo Luo, Zhaojin Li, Xue Wan, Wei Zhang, Leizheng Shu

