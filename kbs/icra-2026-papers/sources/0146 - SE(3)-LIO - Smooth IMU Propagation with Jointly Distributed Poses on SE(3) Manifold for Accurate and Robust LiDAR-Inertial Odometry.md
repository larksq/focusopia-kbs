---
doc_type: source
venue: ICRA 2026
paper_index: 146
---

# 0146. SE(3)-LIO: Smooth IMU Propagation with Jointly Distributed Poses on SE(3) Manifold for Accurate and Robust LiDAR-Inertial Odometry

## Provenance

- arXiv: http://arxiv.org/abs/2603.16118v1
- PDF: https://arxiv.org/pdf/2603.16118v1
- Authors: Gunhee Shin, Seungjae Lee, Jei Kong, Youngwoo Seo, Hyun Myung
- Local PDF: not downloaded

## Linked summary

- [[summaries/0146 - SE(3)-LIO - Smooth IMU Propagation with Jointly Distributed Poses on SE(3) Manifold for Accurate and Robust LiDAR-Inertial Odometry]]

## Concepts

- [[concepts/inertial-measurement-unit|Inertial Measurement Unit]]
- [[concepts/inertial-measurement-unit-imu|Inertial Measurement Unit Imu]]
- [[concepts/inertial-odometry|Inertial Odometry]]
- [[concepts/measurement-unit-imu|Measurement Unit Imu]]

## Abstract

In estimating odometry accurately, an inertial measurement unit (IMU) is widely used owing to its
high-rate measurements, which can be utilized to obtain motion information through IMU propagation.
In this paper, we address the limitations of existing IMU propagation methods in terms of motion
prediction and motion compensation. In motion prediction, the existing methods typically represent a
6-DoF pose by separating rotation and translation and propagate them on their respective manifold,
so that the rotational variation is not effectively incorporated into translation propagation.
During motion compensation, the relative transformation between predicted poses is used to
compensate motion-induced distortion in other measurements, while inherent errors in the predicted
poses introduce uncertainty in the relative transformation. To tackle these challenges, we represent
and propagate the pose on SE(3) manifold, where propagated translation properly accounts for
rotational variation. Furthermore, we precisely characterize the relative transformation uncertainty
by considering the correlation between predicted poses, and incorporate this uncertainty into the
measurement noise during motion compensation. To this end, we propose a LiDAR-inertial odometry
(LIO), referred to as SE(3)-LIO, that integrates the proposed IMU propagation and uncertainty-aware
motion compensation (UAMC). We validate the effectiveness of SE(3)-LIO on diverse datasets. Our
source code and additional material are available at: https://se3-lio.github.io/.

