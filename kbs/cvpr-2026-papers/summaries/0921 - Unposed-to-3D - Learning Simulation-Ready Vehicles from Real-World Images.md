---
doc_type: short
full_text: sources/0921 - Unposed-to-3D - Learning Simulation-Ready Vehicles from Real-World Images.md
---

# 0921. Unposed-to-3D: Learning Simulation-Ready Vehicles from Real-World Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unposed-to-3D: Learning Simulation-Ready Vehicles from Real-World Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Unposed-to-3D_Learning_Simulation-Ready_Vehicles_from_Real-World_Images_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Unposed-to-3D_Learning_Simulation-Ready_Vehicles_from_Real-World_Images_CVPR_2026_paper.pdf

## Abstract-backed summary

Creating realistic and simulation-ready 3D assets is crucial for autonomous driving research and
virtual environment construction. However, existing 3D vehicle generation methods are often trained
on synthetic data with significant domain gaps from real-world distributions. The generated models
often exhibit arbitrary poses and undefined scales, resulting in poor visual consistency when
integrated into driving scenes. In this paper, we present Unposed-to-3D, a novel framework that
learns to reconstruct 3D vehicles from real-world driving images using image-only supervision. Our
approach consists of two stages. In the first stage, we train an image-to-3D reconstruction network
using posed images with known camera parameters. In the second stage, we remove camera supervision
and use a camera prediction head that directly estimates the camera parameters from unposed images.
The predicted pose is then used for differentiable rendering to provide self-supervised photometric
feedback, enabling the model to learn 3D geometry purely from unposed images. To ensure simulation
readiness, we further introduce a scale-aware module to predict real-world size information, and a
harmonization module that adapts the generated vehicles to the target driving scene with consistent
lighting and appearance. Extensive experiments demonstrate that Unposed-to-3D effectively
reconstructs realistic, pose-consistent, and harmonized 3D vehicle models from real-world images,
providing a scalable path toward creating high-quality assets for driving scene simulation and
digital twin environments.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/0921 - Unposed-to-3D - Learning Simulation-Ready Vehicles from Real-World Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Hongyuan, Zou, Bochao, Liu, Qiankun, Yu, Haochen, Mei, Qi, Jiang, Jianfei, Liu, Chen, Bi, Cheng, Wang, Zhao, Zhang, Xueyang, Zhan, Yifei, Chen, Jiansheng, Ma, Huimin

