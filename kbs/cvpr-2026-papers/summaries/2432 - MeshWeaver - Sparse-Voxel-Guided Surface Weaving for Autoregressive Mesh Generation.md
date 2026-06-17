---
doc_type: short
full_text: sources/2432 - MeshWeaver - Sparse-Voxel-Guided Surface Weaving for Autoregressive Mesh Generation.md
---

# 2432. MeshWeaver: Sparse-Voxel-Guided Surface Weaving for Autoregressive Mesh Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** MeshWeaver: Sparse-Voxel-Guided Surface Weaving for Autoregressive Mesh Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_MeshWeaver_Sparse-Voxel-Guided_Surface_Weaving_for_Autoregressive_Mesh_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_MeshWeaver_Sparse-Voxel-Guided_Surface_Weaving_for_Autoregressive_Mesh_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Autoregressive mesh generation has gained attention by tokenizing meshes into sequences and training
models in a language-modeling fashion. However, existing approaches suffer from two fundamental
limitations: (i) low tokenization efficiency, which yields long token sequences and prevents scaling
to high-poly meshes, and (ii) absence of geometry-aware guidance, as generation is conditioned only
on global shape embeddings rather than local surface cues. We introduce MeshWeaver, an
autoregressive framework that treats mesh generation as a surface weaving process by directly
predicting the next vertex instead of independent coordinates. At its core is a multi-level
sparse-voxel encoder that injects geometric context into the generative process in three
complementary ways: providing voxel features as vertex representations, guiding token prediction via
cross-attention to voxel features, and serving as a structural scaffold that constrains generation
around the input surface. Our hierarchical design enables coarse-to-fine vertex prediction in a
single decoding step, while tightly coupling the generative model with 3D geometry. Extensive
experiments demonstrate that MeshWeaver achieves a state-of-the-art compression ratio of 18%, can
generate meshes with up to 16K faces, and significantly improves geometric fidelity over prior
approaches.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/autoregressive-image-generation|Autoregressive Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2432 - MeshWeaver - Sparse-Voxel-Guided Surface Weaving for Autoregressive Mesh Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Jiale, Zhao, Wang, Shan, Ying

