---
doc_type: short
full_text: sources/3155 - Grounded Latents for Entity-Centric 4D Scene Generation.md
---

# 3155. Grounded Latents for Entity-Centric 4D Scene Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Grounded Latents for Entity-Centric 4D Scene Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_Grounded_Latents_for_Entity-Centric_4D_Scene_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_Grounded_Latents_for_Entity-Centric_4D_Scene_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Although recent work has explored generative modeling of 3D or 4D driving scenes, most approaches
operate on dense voxel-based representations, which are computationally expensive and struggle to
maintain temporal or structural consistency. These methods often produce blurred or merged entities
(i.e., cars, trucks, pedestrians) and lack fine-grained control over individual scene elements. We
propose LatentWorld, a framework for generative modeling in a compact, entity-centric latent space,
where each grounded 3D latent represents a semantically meaningful local region of the scene. This
formulation enables precise, consistent control of both foreground and background elements while
preserving geometric detail. We further extend this representation to 4D by learning a motion
diffusion model for both ego and dynamic actors, conditioned on the generated 3D scene, and by
propagating the grounded latents through time. Our framework produces physically consistent and
temporally coherent 4D scenes, supporting controllable and realistic generation.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3155 - Grounded Latents for Entity-Centric 4D Scene Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Park, Jinhyung, Sanghvi, Navyata, Weng, Erica, Hunt, Shawn, Tanaka, Shinya, Fujiyoshi, Hironobu, Kitani, Kris

