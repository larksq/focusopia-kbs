---
doc_type: short
full_text: sources/3637 - BrepVGAE - Variational Graph Autoencoder with Unified Latent Representation for B-rep.md
---

# 3637. BrepVGAE: Variational Graph Autoencoder with Unified Latent Representation for B-rep

**Source type:** CVPR 2026 accepted paper
**Paper title:** BrepVGAE: Variational Graph Autoencoder with Unified Latent Representation for B-rep
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_BrepVGAE_Variational_Graph_Autoencoder_with_Unified_Latent_Representation_for_B-rep_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_BrepVGAE_Variational_Graph_Autoencoder_with_Unified_Latent_Representation_for_B-rep_CVPR_2026_paper.pdf

## Abstract-backed summary

Due to the heterogeneity of faces and edges in B-rep, conventional graph-based representations is
incapable of establishing a unified formulation for faces and edges, thereby constraining the
capabilities of B-rep generative models. We propose a B-rep Variational Graph Auto Encoding
(BrepVGAE), the first variational graph autoencoder framework capable of holistically encoding and
decoding boundary representations of B-rep models.Firstly, we novelly represent both geometry faces
and edges as nodes in a graph representation. We then design a sparse graph autoencoder to aggregate
the complete B-rep structure into a compact global latent vector. We then construct a decoder that
employs set-based generation, which uses bilinear layers to reconstruct adjacency relationships,
i.e., topology, with a single latent vector. Afterwards, the same decoder generates node features
for all faces and edges through learnable query vectors and cross-attention mechanisms. Finally, a
two-stage training strategy ensures effective coupling of geometry and topology throughout.
Comprehensive experiments demonstrate that BrepVGAE significantly outperforms existing methods in
reconstruction accuracy, topological validity, and generative diversity. This validates the
feasibility and efficacy of decoding complete CAD geometric-topological distributions from a unified
latent representation, while also offering novel insights for CAD part retrieval and feature
recognition domains.

## Key concepts

- [[concepts/cad-modeling|CAD Modeling]]

## Source note

- [[sources/3637 - BrepVGAE - Variational Graph Autoencoder with Unified Latent Representation for B-rep]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Hao, Deng, Liyuan, Dai, Yongkang, Wang, Ruohan, Li, Jiahao, Bai, Yunpeng, Shi, Yilei

