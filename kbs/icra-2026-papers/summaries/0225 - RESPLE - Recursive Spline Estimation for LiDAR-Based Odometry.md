---
doc_type: short
full_text: sources/0225 - RESPLE - Recursive Spline Estimation for LiDAR-Based Odometry.md
---

# 0225. RESPLE: Recursive Spline Estimation for LiDAR-Based Odometry

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** RESPLE: Recursive Spline Estimation for LiDAR-Based Odometry
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2504.11580v3
- PDF: https://arxiv.org/pdf/2504.11580v3

## Abstract-backed summary

We present a novel recursive Bayesian estimation framework using B-splines for continuous-time 6-DoF
dynamic motion estimation. The state vector consists of a recurrent set of position control points
and orientation control point increments, enabling efficient estimation via a modified iterated
extended Kalman filter without involving error-state formulations. The resulting recursive spline
estimator (RESPLE) is further leveraged to develop a versatile suite of direct LiDAR-based odometry
solutions, supporting the integration of one or multiple LiDARs and an IMU. We conduct extensive
real-world evaluations using public datasets and our own experiments, covering diverse sensor
setups, platforms, and environments. Compared to existing systems, RESPLE achieves comparable or
superior estimation accuracy and robustness, while attaining real-time efficiency. Our results and
analysis demonstrate RESPLE's strength in handling highly dynamic motions and complex scenes within
a lightweight and flexible design, showing strong potential as a universal framework for
multi-sensor motion estimation. We release the source code and experimental datasets at
https://github.com/ASIG-X/RESPLE .

## Key concepts

- [[concepts/highly-dynamic|Highly Dynamic]]
- [[concepts/inertial-odometry|Inertial Odometry]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/state-estimation|State Estimation]]

## Source note

- [[sources/0225 - RESPLE - Recursive Spline Estimation for LiDAR-Based Odometry]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ziyu Cao, William Talbot, Kailai Li

