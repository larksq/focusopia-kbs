---
doc_type: source
venue: ICRA 2026
paper_index: 910
---

# 0910. GGD-SLAM: Monocular 3DGS SLAM Powered by Generalizable Motion Model for Dynamic Environments

## Provenance

- arXiv: http://arxiv.org/abs/2604.12837v1
- PDF: https://arxiv.org/pdf/2604.12837v1
- Authors: Yi Liu, Haoxuan Xu, Hongbo Duan, Keyu Fan, Zhengyang Zhang, Peiyu Zhuang, Pengting Luo, Houde Liu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0910 - GGD-SLAM - Monocular 3DGS SLAM Powered by Generalizable Motion Model for Dynamic Environments]]

## Concepts

- [[concepts/dynamic-environments|Dynamic Environments]]
- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Abstract

Visual SLAM algorithms achieve significant improvements through the exploration of 3D Gaussian
Splatting (3DGS) representations, particularly in generating high-fidelity dense maps. However, they
depend on a static environment assumption and experience significant performance degradation in
dynamic environments. This paper presents GGD-SLAM, a framework that employs a generalizable motion
model to address the challenges of localization and dense mapping in dynamic environments - without
predefined semantic annotations or depth input. Specifically, the proposed system employs a
First-In-First-Out (FIFO) queue to manage incoming frames, facilitating dynamic semantic feature
extraction through a sequential attention mechanism. This is integrated with a dynamic feature
enhancer to separate static and dynamic components. Additionally, to minimize dynamic distractors'
impact on the static components, we devise a method to fill occluded areas via static information
sampling and design a distractor-adaptive Structure Similarity Index Measure (SSIM) loss tailored
for dynamic environments, significantly enhancing the system's resilience. Experiments conducted on
real-world dynamic datasets demonstrate that the proposed system achieves state-of-the-art
performance in camera pose estimation and dense reconstruction in dynamic scenes.

