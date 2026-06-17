---
doc_type: short
full_text: sources/2471 - Native and Compact Structured Latents for 3D Generation.md
---

# 2471. Native and Compact Structured Latents for 3D Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Native and Compact Structured Latents for 3D Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiang_Native_and_Compact_Structured_Latents_for_3D_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiang_Native_and_Compact_Structured_Latents_for_3D_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advancements in 3D generative modeling have significantly improved the generation realism,
yet the field is still hampered by existing representations, which struggle to capture assets with
complex topologies and detailed appearance. This paper present an approach for learning a structured
latent representation from native 3D data to address this challenge. At its core is a new sparse
voxel structure called O-Voxel, an omni-voxel representation that encodes both geometry and
appearance. O-Voxel can robustly model arbitrary topology, including open, non-manifold, and
fully-enclosed surfaces, while capturing comprehensive surface attributes beyond texture color, such
as physically-based rendering parameters. Based on O-Voxel, we design a Sparse Compression VAE which
provides a high spatial compression rate and a compact latent space. We train large-scale
flow-matching models comprising 4B parameters for 3D generation using diverse public 3D asset
datasets. Despite their scale, inference remains highly efficient. Meanwhile, the geometry and
material quality of our generated assets far exceed those of existing models. We believe our
approach offers a significant advancement in 3D generative modeling.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]

## Source note

- [[sources/2471 - Native and Compact Structured Latents for 3D Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiang, Jianfeng, Chen, Xiaoxue, Xu, Sicheng, Wang, Ruicheng, Lv, Zelong, Deng, Yu, Zhu, Hongyuan, Dong, Yue, Zhao, Hao, Yuan, Nicholas Jing, Yang, Jiaolong

