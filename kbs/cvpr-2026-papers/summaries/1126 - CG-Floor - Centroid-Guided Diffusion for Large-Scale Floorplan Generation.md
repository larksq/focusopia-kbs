---
doc_type: short
full_text: sources/1126 - CG-Floor - Centroid-Guided Diffusion for Large-Scale Floorplan Generation.md
---

# 1126. CG-Floor: Centroid-Guided Diffusion for Large-Scale Floorplan Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** CG-Floor: Centroid-Guided Diffusion for Large-Scale Floorplan Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lian_CG-Floor_Centroid-Guided_Diffusion_for_Large-Scale_Floorplan_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lian_CG-Floor_Centroid-Guided_Diffusion_for_Large-Scale_Floorplan_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Large-scale floorplan generation is critical for virtual space planning and architectural
simulation. Although existing methods have shown success in generating small-scale floorplans with
simple room shapes, they struggle to handle complex room connections and irregular room shapes that
arise in large-scale floorplans. In this paper, we propose CG-Floor, a centroid-guided hierarchical
framework that explicitly decouples room position and shape generation to address these issues. We
first introduce the size-aware semantic centroid heatmap, derived from predicted room centroids and
sizes, which provides a structured representation to guide the effective generation of a
coarse-to-fine floorplan generator while ensuring semantic alignment. Additionally, we train a
vector quantized codebook of floorplans with complex room shapes to capture the diversity of room
shapes and employ a latent diffusion transformer to generate large-scale floorplans featuring
non-Manhattan room shapes. CG-Floor achieves state-of-the-art performance on the large-scale MSD
dataset, and supports 3D floorplan conversion and editing, demonstrating the practicality of our
approach. The code is available at https://cic.tju.edu.cn/faculty/likun/projects/CG-Floor.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1126 - CG-Floor - Centroid-Guided Diffusion for Large-Scale Floorplan Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lian, Hongjin, Ma, Jian, Chen, Hongjie, Li, Jia, Hu, Ruizhen, Lai, Yu-Kun, Li, Kun

