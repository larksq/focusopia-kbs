---
doc_type: short
full_text: sources/0028 - Perception-Control Coupled Visual Servoing for Textureless Objects Using Keypoint-Based EKF.md
---

# 0028. Perception-Control Coupled Visual Servoing for Textureless Objects Using Keypoint-Based EKF

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Perception-Control Coupled Visual Servoing for Textureless Objects Using Keypoint-Based EKF
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.06834v2
- PDF: https://arxiv.org/pdf/2602.06834v2

## Abstract-backed summary

Visual servoing is fundamental to robotic applications, enabling precise positioning and control.
However, applying it to textureless objects remains a challenge due to the absence of reliable
visual features. Moreover, adverse visual conditions, such as occlusions, often corrupt visual
feedback, leading to reduced accuracy and instability in visual servoing. In this work, we build
upon learning-based keypoint detection for textureless objects and propose a method that enhances
robustness by tightly integrating perception and control in a closed loop. Specifically, we employ
an Extended Kalman Filter (EKF) that integrates per-frame keypoint measurements to estimate 6D
object pose, which drives pose-based visual servoing (PBVS) for control. The resulting camera
motion, in turn, enhances the tracking of subsequent keypoints, effectively closing the
perception-control loop. Additionally, unlike standard PBVS, we propose a probabilistic control law
that computes both camera velocity and its associated uncertainty, enabling uncertainty-aware
control for safe and reliable operation. We validate our approach on real-world robotic platforms
using quantitative metrics and grasping experiments, demonstrating that our method outperforms
traditional visual servoing techniques in both accuracy and practical application.

## Key concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/control-robotic|Control Robotic]]
- [[concepts/perception-control|Perception Control]]
- [[concepts/precise-control|Precise Control]]

## Source note

- [[sources/0028 - Perception-Control Coupled Visual Servoing for Textureless Objects Using Keypoint-Based EKF]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Allen Tao, Jun Yang, Stanko Oparnica, Wenjie Xue

