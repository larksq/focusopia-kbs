---
doc_type: short
full_text: sources/3672 - Extend3D - Town-Scale 3D Generation.md
---

# 3672. Extend3D: Town-Scale 3D Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Extend3D: Town-Scale 3D Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yoon_Extend3D_Town-Scale_3D_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yoon_Extend3D_Town-Scale_3D_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

In this paper, we propose Extend3D, a training-free pipeline for 3D scene generation from a single
image, built upon an object-centric 3D generative model. To overcome the limitations of fixed-size
latent spaces in object-centric models for representing wide scenes, we extend the latent space in
the x and y directions. Then, by dividing the extended latent space into overlapping patches, we
apply the object-centric 3D generative model to each patch and couple them at each time step. Since
patch-wise 3D generation with image conditioning requires strict spatial alignment between image and
latent patches, we initialize the scene using a point cloud prior from a monocular depth estimator
and iteratively refine occluded regions through SDEdit. We discovered that treating the
incompleteness of 3D structure as noise during 3D refinement enables 3D completion via a concept,
which we term under-noising. Furthermore, to address the sub-optimality of object-centric models for
sub-scene generation, we optimize the extended latent during denoising, ensuring that the denoising
trajectories remain consistent with the sub-scene dynamics. To this end, we introduce 3D-aware
optimization objectives for improved geometric structure and texture fidelity. We demonstrate that
our method yields better results than prior methods, as evidenced by human preference and
quantitative experiments.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]

## Source note

- [[sources/3672 - Extend3D - Town-Scale 3D Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yoon, Seungwoo, Kim, Jinmo, Park, Jaesik

