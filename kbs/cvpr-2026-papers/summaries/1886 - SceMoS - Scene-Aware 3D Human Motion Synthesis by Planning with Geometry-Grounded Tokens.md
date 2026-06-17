---
doc_type: short
full_text: sources/1886 - SceMoS - Scene-Aware 3D Human Motion Synthesis by Planning with Geometry-Grounded Tokens.md
---

# 1886. SceMoS: Scene-Aware 3D Human Motion Synthesis by Planning with Geometry-Grounded Tokens

**Source type:** CVPR 2026 accepted paper
**Paper title:** SceMoS: Scene-Aware 3D Human Motion Synthesis by Planning with Geometry-Grounded Tokens
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ghosh_SceMoS_Scene-Aware_3D_Human_Motion_Synthesis_by_Planning_with_Geometry-Grounded_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ghosh_SceMoS_Scene-Aware_3D_Human_Motion_Synthesis_by_Planning_with_Geometry-Grounded_CVPR_2026_paper.pdf

## Abstract-backed summary

Synthesizing text-driven 3D human motion within realistic scenes requires learning both semantic
intent ("walk to the couch") and physical feasibility (e.g., avoiding collisions). Current methods
use generative frameworks that simultaneously learn high-level planning and low-level contact
reasoning, and rely on computationally expensive 3D scene data such as point clouds or voxel
occupancy grids. We propose SceMoS, a scene-aware motion synthesis framework that shows that
structured 2D scene representations can serve as a powerful alternative to full 3D supervision in
physically grounded motion synthesis. SceMoS disentangles global planning from local execution using
lightweight 2D cues and relying on (1) a text-conditioned autoregressive global motion planner that
operates on a bird's-eye-view (BEV) image rendered from an elevated corner of the scene, encoded
with DINOv2 features, as the scene representation, and (2) a geometry-grounded motion tokenizer
trained via a conditional VQ-VAE, that uses 2D local scene heightmap, thus embedding surface physics
directly into a discrete vocabulary. This 2D factorization reaches an efficiency-fidelity trade-off:
BEV semantics capture spatial layout and affordance for global reasoning, while local heightmaps
enforce fine-grained physical adherence without full 3D volumetric reasoning. SceMoS achieves
state-of-the-art motion realism and contact accuracy on the TRUMANS benchmark, reducing the number
of trainable parameters for scene encoding by over 50%, showing that 2D scene cues can effectively
ground 3D human-scene interaction. Project URL: https://anindita127.github.io/SceMoS.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/motion-planning|Motion Planning]]

## Source note

- [[sources/1886 - SceMoS - Scene-Aware 3D Human Motion Synthesis by Planning with Geometry-Grounded Tokens]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ghosh, Anindita, Golyanik, Vladislav, Komura, Taku, Slusallek, Philipp, Theobalt, Christian, Dabral, Rishabh

