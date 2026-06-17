---
doc_type: short
full_text: sources/0902 - Nighttime Autonomous Driving Scene Reconstruction with Physically-Based Gaussian Splatting.md
---

# 0902. Nighttime Autonomous Driving Scene Reconstruction with Physically-Based Gaussian Splatting

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Nighttime Autonomous Driving Scene Reconstruction with Physically-Based Gaussian Splatting
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.13549v1
- PDF: https://arxiv.org/pdf/2602.13549v1

## Abstract-backed summary

This paper focuses on scene reconstruction under nighttime conditions in autonomous driving
simulation. Recent methods based on Neural Radiance Fields (NeRFs) and 3D Gaussian Splatting (3DGS)
have achieved photorealistic modeling in autonomous driving scene reconstruction, but they primarily
focus on normal-light conditions. Low-light driving scenes are more challenging to model due to
their complex lighting and appearance conditions, which often causes performance degradation of
existing methods. To address this problem, this work presents a novel approach that integrates
physically based rendering into 3DGS to enhance nighttime scene reconstruction for autonomous
driving. Specifically, our approach integrates physically based rendering into composite scene
Gaussian representations and jointly optimizes Bidirectional Reflectance Distribution Function
(BRDF) based material properties. We explicitly model diffuse components through a global
illumination module and specular components by anisotropic spherical Gaussians. As a result, our
approach improves reconstruction quality for outdoor nighttime driving scenes, while maintaining
real-time rendering. Extensive experiments across diverse nighttime scenarios on two real-world
autonomous driving datasets, including nuScenes and Waymo, demonstrate that our approach outperforms
the state-of-the-art methods both quantitatively and qualitatively.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]

## Source note

- [[sources/0902 - Nighttime Autonomous Driving Scene Reconstruction with Physically-Based Gaussian Splatting]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Tae-Kyeong Kim, Xingxin Chen, Guile Wu, Chengjie Huang, Dongfeng Bai, Bingbing Liu

