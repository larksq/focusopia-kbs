---
doc_type: short
full_text: sources/2636 - ActionMesh - Animated 3D Mesh Generation with Temporal 3D Diffusion.md
---

# 2636. ActionMesh: Animated 3D Mesh Generation with Temporal 3D Diffusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** ActionMesh: Animated 3D Mesh Generation with Temporal 3D Diffusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sabathier_ActionMesh_Animated_3D_Mesh_Generation_with_Temporal_3D_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sabathier_ActionMesh_Animated_3D_Mesh_Generation_with_Temporal_3D_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Generating animated 3D objects is at the heart of many applications, yet most advanced works are
typically difficult to apply in practice because of their limited setup, their long runtime, or
their limited quality. We introduce ActionMesh, a generative model that predicts production-ready 3D
meshes "in action" in a feed-forward manner. Drawing inspiration from early video models, our key
insight is to modify existing 3D diffusion models to include a temporal axis, resulting in a
framework we dubbed "temporal 3D diffusion". Specifically, we first adapt the 3D diffusion stage to
generate a sequence of synchronized latents representing time-varying and independent 3D shapes.
Second, we design a temporal 3D autoencoder that translates a sequence of independent shapes into
the corresponding deformations of a pre-defined reference shape, allowing us to build an animation.
Combining these two components, ActionMesh generates animated 3D meshes from different inputs like a
monocular video, a text description, or even a 3D mesh with a text prompt describing its animation.
Besides, compared to previous approaches, our method is fast and produces results that are rig-free
and topology consistent, hence enabling rapid iteration and seamless applications like texturing and
retargeting. We evaluate our model on standard video-to-4D benchmarks (Consistent4D, Objaverse) and
report state-of-the-art performances on both geometric accuracy and temporal consistency,
demonstrating that our model can deliver animated 3D meshes with unprecedented speed and quality.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2636 - ActionMesh - Animated 3D Mesh Generation with Temporal 3D Diffusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sabathier, Remy, Novotny, David, Mitra, Niloy J., Monnier, Tom

