---
doc_type: short
full_text: sources/2956 - PartDiffuser - Part-wise 3D Mesh Generation via Discrete Diffusion.md
---

# 2956. PartDiffuser: Part-wise 3D Mesh Generation via Discrete Diffusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** PartDiffuser: Part-wise 3D Mesh Generation via Discrete Diffusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_PartDiffuser_Part-wise_3D_Mesh_Generation_via_Discrete_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_PartDiffuser_Part-wise_3D_Mesh_Generation_via_Discrete_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing autoregressive (AR) methods for generating artist-designed meshes struggle to balance
global structural consistency with high-fidelity local details, and are susceptible to error
accumulation. To address this, we propose PartDiffuser, a novel semi-autoregressive diffusion
framework for point-cloud-to-mesh generation. The method first performs semantic segmentation on the
mesh and then operates in a "part-wise" manner: it employs autoregression between parts to ensure
global topology, while utilizing a parallel discrete diffusion process within each semantic part to
precisely reconstruct high-frequency geometric features. PartDiffuser is based on the DiT
architecture and introduces a part-aware cross-attention mechanism, using point clouds as
hierarchical geometric conditioning to dynamically control the generation process, thereby
effectively decoupling the global and local generation tasks. Experiments demonstrate that this
method significantly outperforms state-of-the-art (SOTA) models in generating 3D meshes with rich
detail, exhibiting exceptional detail representation suitable for real-world applications.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2956 - PartDiffuser - Part-wise 3D Mesh Generation via Discrete Diffusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Yichen, Li, Hong, Zhu, Haodong, Yang, Linin, Lei, Guojun, Xu, Sheng, Zhang, Baochang

