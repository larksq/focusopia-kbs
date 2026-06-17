---
doc_type: short
full_text: sources/0023 - Semantic-LiDAR-Inertial-Wheel Odometry Fusion for Robust Localization in Large-Scale Dynamic Environments.md
---

# 0023. Semantic-LiDAR-Inertial-Wheel Odometry Fusion for Robust Localization in Large-Scale Dynamic Environments

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Semantic-LiDAR-Inertial-Wheel Odometry Fusion for Robust Localization in Large-Scale Dynamic Environments
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.14999v1
- PDF: https://arxiv.org/pdf/2509.14999v1

## Abstract-backed summary

Reliable, drift-free global localization presents significant challenges yet remains crucial for
autonomous navigation in large-scale dynamic environments. In this paper, we introduce a
tightly-coupled Semantic-LiDAR-Inertial-Wheel Odometry fusion framework, which is specifically
designed to provide high-precision state estimation and robust localization in large-scale dynamic
environments. Our framework leverages an efficient semantic-voxel map representation and employs an
improved scan matching algorithm, which utilizes global semantic information to significantly reduce
long-term trajectory drift. Furthermore, it seamlessly fuses data from LiDAR, IMU, and wheel
odometry using a tightly-coupled multi-sensor fusion Iterative Error-State Kalman Filter (iESKF).
This ensures reliable localization without experiencing abnormal drift. Moreover, to tackle the
challenges posed by terrain variations and dynamic movements, we introduce a 3D adaptive scaling
strategy that allows for flexible adjustments to wheel odometry measurement weights, thereby
enhancing localization precision. This study presents extensive real-world experiments conducted in
a one-million-square-meter automated port, encompassing 3,575 hours of operational data from 35
Intelligent Guided Vehicles (IGVs). The results consistently demonstrate that our system outperforms
state-of-the-art LiDAR-based localization methods in large-scale dynamic environments, highlighting
the framework's reliability and practical value.

## Key concepts

- [[concepts/dynamic-environments|Dynamic Environments]]
- [[concepts/inertial-measurement-unit-imu|Inertial Measurement Unit Imu]]
- [[concepts/inertial-odometry|Inertial Odometry]]
- [[concepts/semantic-information|Semantic Information]]

## Source note

- [[sources/0023 - Semantic-LiDAR-Inertial-Wheel Odometry Fusion for Robust Localization in Large-Scale Dynamic Environments]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Haoxuan Jiang, Peicong Qian, Yusen Xie, Linwei Zheng, Xiaocong Li, Ming Liu, Jun Ma

