---
doc_type: short
full_text: sources/0412 - KISS-IMU - Self-Supervised Inertial Odometry with Motion-Balanced Learning and Uncertainty-Aware Inference.md
---

# 0412. KISS-IMU: Self-Supervised Inertial Odometry with Motion-Balanced Learning and Uncertainty-Aware Inference

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** KISS-IMU: Self-Supervised Inertial Odometry with Motion-Balanced Learning and Uncertainty-Aware Inference
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.06205v1
- PDF: https://arxiv.org/pdf/2603.06205v1

## Abstract-backed summary

Inertial measurement units (IMUs), which provide high-frequency linear acceleration and angular
velocity measurements, serve as fundamental sensing modalities in robotic systems. Recent advances
in deep neural networks have led to remarkable progress in inertial odometry. However, the heavy
reliance on ground truth data during training fundamentally limits scalability and generalization to
unseen and diverse environments. We propose KISS-IMU, a novel self-supervised inertial odometry
framework that eliminates ground truth dependency by leveraging simple LiDAR-based ICP registration
and pose graph optimization as a supervisory signal. Our approach embodies two key principles:
keeping the IMU stable through motion-aware balanced training and keeping the IMU strong through
uncertainty-driven adaptive weighting during inference. To evaluate performance across diverse
motion patterns and scenarios, we conducted comprehensive experiments on various real-world
platforms, including quadruped robots. Importantly, we train only the IMU network in a
self-supervised manner, with LiDAR serving solely as a lightweight supervisory signal rather than
requiring additional learnable processes. This design enables the framework to ensure robustness
without relying on joint multi-modal learning or ground truth supervision. The supplementary
materials are available at https://sparolab.github.io/research/kiss_imu.

## Key concepts

- [[concepts/aware-motion|Aware Motion]]
- [[concepts/inertial-measurement|Inertial Measurement]]
- [[concepts/inertial-measurement-unit-imu|Inertial Measurement Unit Imu]]
- [[concepts/inertial-odometry|Inertial Odometry]]

## Source note

- [[sources/0412 - KISS-IMU - Self-Supervised Inertial Odometry with Motion-Balanced Learning and Uncertainty-Aware Inference]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jiwon Choi, Hogyun Kim, Geonmo Yang, Juhui Lee, Younggun Cho

