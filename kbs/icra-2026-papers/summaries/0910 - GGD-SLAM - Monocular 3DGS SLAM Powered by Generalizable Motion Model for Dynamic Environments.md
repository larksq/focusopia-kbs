---
doc_type: short
full_text: sources/0910 - GGD-SLAM - Monocular 3DGS SLAM Powered by Generalizable Motion Model for Dynamic Environments.md
---

# 0910. GGD-SLAM: Monocular 3DGS SLAM Powered by Generalizable Motion Model for Dynamic Environments

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** GGD-SLAM: Monocular 3DGS SLAM Powered by Generalizable Motion Model for Dynamic Environments
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.12837v1
- PDF: https://arxiv.org/pdf/2604.12837v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/dynamic-environments|Dynamic Environments]]
- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Source note

- [[sources/0910 - GGD-SLAM - Monocular 3DGS SLAM Powered by Generalizable Motion Model for Dynamic Environments]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yi Liu, Haoxuan Xu, Hongbo Duan, Keyu Fan, Zhengyang Zhang, Peiyu Zhuang, Pengting Luo, Houde Liu

