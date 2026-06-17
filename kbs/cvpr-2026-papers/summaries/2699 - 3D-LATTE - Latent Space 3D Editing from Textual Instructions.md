---
doc_type: short
full_text: sources/2699 - 3D-LATTE - Latent Space 3D Editing from Textual Instructions.md
---

# 2699. 3D-LATTE: Latent Space 3D Editing from Textual Instructions

**Source type:** CVPR 2026 accepted paper
**Paper title:** 3D-LATTE: Latent Space 3D Editing from Textual Instructions
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Parelli_3D-LATTE_Latent_Space_3D_Editing_from_Textual_Instructions_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Parelli_3D-LATTE_Latent_Space_3D_Editing_from_Textual_Instructions_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite the recent success of multi-view diffusion models for text/image-based 3D asset generation,
instruction-based editing of 3D assets lacks surprisingly far behind the quality of generation
models. The main reason is that recent approaches using 2D priors suffer from view-inconsistent
editing signals. Going beyond 2D prior distillation methods and multi-view editing strategies, we
propose a novel editing method that operates within the latent space of a native 3D diffusion model,
allowing us to directly manipulate 3D geometry. We guide the edit synthesis by blending 3D attention
maps from the generation with the source object. Coupled with geometry-aware regularization
guidance, a spectral modulation strategy in the Fourier domain and a refinement step for 3D
enhancement, our method outperforms previous 3D editing methods enabling high-fidelity and precise
edits across a wide range of shapes and semantic manipulations. Our project webpage is
https://mparelli.github.io/3d-latte.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]

## Source note

- [[sources/2699 - 3D-LATTE - Latent Space 3D Editing from Textual Instructions]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Parelli, Maria, Oechsle, Michael, Niemeyer, Michael, Tombari, Federico, Geiger, Andreas

