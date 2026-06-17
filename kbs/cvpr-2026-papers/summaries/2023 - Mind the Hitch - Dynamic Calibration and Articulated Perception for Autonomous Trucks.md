---
doc_type: short
full_text: sources/2023 - Mind the Hitch - Dynamic Calibration and Articulated Perception for Autonomous Trucks.md
---

# 2023. Mind the Hitch: Dynamic Calibration and Articulated Perception for Autonomous Trucks

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mind the Hitch: Dynamic Calibration and Articulated Perception for Autonomous Trucks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_Mind_the_Hitch_Dynamic_Calibration_and_Articulated_Perception_for_Autonomous_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Mind_the_Hitch_Dynamic_Calibration_and_Articulated_Perception_for_Autonomous_CVPR_2026_paper.pdf

## Abstract-backed summary

Autonomous trucking poses unique challenges due to articulated tractor-trailer geometry, and
time-varying sensor poses caused by the fifth-wheel joint and trailer flex. Existing perception and
calibration methods assume static baselines or rely on high-parallax and texture-rich scenes,
limiting their reliability under real-world settings. We propose dCAP (dynamic Calibration and
Articulated Perception), a vision-based framework that continuously estimates the 6-DoF (degree of
freedom) relative pose between tractor and trailer cameras. dCAP employs a transformer with
cross-view and temporal attention to robustly aggregate spatial cues while maintaining temporal
consistency, enabling accurate perception under rapid articulation and occlusion. Integrated with
BEVFormer, dCAP improves 3D object detection by replacing static calibration with dynamically
predicted extrinsics. To facilitate evaluation, we introduce STT4AT, a CARLA-based benchmark
simulating semi-trailer trucks with synchronized multi-sensor suites and time-varying inter-rig
geometry across diverse environments. Experiments demonstrate that dCAP achieves stable, accurate
perception while addressing the limitations of static calibration in autonomous trucking. The
dataset, development kit, and source code will be publicly released.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Source note

- [[sources/2023 - Mind the Hitch - Dynamic Calibration and Articulated Perception for Autonomous Trucks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Morui, Zhu, Yongqi, Fu, Song, Yang, Qing

