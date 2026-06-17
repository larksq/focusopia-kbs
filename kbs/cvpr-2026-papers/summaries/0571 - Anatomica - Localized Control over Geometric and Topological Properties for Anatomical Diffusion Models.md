---
doc_type: short
full_text: sources/0571 - Anatomica - Localized Control over Geometric and Topological Properties for Anatomical Diffusion Models.md
---

# 0571. Anatomica: Localized Control over Geometric and Topological Properties for Anatomical Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Anatomica: Localized Control over Geometric and Topological Properties for Anatomical Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kadry_Anatomica_Localized_Control_over_Geometric_and_Topological_Properties_for_Anatomical_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kadry_Anatomica_Localized_Control_over_Geometric_and_Topological_Properties_for_Anatomical_CVPR_2026_paper.pdf

## Abstract-backed summary

Controllable generation of anatomical structures enables the rational design of synthetic datasets
for virtual simulation trials and machine learning workflows. We present an inference-time guidance
framework for generating 3D multi-class anatomical segmentations with localized geometric and
topological control. During inference, we use cuboidal control domains of varying dimensionality,
location, and extent to isolate relevant substructures and compute differentiable penalty functions
that steer samples toward target constraints. We enforce geometric features such as size, shape,
position, and orientation via voxel-wise moments, while topological features such as connected
components, loops, and voids are enforced through persistent homology. Finally, we adapt this
framework for latent diffusion models, where a neural field decoder can partially extract
substructures, enabling efficient measurement and control of anatomical features. This formulation
unlocks a rich design space where several constraints can be composed to control complex structures
defined over arbitrary dimensions and coordinate systems. We release our code at
https://github.com/kkadry/Anatomica.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0571 - Anatomica - Localized Control over Geometric and Topological Properties for Anatomical Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kadry, Karim, Abdelwahed, Abdalla, Manicka, Ajay, Chutisilp, Naravich, Nezami, Farhad R., Edelman, Elazer R.

