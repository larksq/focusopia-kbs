---
doc_type: short
full_text: sources/1175 - Seele - A Unified Acceleration Framework for Real-Time Gaussian Splatting on Mobile Devices.md
---

# 1175. Seele: A Unified Acceleration Framework for Real-Time Gaussian Splatting on Mobile Devices

**Source type:** CVPR 2026 accepted paper
**Paper title:** Seele: A Unified Acceleration Framework for Real-Time Gaussian Splatting on Mobile Devices
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_Seele_A_Unified_Acceleration_Framework_for_Real-Time_Gaussian_Splatting_on_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Seele_A_Unified_Acceleration_Framework_for_Real-Time_Gaussian_Splatting_on_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting (3DGS) has become a crucial rendering technique for many real-time
applications. How- ever, the limited hardware resources on today's mobile platforms hinder these
applications, as they struggle to achieve real-time performance. In this paper, we propose SEELE, a
general framework designed to accelerate the 3DGS pipeline for resource-constrained mobile devices.
Specifically, we propose two GPU-oriented techniques: hybrid preprocessing and contribution-aware
rasterization. Hybrid preprocessing alleviates the GPU compute and memory pressure by reducing the
number of irrelevant Gaussians during rendering. The key is to combine our view-dependent scene
representation with online filtering. Meanwhile, contribution-aware rasterization improves the GPU
utilization at the rasterization stage by prioritizing Gaussians with high contributions while
reducing computations for those with low contributions. Both techniques can be seamlessly integrated
into existing 3DGS pipelines with minimal fine-tuning. Collectively, our framework achieves up to
6.3x speedup and 39.1% model reduction while achieving superior rendering quality compared to
existing methods. Our codes will be released upon publication.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/1175 - Seele - A Unified Acceleration Framework for Real-Time Gaussian Splatting on Mobile Devices]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, He, Huang, Xiaotong, Liu, Zihan, Lin, Weikai, Liu, Xiaohong, He, Zhezhi, Leng, Jingwen, Guo, Minyi, Feng, Yu

