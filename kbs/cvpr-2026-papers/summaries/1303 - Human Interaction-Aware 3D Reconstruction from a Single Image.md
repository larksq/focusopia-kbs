---
doc_type: short
full_text: sources/1303 - Human Interaction-Aware 3D Reconstruction from a Single Image.md
---

# 1303. Human Interaction-Aware 3D Reconstruction from a Single Image

**Source type:** CVPR 2026 accepted paper
**Paper title:** Human Interaction-Aware 3D Reconstruction from a Single Image
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Human_Interaction-Aware_3D_Reconstruction_from_a_Single_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Human_Interaction-Aware_3D_Reconstruction_from_a_Single_Image_CVPR_2026_paper.pdf

## Abstract-backed summary

Reconstructing textured 3D human models from a single image is fundamental for AR/VR and digital
human applications. However, existing methods mostly focus on single individuals and thus fail in
multi-human scenes, where naive composition of individual reconstructions often leads to artifacts
such as unrealistic overlaps, missing geometry in occluded regions, and distorted interactions.
These limitations highlight the need for approaches that incorporate group-level context and
interaction priors. We introduce a holistic method that explicitly models both group- and
instance-level information. To mitigate perspective-induced geometric distortions, we first
transform the input into a canonical orthographic space. Our primary component, Human Group-Instance
Multi-View Diffusion (HUG-MVD), then generates complete multi-view normals and images by jointly
modeling individuals and group context to resolve occlusions and proximity. Subsequently, the Human
Group-Instance Geometric Reconstruction (HUG-GR) module optimizes the geometry by leveraging
explicit, physics-based interaction priors to enforce physical plausibility and accurately model
inter-human contact. Finally, the multi-view images are fused into a high-fidelity texture.
Together, these components form our complete framework, HUG3D. Extensive experiments show that HUG3D
significantly outperforms both single-human and existing multi-human methods, producing physically
plausible, high-fidelity 3D reconstructions of interacting people from a single image.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/1303 - Human Interaction-Aware 3D Reconstruction from a Single Image]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Gwanghyun, Kim, Junghun James, Jeon, Suh Yoon, Park, Jason, Chun, Se Young

