---
doc_type: short
full_text: sources/0586 - Semantics Lead the Way - Harmonizing Semantic and Texture Modeling with Asynchronous Latent Diffusion.md
---

# 0586. Semantics Lead the Way: Harmonizing Semantic and Texture Modeling with Asynchronous Latent Diffusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** Semantics Lead the Way: Harmonizing Semantic and Texture Modeling with Asynchronous Latent Diffusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pan_Semantics_Lead_the_Way_Harmonizing_Semantic_and_Texture_Modeling_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pan_Semantics_Lead_the_Way_Harmonizing_Semantic_and_Texture_Modeling_with_CVPR_2026_paper.pdf

## Abstract-backed summary

Latent Diffusion Models (LDMs) inherently follow a coarse-to-fine generation process, where
high-level semantic structure is generated slightly earlier than fine-grained texture. This
indicates the preceding semantics potentially benefit the texture generation by providing a semantic
anchor. Recent advances have integrated semantic priors from pretrained visual encoders to further
enhance LDMs, yet they still denoise semantic and VAE-encoded texture synchronously, neglecting such
ordering. Observing these, we propose Semantic-First Diffusion (SFD), a latent diffusion paradigm
that explicitly prioritizes semantic formation. SFD first constructs composite latents by combining
the compact semantic latent, which is extracted from pretrained visual encoder via a dedicated
Semantic VAE, with the texture latent. The core of SFD is to denoise the semantic and texture
latents asynchronously using separate noise schedules: semantics precede textures by a temporal
offset, providing clearer high-level guidance for texture refinement and enabling natural
coarse-to-fine generation. On ImageNet 256x256 with guidance, SFD achieves FID 1.06
(LightningDiT-XL) and FID 1.04 (1.0B LightningDiT-XXL), while achieving up to 100xfaster convergence
than original DiT without guidance. SFD also improves existing methods like ReDi and VA-VAE,
demonstrating the effectiveness of asynchronous, semantics-led modeling.

## Key concepts

- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0586 - Semantics Lead the Way - Harmonizing Semantic and Texture Modeling with Asynchronous Latent Diffusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pan, Yueming, Feng, Ruoyu, Dai, Qi, Wang, Yuqi, Lin, Wenfeng, Guo, Mingyu, Luo, Chong, Zheng, Nanning

