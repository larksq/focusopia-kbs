---
doc_type: source
venue: ICRA 2026
paper_index: 941
---

# 0941. Supervisory Measurement-Guided Noise Covariance Estimation

## Provenance

- arXiv: http://arxiv.org/abs/2510.24508v2
- PDF: https://arxiv.org/pdf/2510.24508v2
- Authors: Haoying Li, Yifan Peng, Xinghan Li, Junfeng Wu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0941 - Supervisory Measurement-Guided Noise Covariance Estimation]]

## Concepts

- [[concepts/address-this|Address This]]
- [[concepts/inertial-measurement|Inertial Measurement]]
- [[concepts/inertial-measurement-unit|Inertial Measurement Unit]]
- [[concepts/state-estimation|State Estimation]]

## Abstract

Reliable state estimation hinges on accurate specification of sensor noise covariances, which weigh
heterogeneous measurements. In practice, these covariances are difficult to identify due to
environmental variability, front-end preprocessing, and other reasons. We address this by
formulating noise covariance estimation as a bilevel optimization that, from a Bayesian perspective,
factorizes the joint likelihood of so-called odometry and supervisory measurements, thereby
balancing information utilization with computational efficiency. The factorization converts the
nested Bayesian dependency into a chain structure, enabling efficient parallel computation: at the
lower level, an invariant extended Kalman filter with state augmentation estimates trajectories,
while a derivative filter computes analytical gradients in parallel for upper-level gradient
updates. The upper level refines the covariance to guide the lower-level estimation. Experiments on
synthetic and real-world datasets show that our method achieves higher efficiency over existing
baselines.

