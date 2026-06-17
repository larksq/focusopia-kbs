---
doc_type: source
venue: ICRA 2026
paper_index: 822
---

# 0822. D-LIO: 6DoF Direct LiDAR-Inertial Odometry Based on Simultaneous Truncated Distance Field Mapping

## Provenance

- arXiv: http://arxiv.org/abs/2505.16726v3
- PDF: https://arxiv.org/pdf/2505.16726v3
- Authors: Lucia Coto-Elena, J. E. Maese, L. Merino, F. Caballero
- Local PDF: not downloaded

## Linked summary

- [[summaries/0822 - D-LIO - 6DoF Direct LiDAR-Inertial Odometry Based on Simultaneous Truncated Distance Field Mapping]]

## Concepts

- [[concepts/inertial-odometry|Inertial Odometry]]
- [[concepts/point-cloud|Point Cloud]]
- [[concepts/simultaneous-localization-mapping|Simultaneous Localization Mapping]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Abstract

This paper presents a new approach for 6DoF Direct LiDAR-Inertial Odometry (D-LIO) based on the
simultaneous mapping of truncated distance fields on CPU. Such continuous representation (in the
vicinity of the points) enables working with raw 3D LiDAR data online, avoiding the need of LiDAR
feature selection and tracking, simplifying the odometry pipeline and easily generalizing to many
scenarios. The method is based on the proposed Fast Truncated Distance Field (Fast-TDF) method as a
convenient tool to represent the environment. Such representation enables i) solving the LiDAR
point-cloud registration as a nonlinear optimization process without the need of selecting/tracking
LiDAR features in the input data, ii) simultaneously producing an accurate truncated distance field
map of the environment, and iii) updating such map at constant time independently of its size. The
approach is tested using open datasets, aerial and ground. It is also benchmarked against other
state-of-the-art odometry approaches, demonstrating the same or better level of accuracy with the
added value of an online-generated TDF representation of the environment, that can be used for other
robotics tasks as planning or collision avoidance. The source code is publicly available at
https://anonymous.4open.science/r/D-LIO

