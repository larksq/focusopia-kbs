---
doc_type: source
venue: ICRA 2026
paper_index: 993
---

# 0993. Sonar�GPS Fusion for Seabed Mapping in Turbid Shallow Waters with an Autonomous Surface Vehicle

## Provenance

- arXiv: http://arxiv.org/abs/2605.01949v1
- PDF: https://arxiv.org/pdf/2605.01949v1
- Authors: Yisheng Zhang, Michael Xu, Alan Williams, Matthew Gray, Nare Karapetyan, Miao Yu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0993 - Sonar�GPS Fusion for Seabed Mapping in Turbid Shallow Waters with an Autonomous Surface Vehicle]]

## Concepts

- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/inertial-measurement-unit|Inertial Measurement Unit]]
- [[concepts/inertial-measurement-unit-imu|Inertial Measurement Unit Imu]]
- [[concepts/measurement-unit-imu|Measurement Unit Imu]]

## Abstract

Accurate seabed mapping is essential for habitat monitoring and infrastructure inspection. In
turbid, shallow coastal waters, such as shellfish aquaculture farms, the effectiveness of
traditional optical methods is limited. Autonomous surface vehicles (ASVs) equipped with
forward-looking sonar (FLS) offer a promising alternative. However, existing sonar-based systems
face challenges in achieving fine resolution mapping over long trajectories due to low-resolution
positioning measurements and accumulated drift over long trajectories. In this paper, we present a
drift-resilient seabed mapping framework that integrates local FLS frame alignment using the
Fourier-Mellin transform (FMT) with global trajectory optimization based on an extended Kalman
filter (EKF) that fuses global positioning system (GPS), inertial measurement unit (IMU), and
compass data. A variance-based image blending strategy is used to further reduce visual artifacts in
overlapping regions. Field trials on a structured oyster farm site show that our framework helps
reduce drift in RMSE by 9.5% relative to the FMT-only baseline. This framework also enables
sub-meter reconstruction accuracy and preservation of high-resolution textures needed for oyster
inventory estimation within the mapped areas.

