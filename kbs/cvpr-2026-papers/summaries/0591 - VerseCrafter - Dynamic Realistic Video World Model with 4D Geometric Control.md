---
doc_type: short
full_text: sources/0591 - VerseCrafter - Dynamic Realistic Video World Model with 4D Geometric Control.md
---

# 0591. VerseCrafter: Dynamic Realistic Video World Model with 4D Geometric Control

**Source type:** CVPR 2026 accepted paper
**Paper title:** VerseCrafter: Dynamic Realistic Video World Model with 4D Geometric Control
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_VerseCrafter_Dynamic_Realistic_Video_World_Model_with_4D_Geometric_Control_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_VerseCrafter_Dynamic_Realistic_Video_World_Model_with_4D_Geometric_Control_CVPR_2026_paper.pdf

## Abstract-backed summary

Video world models aim to simulate dynamic, real-world environments, yet existing methods struggle
to provide unified and precise control over camera and multi-object motion, as videos inherently
capture dynamics in the projected 2D image plane. To bridge this gap, we introduce VerseCrafter, a
geometry-driven video world model that generates dynamic, realistic videos from a unified 4D
geometric world state. Our approach is centered on a novel 4D Geometric Control representation,
which encodes the world state as a static background point cloud and per-object 3D Gaussian
trajectories. This representation captures each object's motion path and probabilistic 3D occupancy
over time, providing a flexible, category-agnostic alternative to rigid bounding boxes and
parametric models. We render 4D Geometric Control into 4D control maps for a pretrained video
diffusion model, enabling high-fidelity, view-consistent video generation that faithfully follows
the specified dynamics. To enable training at scale, we develop an automatic data engine and
construct VerseControl4D, a real-world dataset of 35K training samples with automatically derived
prompts and rendered 4D control maps. Extensive experiments show that VerseCrafter achieves superior
visual quality and more accurate control over camera and multi-object motion than prior methods.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/0591 - VerseCrafter - Dynamic Realistic Video World Model with 4D Geometric Control]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Sixiao, Yin, Minghao, Hu, Wenbo, Li, Xiaoyu, Shan, Ying, Fu, Yanwei

