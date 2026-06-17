---
doc_type: short
full_text: sources/3949 - ReWeaver - Towards Simulation-Ready and Topology-Accurate Garment Reconstruction.md
---

# 3949. ReWeaver: Towards Simulation-Ready and Topology-Accurate Garment Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** ReWeaver: Towards Simulation-Ready and Topology-Accurate Garment Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_ReWeaver_Towards_Simulation-Ready_and_Topology-Accurate_Garment_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_ReWeaver_Towards_Simulation-Ready_and_Topology-Accurate_Garment_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

High-quality 3D garment reconstruction plays a crucial role in mitigating the sim-to-real gap in
applications such as digital avatars, virtual try-on and robotic manipulation. However, existing
garment reconstruction methods typically rely on unstructured representations, such as 3D Gaussian
Splats, struggling to provide accurate reconstructions of garment topology and sewing structures. As
a result, the reconstructed outputs are often unsuitable for high-fidelity physical simulation. We
propose ReWeaver, a novel framework for topology-accurate 3D garment and sewing pattern
reconstruction from sparse multi-view RGB images. Given as few as four input views, ReWeaver
predicts seams and panels as well as their connectivities in both the 2D UV space and the 3D space.
The predicted seams and panels align precisely with the multi-view images, yielding structured 2D-3D
garment representations suitable for 3D perception, high-fidelity physical simulation, and robotic
manipulation.To enable effective training, we construct a large-scale dataset GCD-TS, comprising
multi-view RGB images, 3D garment geometries, textured human body meshes and annotated sewing
patterns. The dataset contains over 100,000 synthetic samples covering a wide range of complex
geometries and topologies. Extensive experiments show that ReWeaver consistently outperforms
existing methods in terms of topology accuracy, geometry alignment and seam-panel consistency. Code
and data will be available at the project sii-liming.github.io/ReWeaver.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/virtual-try-on|Virtual Try-On]]

## Source note

- [[sources/3949 - ReWeaver - Towards Simulation-Ready and Topology-Accurate Garment Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Ming, Shan, Hui, Zheng, Kai, Shen, Chentao, Liu, Siyu, Fu, Yanwei, Chen, Zhen, Huang, Xiangru

