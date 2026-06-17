---
doc_type: short
full_text: sources/0900 - SRA 2 - Variational Autoencoder Self-Representation Alignment for Efficient Diffusion Training.md
---

# 0900. SRA 2: Variational Autoencoder Self-Representation Alignment  for Efficient Diffusion Training

**Source type:** CVPR 2026 accepted paper
**Paper title:** SRA 2: Variational Autoencoder Self-Representation Alignment  for Efficient Diffusion Training
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_SRA_2_Variational_Autoencoder_Self-Representation_Alignment__for_Efficient_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_SRA_2_Variational_Autoencoder_Self-Representation_Alignment__for_Efficient_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Denoising-based diffusion transformers, despite their strong generation performance, suffer from
inefficient training convergence. Existing methods addressing this issue, such as REPA (relying on
external representation encoders) or SRA (requiring dual-model setups), inevitably incur heavy
computational overhead during training due to external dependencies. To tackle these challenges,
this paper proposes SRA 2, a lightweight intrinsic self-representation alignment framework for
efficient diffusion training. SRA 2 leverages off-the-shelf pre-trained Variational Autoencoder
(VAE) features: their reconstruction property ensures inherent encoding of visual priors like rich
texture details, structural patterns, and basic semantic information. Specifically, SRA 2 aligns the
intermediate latent features of diffusion transformers with VAE features via a lightweight
projection layer, supervised by a feature alignment loss. This design accelerates training without
extra representation encoders or dual-model maintenance, resulting in a simple yet effective
pipeline. Extensive experiments demonstrate that SRA 2 improves both generation quality and training
convergence speed compared to vanilla diffusion transformers, matches or outperforms
state-of-the-art acceleration methods, and incurs merely 4% extra GFLOPs with zero additional cost
for external guidance models.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0900 - SRA 2 - Variational Autoencoder Self-Representation Alignment for Efficient Diffusion Training]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Mengmeng, Jiang, Dengyang, Li, Liuzhuozheng, Lin, Yucheng, Shen, Guojiang, Kong, Xiangjie, Liu, Yong, Dai, Guang, Wang, Jingdong

