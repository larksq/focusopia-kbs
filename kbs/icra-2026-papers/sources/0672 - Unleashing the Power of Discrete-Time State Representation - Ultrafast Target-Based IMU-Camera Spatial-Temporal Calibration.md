---
doc_type: source
venue: ICRA 2026
paper_index: 672
---

# 0672. Unleashing the Power of Discrete-Time State Representation: Ultrafast Target-Based IMU-Camera Spatial-Temporal Calibration

## Provenance

- arXiv: http://arxiv.org/abs/2509.12846v2
- PDF: https://arxiv.org/pdf/2509.12846v2
- Authors: Junlin Song, Antoine Richard, Miguel Olivares-Mendez
- Local PDF: not downloaded

## Linked summary

- [[summaries/0672 - Unleashing the Power of Discrete-Time State Representation - Ultrafast Target-Based IMU-Camera Spatial-Temporal Calibration]]

## Concepts

- [[concepts/inertial-measurement-unit-imu|Inertial Measurement Unit Imu]]
- [[concepts/most-existing|Most Existing]]
- [[concepts/robot-navigation|Robot Navigation]]
- [[concepts/state-estimation|State Estimation]]

## Abstract

Visual-inertial fusion is crucial for a large amount of intelligent and autonomous applications,
such as robot navigation and augmented reality. To bootstrap and achieve optimal state estimation,
the spatial-temporal displacements between IMU and cameras must be calibrated in advance. Most
existing calibration methods adopt continuous-time state representation, more specifically the
B-spline. Despite these methods achieve precise spatial-temporal calibration, they suffer from high
computational cost caused by continuous-time state representation. To this end, we propose a novel
and extremely efficient calibration method that unleashes the power of discrete-time state
representation. Moreover, the weakness of discrete-time state representation in temporal calibration
is tackled in this paper. With the increasing production of drones, cellphones and other
visual-inertial platforms, if one million devices need calibration around the world, saving one
minute for the calibration of each device means saving 2083 work days in total. To benefit both the
research and industry communities, the open-source implementation is released at
https://github.com/JunlinSong/DT-VI-Calib.

