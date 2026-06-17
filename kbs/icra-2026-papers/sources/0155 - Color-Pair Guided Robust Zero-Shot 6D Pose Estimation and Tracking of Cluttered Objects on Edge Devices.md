---
doc_type: source
venue: ICRA 2026
paper_index: 155
---

# 0155. Color-Pair Guided Robust Zero-Shot 6D Pose Estimation and Tracking of Cluttered Objects on Edge Devices

## Provenance

- arXiv: http://arxiv.org/abs/2509.23647v1
- PDF: https://arxiv.org/pdf/2509.23647v1
- Authors: Xingjian Yang, Ashis G. Banerjee
- Local PDF: not downloaded

## Linked summary

- [[summaries/0155 - Color-Pair Guided Robust Zero-Shot 6D Pose Estimation and Tracking of Cluttered Objects on Edge Devices]]

## Concepts

- [[concepts/high-fidelity|High Fidelity]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/significant-challenge|Significant Challenge]]
- [[concepts/zero-shot|Zero Shot]]

## Abstract

Robust 6D pose estimation of novel objects under challenging illumination remains a significant
challenge, often requiring a trade-off between accurate initial pose estimation and efficient
real-time tracking. We present a unified framework explicitly designed for efficient execution on
edge devices, which synergizes a robust initial estimation module with a fast motion-based tracker.
The key to our approach is a shared, lighting-invariant color-pair feature representation that forms
a consistent foundation for both stages. For initial estimation, this feature facilitates robust
registration between the live RGB-D view and the object's 3D mesh. For tracking, the same feature
logic validates temporal correspondences, enabling a lightweight model to reliably regress the
object's motion. Extensive experiments on benchmark datasets demonstrate that our integrated
approach is both effective and robust, providing competitive pose estimation accuracy while
maintaining high-fidelity tracking even through abrupt pose changes.

