---
doc_type: source
venue: ICRA 2026
paper_index: 942
---

# 0942. Reformulating AI-Based Multi-Object Relative State Estimation for Aleatoric Uncertainty-Based Outlier Rejection of Partial Measurements

## Provenance

- arXiv: http://arxiv.org/abs/2602.02006v1
- PDF: https://arxiv.org/pdf/2602.02006v1
- Authors: Thomas Jantos, Giulio Delama, Stephan Weiss, Jan Steinbrener
- Local PDF: not downloaded

## Linked summary

- [[summaries/0942 - Reformulating AI-Based Multi-Object Relative State Estimation for Aleatoric Uncertainty-Based Outlier Rejection of Partial Measurements]]

## Concepts

- [[concepts/mobile-robots|Mobile Robots]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/semantic-information|Semantic Information]]
- [[concepts/state-estimation|State Estimation]]

## Abstract

Precise localization with respect to a set of objects of interest enables mobile robots to perform
various tasks. With the rise of edge devices capable of deploying deep neural networks (DNNs) for
real-time inference, it stands to reason to use artificial intelligence (AI) for the extraction of
object-specific, semantic information from raw image data, such as the object class and the relative
six degrees of freedom (6-DoF) pose. However, fusing such AI-based measurements in an Extended
Kalman Filter (EKF) requires quantifying the DNNs' uncertainty and outlier rejection capabilities.
This paper presents the benefits of reformulating the measurement equation in AI-based,
object-relative state estimation. By deriving an EKF using the direct object-relative pose
measurement, we can decouple the position and rotation measurements, thus limiting the influence of
erroneous rotation measurements and allowing partial measurement rejection. Furthermore, we
investigate the performance and consistency improvements for state estimators provided by replacing
the fixed measurement covariance matrix of the 6-DoF object-relative pose measurements with the
predicted aleatoric uncertainty of the DNN.

