---
doc_type: source
venue: CVPR 2026
paper_index: 323
---

# 0323. MeshFlow: Efficient Artistic Mesh Generation via MeshVAE and Flow-based Diffusion Transformer

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_MeshFlow_Efficient_Artistic_Mesh_Generation_via_MeshVAE_and_Flow-based_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_MeshFlow_Efficient_Artistic_Mesh_Generation_via_MeshVAE_and_Flow-based_Diffusion_CVPR_2026_paper.pdf
- Authors: Li, Weiyu, Toisoul, Antoine, Monnier, Tom, Shapovalov, Roman, Ranjan, Rakesh, Tan, Ping, Vedaldi, Andrea
- Local PDF: not downloaded

## Linked summary

- [[summaries/0323 - MeshFlow - Efficient Artistic Mesh Generation via MeshVAE and Flow-based Diffusion Transformer]]

## Concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

We present MeshFlow, a new method for compressing and generating artist-like 3D meshes. Current mesh
generators often adopt Auto-Regressive (AR) next-token prediction, a natural choice given the
discrete nature of mesh connectivity, which, however, scales poorly due to the inference cost being
quadratic in mesh size. AR methods also require discretizing the vertex coordinates, which
introduces quantization errors and can cause vertex collapse. To address these challenges, we
introduce a Variational Autoencoder (VAE) that, supervised with a contrastive loss, represents both
continuous vertex positions and discrete connectivity in a continuous latent space.This latent space
is significantly more compact than prior token-based mesh representations. We then build a 3D
generator based on a Rectified-Flow transformer, which generates all mesh vertices and edges in
parallel. This model samples meshes 26xfaster than the fastest AR generator while also achieving
state-of-the-art accuracy across standard mesh-generation metrics.

