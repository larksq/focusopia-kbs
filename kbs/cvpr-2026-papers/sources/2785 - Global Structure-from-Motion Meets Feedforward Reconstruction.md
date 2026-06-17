---
doc_type: source
venue: CVPR 2026
paper_index: 2785
---

# 2785. Global Structure-from-Motion Meets Feedforward Reconstruction

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pan_Global_Structure-from-Motion_Meets_Feedforward_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pan_Global_Structure-from-Motion_Meets_Feedforward_Reconstruction_CVPR_2026_paper.pdf
- Authors: Pan, Linfei, Schönberger, Johannes, Pollefeys, Marc
- Local PDF: not downloaded

## Linked summary

- [[summaries/2785 - Global Structure-from-Motion Meets Feedforward Reconstruction]]

## Concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Abstract

Structure-from-Motion -- the process of simultaneously estimating camera poses and 3D scene
structure from a collection of images -- remains a central challenge in computer vision, with many
open problems yet to be solved. Recent advances in feedforward 3D reconstruction have made
significant strides in overcoming persistent failure cases of classical SfM methods, particularly in
scenarios characterized by low texture, limited overlap, and symmetries. However, while feedforward
approaches excel in these challenging conditions, they often face limitations regarding scalability,
accuracy, or robustness, and typically fall short of classical methods in standard reconstruction
settings. In this work, we systematically analyze these limitations and propose a new
Structure-from-Motion pipeline by combining the respective strengths of classical and feedforward
methods. Extensive experiments across multiple datasets show the benefits of our approach, achieving
state-of-the-art results across a wide range of scenarios. We share our system as an open-source
implementation at https://github.com/colmap/gluemap.

