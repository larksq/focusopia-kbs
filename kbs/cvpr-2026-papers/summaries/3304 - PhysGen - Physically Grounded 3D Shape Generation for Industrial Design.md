---
doc_type: short
full_text: sources/3304 - PhysGen - Physically Grounded 3D Shape Generation for Industrial Design.md
---

# 3304. PhysGen: Physically Grounded 3D Shape Generation for Industrial Design

**Source type:** CVPR 2026 accepted paper
**Paper title:** PhysGen: Physically Grounded 3D Shape Generation for Industrial Design
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/You_PhysGen_Physically_Grounded_3D_Shape_Generation_for_Industrial_Design_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/You_PhysGen_Physically_Grounded_3D_Shape_Generation_for_Industrial_Design_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing generative models for 3D shapes can synthesize high-fidelity and visually plausible shapes.
For certain classes of shapes that have undergone an engineering design process, the realism of the
shape is tightly coupled with the underlying physical properties, e.g., aerodynamic efficiency for
automobiles. Since existing methods lack knowledge of such physics, they are unable to use this
knowledge to enhance the realism of shape generation. Motivated by this, we propose a unified
physics-based 3D shape generation pipeline, with a focus on industrial design applications.
Specifically, we introduce a new flow matching model with explicit physical guidance, consisting of
an alternating update process. We iteratively perform a velocity-based update and a physics-based
refinement, progressively adjusting the latent code to align with the desired 3D shapes and physical
properties. We further strengthen physical validity by incorporating a physics-aware regularization
term into the velocity-based update step. To support such physics-guided updates, we build a
shape-and-physics variational autoencoder (SP-VAE) that jointly encodes shape and physics
information into a unified latent space. The experiments on three benchmarks show that this
synergistic formulation improves shape realism beyond mere visual plausibility. Our code and model
weights are available at https://github.com/kasvii/PhysGen.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3304 - PhysGen - Physically Grounded 3D Shape Generation for Industrial Design]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: You, Yingxuan, Zhao, Chen, Zhang, Hantao, Xu, Ming, Fua, Pascal

