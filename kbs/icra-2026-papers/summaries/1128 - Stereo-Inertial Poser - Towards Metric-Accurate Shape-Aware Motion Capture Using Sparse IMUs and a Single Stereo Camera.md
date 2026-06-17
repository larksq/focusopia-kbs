---
doc_type: short
full_text: sources/1128 - Stereo-Inertial Poser - Towards Metric-Accurate Shape-Aware Motion Capture Using Sparse IMUs and a Single Stereo Camera.md
---

# 1128. Stereo-Inertial Poser: Towards Metric-Accurate Shape-Aware Motion Capture Using Sparse IMUs and a Single Stereo Camera

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Stereo-Inertial Poser: Towards Metric-Accurate Shape-Aware Motion Capture Using Sparse IMUs and a Single Stereo Camera
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.02130v1
- PDF: https://arxiv.org/pdf/2603.02130v1

## Abstract-backed summary

Recent advancements in visual-inertial motion capture systems have demonstrated the potential of
combining monocular cameras with sparse inertial measurement units (IMUs) as cost-effective
solutions, which effectively mitigate occlusion and drift issues inherent in single-modality
systems. However, they are still limited by metric inaccuracies in global translations stemming from
monocular depth ambiguity, and shape-agnostic local motion estimations that ignore anthropometric
variations. We present Stereo-Inertial Poser, a real-time motion capture system that leverages a
single stereo camera and six IMUs to estimate metric-accurate and shape-aware 3D human motion. By
replacing the monocular RGB with stereo vision, our system resolves depth ambiguity through
calibrated baseline geometry, enabling direct 3D keypoint extraction and body shape parameter
estimation. IMU data and visual cues are fused for predicting drift-compensated joint positions and
root movements, while a novel shape-aware fusion module dynamically harmonizes anthropometry
variations with global translations. Our end-to-end pipeline achieves over 200 FPS without
optimization-based post-processing, enabling real-time deployment. Quantitative evaluations across
various datasets demonstrate state-of-the-art performance. Qualitative results show our method
produces drift-free global translation under a long recording time and reduces foot-skating effects.

## Key concepts

- [[concepts/aware-motion|Aware Motion]]
- [[concepts/geometry-aware|Geometry Aware]]
- [[concepts/inertial-measurement|Inertial Measurement]]
- [[concepts/inertial-measurement-unit-imu|Inertial Measurement Unit Imu]]

## Source note

- [[sources/1128 - Stereo-Inertial Poser - Towards Metric-Accurate Shape-Aware Motion Capture Using Sparse IMUs and a Single Stereo Camera]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Tutian Tang, Xingyu Ji, Yutong Li, MingHao Liu, Wenqiang Xu, Cewu Lu

