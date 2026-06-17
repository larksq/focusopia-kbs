---
doc_type: short
full_text: sources/0146 - SE(3)-LIO - Smooth IMU Propagation with Jointly Distributed Poses on SE(3) Manifold for Accurate and Robust LiDAR-Inertial Odometry.md
---

# 0146. SE(3)-LIO: Smooth IMU Propagation with Jointly Distributed Poses on SE(3) Manifold for Accurate and Robust LiDAR-Inertial Odometry

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SE(3)-LIO: Smooth IMU Propagation with Jointly Distributed Poses on SE(3) Manifold for Accurate and Robust LiDAR-Inertial Odometry
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.16118v1
- PDF: https://arxiv.org/pdf/2603.16118v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/inertial-measurement-unit|Inertial Measurement Unit]]
- [[concepts/inertial-measurement-unit-imu|Inertial Measurement Unit Imu]]
- [[concepts/inertial-odometry|Inertial Odometry]]
- [[concepts/measurement-unit-imu|Measurement Unit Imu]]

## Source note

- [[sources/0146 - SE(3)-LIO - Smooth IMU Propagation with Jointly Distributed Poses on SE(3) Manifold for Accurate and Robust LiDAR-Inertial Odometry]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Gunhee Shin, Seungjae Lee, Jei Kong, Youngwoo Seo, Hyun Myung

