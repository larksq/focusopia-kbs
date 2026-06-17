---
doc_type: source
venue: ICRA 2026
paper_index: 643
---

# 0643. AQUA-SLAM: Tightly-Coupled Underwater Acoustic-Visual-Inertial SLAM with Sensor Calibration

## Provenance

- arXiv: http://arxiv.org/abs/2503.11420v1
- PDF: https://arxiv.org/pdf/2503.11420v1
- Authors: Shida Xu, Kaicheng Zhang, Sen Wang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0643 - AQUA-SLAM - Tightly-Coupled Underwater Acoustic-Visual-Inertial SLAM with Sensor Calibration]]

## Concepts

- [[concepts/inertial-measurement|Inertial Measurement]]
- [[concepts/inertial-measurement-unit|Inertial Measurement Unit]]
- [[concepts/inertial-measurement-unit-imu|Inertial Measurement Unit Imu]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Abstract

Underwater environments pose significant challenges for visual Simultaneous Localization and Mapping
(SLAM) systems due to limited visibility, inadequate illumination, and sporadic loss of structural
features in images. Addressing these challenges, this paper introduces a novel, tightly-coupled
Acoustic-Visual-Inertial SLAM approach, termed AQUA-SLAM, to fuse a Doppler Velocity Log (DVL), a
stereo camera, and an Inertial Measurement Unit (IMU) within a graph optimization framework.
Moreover, we propose an efficient sensor calibration technique, encompassing multi-sensor extrinsic
calibration (among the DVL, camera and IMU) and DVL transducer misalignment calibration, with a fast
linear approximation procedure for real-time online execution. The proposed methods are extensively
evaluated in a tank environment with ground truth, and validated for offshore applications in the
North Sea. The results demonstrate that our method surpasses current state-of-the-art underwater and
visual-inertial SLAM systems in terms of localization accuracy and robustness. The proposed system
will be made open-source for the community.

