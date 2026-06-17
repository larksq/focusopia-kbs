---
doc_type: short
full_text: sources/0503 - MatLat - Material Latent Space for PBR Texture Generation.md
---

# 0503. MatLat: Material Latent Space for PBR Texture Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** MatLat: Material Latent Space for PBR Texture Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yeo_MatLat_Material_Latent_Space_for_PBR_Texture_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yeo_MatLat_Material_Latent_Space_for_PBR_Texture_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose a generative framework for producing high-quality PBR textures on a given 3D mesh. As
large-scale PBR texture datasets are scarce, our approach focuses on effectively leveraging the
embedding space and diffusion priors of pretrained latent image generative models while learning a
material latent space, MatLat, through targeted fine-tuning. Unlike prior methods that freeze the
embedding network, which leads to distribution shifts when encoding additional PBR channels and
hinders subsequent diffusion training, we fine-tune the pretrained VAE so that new material channels
can be incorporated with minimal latent distribution deviation. We further show that
correspondence-aware attention alone is insufficient for cross-view consistency unless the
latent-to-image mapping preserves locality. To enforce this locality, we introduce a regularization
in the VAE fine-tuning that crops latent patches, decodes them, and aligns the corresponding image
regions to maintain strong pixel-latent spatial correspondence. Ablation studies and comparison with
previous baselines demonstrate that our framework improves PBR texture fidelity and that each
component is critical for achieving state-of-the-art performance. Our project page is available at
https://matlat-proj.github.io.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0503 - MatLat - Material Latent Space for PBR Texture Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yeo, Kyeongmin, Min, Yunhong, Kim, Jaihoon, Sung, Minhyuk

