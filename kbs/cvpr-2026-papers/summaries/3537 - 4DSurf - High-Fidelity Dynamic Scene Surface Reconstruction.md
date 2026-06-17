---
doc_type: short
full_text: sources/3537 - 4DSurf - High-Fidelity Dynamic Scene Surface Reconstruction.md
---

# 3537. 4DSurf: High-Fidelity Dynamic Scene Surface Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** 4DSurf: High-Fidelity Dynamic Scene Surface Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_4DSurf_High-Fidelity_Dynamic_Scene_Surface_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_4DSurf_High-Fidelity_Dynamic_Scene_Surface_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper addresses the problem of dynamic scene surface reconstruction using Gaussian Splatting
(GS), aiming to recover temporally consistent geometry. While existing GS-based dynamic surface
reconstruction methods can yield superior reconstruction, they are typically limited to either a
single object or objects with only small deformations, struggling to maintain temporally consistent
surface reconstruction of large deformations over time. We propose "4DSurf", a novel and unified
framework for generic dynamic surface reconstruction that does not require specifying the number or
types of objects in the scene, can handle large surface deformations and temporal inconsistency in
reconstruction. The key innovation of our framework is the introduction of Gaussian deformations
induced Signed Distance Function Flow Regularization that constrains the motion of Gaussians to
align with the evolving surface. To handle large deformations, we introduce an Overlapping Segment
Partitioning strategy that divides the sequence into overlapping segments with small deformations
and incrementally passes geometric information across segments through the shared overlapping
timestep. Experiments on two challenging dynamic scene datasets, Hi4D and CMU Panoptic, demonstrate
that our method outperforms state-of-the-art surface reconstruction methods by 49% and 19% in
Chamfer distance, respectively, and achieves superior temporal consistency under sparse-view
settings.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/3537 - 4DSurf - High-Fidelity Dynamic Scene Surface Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Renjie, Li, Hongdong, Alvarez, Jose M., Liu, Miaomiao

