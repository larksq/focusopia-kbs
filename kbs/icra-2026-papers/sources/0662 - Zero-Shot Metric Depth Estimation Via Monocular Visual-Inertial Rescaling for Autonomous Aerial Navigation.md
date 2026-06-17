---
doc_type: source
venue: ICRA 2026
paper_index: 662
---

# 0662. Zero-Shot Metric Depth Estimation Via Monocular Visual-Inertial Rescaling for Autonomous Aerial Navigation

## Provenance

- arXiv: http://arxiv.org/abs/2509.08159v1
- PDF: https://arxiv.org/pdf/2509.08159v1
- Authors: Steven Yang, Xiaoyu Tian, Kshitij Goel, Wennie Tabib
- Local PDF: not downloaded

## Linked summary

- [[summaries/0662 - Zero-Shot Metric Depth Estimation Via Monocular Visual-Inertial Rescaling for Autonomous Aerial Navigation]]

## Concepts

- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/inertial-measurement-unit|Inertial Measurement Unit]]
- [[concepts/inertial-measurement-unit-imu|Inertial Measurement Unit Imu]]
- [[concepts/zero-shot|Zero Shot]]

## Abstract

This paper presents a methodology to predict metric depth from monocular RGB images and an inertial
measurement unit (IMU). To enable collision avoidance during autonomous flight, prior works either
leverage heavy sensors (e.g., LiDARs or stereo cameras) or data-intensive and domain-specific
fine-tuning of monocular metric depth estimation methods. In contrast, we propose several
lightweight zero-shot rescaling strategies to obtain metric depth from relative depth estimates via
the sparse 3D feature map created using a visual-inertial navigation system. These strategies are
compared for their accuracy in diverse simulation environments. The best performing approach, which
leverages monotonic spline fitting, is deployed in the real-world on a compute-constrained
quadrotor. We obtain on-board metric depth estimates at 15 Hz and demonstrate successful collision
avoidance after integrating the proposed method with a motion primitives-based planner.

