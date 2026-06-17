---
doc_type: short
full_text: sources/0321 - When Local Rules Create Global Order - Self-Organized Representation Learning for Latent Diffusion Models.md
---

# 0321. When Local Rules Create Global Order: Self-Organized Representation Learning for Latent Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** When Local Rules Create Global Order: Self-Organized Representation Learning for Latent Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lian_When_Local_Rules_Create_Global_Order_Self-Organized_Representation_Learning_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lian_When_Local_Rules_Create_Global_Order_Self-Organized_Representation_Learning_for_CVPR_2026_paper.pdf

## Abstract-backed summary

This work studies how latent space structure impacts the performance of Latent Diffusion Models
(LDMs). We show that effective generation requires a latent space that is simultaneously locally
smooth, enabling stable and reliable reconstruction, and globally dispersive, allowing the model to
draw diverse and meaningful samples without collapsing into narrow regions of the latent space.
However, existing approaches often emphasize smoothness, which may lead to concentrated latent
regions and limited exploration of the broader space. To address these limitations, we propose
Self-Organized Representation Learning (SORL), a bottom-up training paradigm inspired by
self-organization in complex systems, where global structure emerges naturally from simple local
interactions. The critical latent properties of smoothness and maximal dispersity are not explicitly
imposed. Instead, SORL promotes these properties through two complementary local mechanisms: local
attraction, which encourages coherent reconstructions among nearby latent codes, and local
repulsion, which prevents latent codes from collapsing into dense clusters. Through their
interaction, SORL induces a latent manifold that maintains both local smoothness and global
dispersity, leading to improved reconstruction and generation.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0321 - When Local Rules Create Global Order - Self-Organized Representation Learning for Latent Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lian, Junrong, Deng, Weijian, Wei, Pengxu, Chen, Yaqin, Ye, Qixiang, Lin, Liang

