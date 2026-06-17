---
doc_type: source
venue: CVPR 2026
paper_index: 2738
---

# 2738. Affostruction: 3D Affordance Grounding with Generative Reconstruction

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_Affostruction_3D_Affordance_Grounding_with_Generative_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_Affostruction_3D_Affordance_Grounding_with_Generative_Reconstruction_CVPR_2026_paper.pdf
- Authors: Park, Chunghyun, Lee, Seunghyeon, Cho, Minsu
- Local PDF: not downloaded

## Linked summary

- [[summaries/2738 - Affostruction - 3D Affordance Grounding with Generative Reconstruction]]

## Concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/affordance-grounding|Affordance Grounding]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Abstract

This paper addresses the problem of affordance grounding from RGBD images of an object, which aims
to localize surface regions corresponding to a text query that describes an action on the object.
While existing methods predict affordance regions only on visible surfaces, we propose
Affostruction, a generative framework that reconstructs complete object geometry from partial RGBD
observations and grounds affordances on the full shape including unobserved regions. Our approach
introduces sparse voxel fusion of multi-view features for constant-complexity generative
reconstruction, a flow-based formulation that captures the inherent ambiguity of affordance
distributions, and an active view selection strategy guided by predicted affordances. Affostruction
outperforms existing methods by large margins on challenging benchmarks, achieving 19.1 aIoU on
affordance grounding and 32.67 IoU for 3D reconstruction.

