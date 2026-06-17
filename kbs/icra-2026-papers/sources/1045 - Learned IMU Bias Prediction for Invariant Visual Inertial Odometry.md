---
doc_type: source
venue: ICRA 2026
paper_index: 1045
---

# 1045. Learned IMU Bias Prediction for Invariant Visual Inertial Odometry

## Provenance

- arXiv: http://arxiv.org/abs/2505.06748v2
- PDF: https://arxiv.org/pdf/2505.06748v2
- Authors: Abdullah Altawaitan, Jason Stanley, Sambaran Ghosal, Thai Duong, Nikolay Atanasov
- Local PDF: not downloaded

## Linked summary

- [[summaries/1045 - Learned IMU Bias Prediction for Invariant Visual Inertial Odometry]]

## Concepts

- [[concepts/inertial-measurement-unit|Inertial Measurement Unit]]
- [[concepts/inertial-measurement-unit-imu|Inertial Measurement Unit Imu]]
- [[concepts/inertial-odometry|Inertial Odometry]]
- [[concepts/measurement-unit-imu|Measurement Unit Imu]]

## Abstract

Autonomous mobile robots operating in novel environments depend critically on accurate state
estimation, often utilizing visual and inertial measurements. Recent work has shown that an
invariant formulation of the extended Kalman filter improves the convergence and robustness of
visual-inertial odometry by utilizing the Lie group structure of a robot's position, velocity, and
orientation states. However, inertial sensors also require measurement bias estimation, yet
introducing the bias in the filter state breaks the Lie group symmetry. In this paper, we design a
neural network to predict the bias of an inertial measurement unit (IMU) from a sequence of previous
IMU measurements. This allows us to use an invariant filter for visual inertial odometry, relying on
the learned bias prediction rather than introducing the bias in the filter state. We demonstrate
that an invariant multi-state constraint Kalman filter (MSCKF) with learned bias predictions
achieves robust visual-inertial odometry in real experiments, even when visual information is
unavailable for extended periods and the system needs to rely solely on IMU measurements.

