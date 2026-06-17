---
doc_type: short
full_text: sources/0941 - Supervisory Measurement-Guided Noise Covariance Estimation.md
---

# 0941. Supervisory Measurement-Guided Noise Covariance Estimation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Supervisory Measurement-Guided Noise Covariance Estimation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.24508v2
- PDF: https://arxiv.org/pdf/2510.24508v2

## Abstract-backed summary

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

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/inertial-measurement|Inertial Measurement]]
- [[concepts/inertial-measurement-unit|Inertial Measurement Unit]]
- [[concepts/state-estimation|State Estimation]]

## Source note

- [[sources/0941 - Supervisory Measurement-Guided Noise Covariance Estimation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Haoying Li, Yifan Peng, Xinghan Li, Junfeng Wu

