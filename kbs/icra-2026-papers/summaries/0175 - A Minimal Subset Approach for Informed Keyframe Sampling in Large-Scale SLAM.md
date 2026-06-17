---
doc_type: short
full_text: sources/0175 - A Minimal Subset Approach for Informed Keyframe Sampling in Large-Scale SLAM.md
---

# 0175. A Minimal Subset Approach for Informed Keyframe Sampling in Large-Scale SLAM

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** A Minimal Subset Approach for Informed Keyframe Sampling in Large-Scale SLAM
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2501.01791v3
- PDF: https://arxiv.org/pdf/2501.01791v3

## Abstract-backed summary

Typical LiDAR SLAM architectures feature a front-end for odometry estimation and a back-end for
refining and optimizing the trajectory and map, commonly through loop closures. However, loop
closure detection in large-scale missions presents significant computational challenges due to the
need to identify, verify, and process numerous candidate pairs for pose graph optimization. Keyframe
sampling bridges the front-end and back-end by selecting frames for storing and processing during
global optimization. This article proposes an online keyframe sampling approach that constructs the
pose graph using the most impactful keyframes for loop closure. We introduce the Minimal Subset
Approach (MSA), which optimizes two key objectives: redundancy minimization and information
preservation, implemented within a sliding window framework. By operating in the feature space
rather than 3-D space, MSA efficiently reduces redundant keyframes while retaining essential
information. Evaluations on diverse public datasets show that the proposed approach outperforms
naive methods in reducing false positive rates in place recognition, while delivering superior ATE
and RPE in metric localization, without the need for manual parameter tuning. Additionally, MSA
demonstrates efficiency and scalability by reducing memory usage and computational overhead during
loop closure detection and pose graph optimization.

## Key concepts

- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/presents-significant|Presents Significant]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Source note

- [[sources/0175 - A Minimal Subset Approach for Informed Keyframe Sampling in Large-Scale SLAM]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Nikolaos Stathoulopoulos, Christoforos Kanellakis, George Nikolakopoulos

