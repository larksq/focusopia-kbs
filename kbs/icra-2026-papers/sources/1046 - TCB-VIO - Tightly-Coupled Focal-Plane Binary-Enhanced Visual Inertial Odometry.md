---
doc_type: source
venue: ICRA 2026
paper_index: 1046
---

# 1046. TCB-VIO: Tightly-Coupled Focal-Plane Binary-Enhanced Visual Inertial Odometry

## Provenance

- arXiv: http://arxiv.org/abs/2510.03919v1
- PDF: https://arxiv.org/pdf/2510.03919v1
- Authors: Matthew Lisondra, Junseo Kim, Glenn Takashi Shimoda, Kourosh Zareinia, Sajad Saeedi
- Local PDF: not downloaded

## Linked summary

- [[summaries/1046 - TCB-VIO - Tightly-Coupled Focal-Plane Binary-Enhanced Visual Inertial Odometry]]

## Concepts

- [[concepts/inertial-measurement|Inertial Measurement]]
- [[concepts/inertial-measurement-unit-imu|Inertial Measurement Unit Imu]]
- [[concepts/inertial-odometry|Inertial Odometry]]
- [[concepts/pose-estimation|Pose Estimation]]

## Abstract

Vision algorithms can be executed directly on the image sensor when implemented on the
next-generation sensors known as focal-plane sensor-processor arrays (FPSP)s, where every pixel has
a processor. FPSPs greatly improve latency, reducing the problems associated with the bottleneck of
data transfer from a vision sensor to a processor. FPSPs accelerate vision-based algorithms such as
visual-inertial odometry (VIO). However, VIO frameworks suffer from spatial drift due to the
vision-based pose estimation, whilst temporal drift arises from the inertial measurements. FPSPs
circumvent the spatial drift by operating at a high frame rate to match the high-frequency output of
the inertial measurements. In this paper, we present TCB-VIO, a tightly-coupled 6 degrees-of-freedom
VIO by a Multi-State Constraint Kalman Filter (MSCKF), operating at a high frame-rate of 250 FPS and
from IMU measurements obtained at 400 Hz. TCB-VIO outperforms state-of-the-art methods: ROVIO,
VINS-Mono, and ORB-SLAM3.

