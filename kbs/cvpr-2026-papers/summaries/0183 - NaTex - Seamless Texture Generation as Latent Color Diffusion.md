---
doc_type: short
full_text: sources/0183 - NaTex - Seamless Texture Generation as Latent Color Diffusion.md
---

# 0183. NaTex: Seamless Texture Generation as Latent Color Diffusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** NaTex: Seamless Texture Generation as Latent Color Diffusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lai_NaTex_Seamless_Texture_Generation_as_Latent_Color_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lai_NaTex_Seamless_Texture_Generation_as_Latent_Color_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

We present NaTex, a native texture generation framework that predicts texture color directly in 3D
space. In contrast to previous approaches that rely on baking 2D multi-view images synthesized by
geometry-conditioned Multi-View Diffusion models (MVDs), NaTex avoids several inherent limitations
of the MVD pipeline. These include difficulties in handling occluded regions that require
inpainting, achieving precise mesh-texture alignment along boundaries, and maintaining cross-view
consistency and coherence in both content and color intensity. NaTex features a novel paradigm that
addresses the aforementioned issues by viewing texture as a dense color point cloud. Driven by this
idea, we propose latent color diffusion, which comprises a geometry-awared color point cloud VAE and
a multi-control diffusion transformer (DiT), entirely trained from scratch using 3D data, for
texture reconstruction and generation. To enable precise alignment, we introduce native geometry
control that conditions the DiT on direct 3D spatial information via positional embeddings and
geometry latents. We co-design the VAE-DiT architecture, where the geometry latents are extracted
via a dedicated geometry branch tightly coupled with the color VAE, providing fine-grained surface
guidance that maintains strong correspondence with the texture. With these designs, NaTex
demonstrates strong performance, significantly outperforming previous methods in texture coherence
and alignment. Moreover, NaTex also exhibits strong generalization capabilities, either
training-free or with simple tuning, for various downstream applications, e.g., material generation,
texture refinement, and part segmentation and texturing.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/material-generation|Material Generation]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]

## Source note

- [[sources/0183 - NaTex - Seamless Texture Generation as Latent Color Diffusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lai, Zeqiang, Zhao, Yunfei, Zhao, Zibo, Yang, Xin, Huang, Xin, Huang, Jingwei, Yue, Xiangyu, Guo, Chunchao

