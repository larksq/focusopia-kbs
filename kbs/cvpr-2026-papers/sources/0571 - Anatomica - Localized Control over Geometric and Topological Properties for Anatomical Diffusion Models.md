---
doc_type: source
venue: CVPR 2026
paper_index: 571
---

# 0571. Anatomica: Localized Control over Geometric and Topological Properties for Anatomical Diffusion Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kadry_Anatomica_Localized_Control_over_Geometric_and_Topological_Properties_for_Anatomical_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kadry_Anatomica_Localized_Control_over_Geometric_and_Topological_Properties_for_Anatomical_CVPR_2026_paper.pdf
- Authors: Kadry, Karim, Abdelwahed, Abdalla, Manicka, Ajay, Chutisilp, Naravich, Nezami, Farhad R., Edelman, Elazer R.
- Local PDF: not downloaded

## Linked summary

- [[summaries/0571 - Anatomica - Localized Control over Geometric and Topological Properties for Anatomical Diffusion Models]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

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

