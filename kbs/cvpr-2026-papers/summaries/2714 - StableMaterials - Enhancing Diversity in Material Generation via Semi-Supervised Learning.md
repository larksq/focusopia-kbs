---
doc_type: short
full_text: sources/2714 - StableMaterials - Enhancing Diversity in Material Generation via Semi-Supervised Learning.md
---

# 2714. StableMaterials: Enhancing Diversity in Material Generation via Semi-Supervised Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** StableMaterials: Enhancing Diversity in Material Generation via Semi-Supervised Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Vecchio_StableMaterials_Enhancing_Diversity_in_Material_Generation_via_Semi-Supervised_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Vecchio_StableMaterials_Enhancing_Diversity_in_Material_Generation_via_Semi-Supervised_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce StableMaterials, a novel approach for generating photorealistic physically-based
rendering (PBR) materials that integrate semi-supervised learning with Latent Diffusion Models
(LDMs). Our method employs adversarial training to distill knowledge from existing large-scale image
generation models, minimizing the reliance on annotated data and enhancing the diversity in
generation. This distillation approach aligns the distribution of the generated materials with that
of image textures from an SDXL model, enabling the generation of novel materials that are not
present in the initial training dataset. Furthermore, we employ a diffusion-based refiner model to
improve the visual quality of the samples and achieve high-resolution generation. Finally, we
distill a latent consistency model for fast generation in just four steps and propose a new
tileability technique that removes visual artifacts typically associated with fewer diffusion steps.
We detail the architecture and training process of StableMaterials, the integration of
semi-supervised training within existing LDM frameworks. Comparative evaluations with
state-of-the-art methods show the effectiveness of StableMaterials, highlighting its potential
applications in computer graphics and beyond. StableMaterials is publicly available at
https://gvecchio.com/stablematerials.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/material-generation|Material Generation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2714 - StableMaterials - Enhancing Diversity in Material Generation via Semi-Supervised Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Vecchio, Giuseppe

