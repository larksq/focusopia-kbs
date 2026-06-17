---
doc_type: short
full_text: sources/0095 - LATTICE - Democratize High-Fidelity 3D Generation at Scale.md
---

# 0095. LATTICE: Democratize High-Fidelity 3D Generation at Scale

**Source type:** CVPR 2026 accepted paper
**Paper title:** LATTICE: Democratize High-Fidelity 3D Generation at Scale
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lai_LATTICE_Democratize_High-Fidelity_3D_Generation_at_Scale_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lai_LATTICE_Democratize_High-Fidelity_3D_Generation_at_Scale_CVPR_2026_paper.pdf

## Abstract-backed summary

We present LATTICE, a new framework for high-fidelity 3D asset generation that bridges the quality
and scalability gap between 3D and 2D generative models. While 2D image synthesis benefits from
fixed spatial grids and well-established transformer architectures, 3D generation remains
fundamentally more challenging due to the need to predict both spatial structure and detailed
geometric surfaces from scratch. These challenges are exacerbated by the computational complexity of
existing 3D representations and the lack of structured and scalable 3D asset encoding schemes. To
address this, we propose VoxSet, a semi-structured representation that compresses 3D assets into a
compact set of latent vectors anchored to a coarse voxel grid, enabling efficient and position-aware
generation. VoxSet retains the simplicity and compression advantages of prior VecSet methods while
introducing explicit structure into the latent space, allowing positional embeddings to guide
generation and enabling strong token-level test-time scaling. Built upon this representation,
LATTICE adopts a two-stage pipeline: first generating a sparse voxelized geometry anchor, then
producing detailed geometry using a recitified flow transformer. Our method is simple at its core,
but supports arbitrary resolution decoding, low-cost training, and flexible inference schemes,
achieving state-of-the-art performance on various aspects, and offering a significant step toward
scalable, high-quality 3D asset creation.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]

## Source note

- [[sources/0095 - LATTICE - Democratize High-Fidelity 3D Generation at Scale]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lai, Zeqiang, Zhao, Yunfei, Zhao, Zibo, Liu, Haolin, Lin, Qingxiang, Huang, Jingwei, Guo, Chunchao, Yue, Xiangyu

