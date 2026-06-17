---
doc_type: source
venue: ICRA 2026
paper_index: 1091
---

# 1091. MATrack: Efficient Multiscale Adaptive Tracker for Real-Time Nighttime UAV Operations

## Provenance

- arXiv: http://arxiv.org/abs/2510.21586v1
- PDF: https://arxiv.org/pdf/2510.21586v1
- Authors: Xuzhao Li, Xuchen Li, Shiyu Hu
- Local PDF: not downloaded

## Linked summary

- [[summaries/1091 - MATrack - Efficient Multiscale Adaptive Tracker for Real-Time Nighttime UAV Operations]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/low-light|Low Light]]
- [[concepts/significant-challenges|Significant Challenges]]

## Abstract

Nighttime UAV tracking faces significant challenges in real-world robotics operations. Low-light
conditions not only limit visual perception capabilities, but cluttered backgrounds and frequent
viewpoint changes also cause existing trackers to drift or fail during deployment. To address these
difficulties, researchers have proposed solutions based on low-light enhancement and domain
adaptation. However, these methods still have notable shortcomings in actual UAV systems: low-light
enhancement often introduces visual artifacts, domain adaptation methods are computationally
expensive and existing lightweight designs struggle to fully leverage dynamic object information.
Based on an in-depth analysis of these key issues, we propose MATrack-a multiscale adaptive system
designed specifically for nighttime UAV tracking. MATrack tackles the main technical challenges of
nighttime tracking through the collaborative work of three core modules: Multiscale Hierarchy Blende
(MHB) enhances feature consistency between static and dynamic templates. Adaptive Key Token Gate
accurately identifies object information within complex backgrounds. Nighttime Template Calibrator
(NTC) ensures stable tracking performance over long sequences. Extensive experiments show that
MATrack achieves a significant performance improvement. On the UAVDark135 benchmark, its precision,
normalized precision and AUC surpass state-of-the-art (SOTA) methods by 5.9%, 5.4% and 4.2%
respectively, while maintaining a real-time processing speed of 81 FPS. Further tests on a
real-world UAV platform validate the system's reliability, demonstrating that MATrack can provide
stable and effective nighttime UAV tracking support for critical robotics applications such as
nighttime search and rescue and border patrol.

