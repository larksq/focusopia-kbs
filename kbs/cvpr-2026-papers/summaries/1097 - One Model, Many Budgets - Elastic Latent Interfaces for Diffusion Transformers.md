---
doc_type: short
full_text: sources/1097 - One Model, Many Budgets - Elastic Latent Interfaces for Diffusion Transformers.md
---

# 1097. One Model, Many Budgets: Elastic Latent Interfaces for Diffusion Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** One Model, Many Budgets: Elastic Latent Interfaces for Diffusion Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Haji-Ali_One_Model_Many_Budgets_Elastic_Latent_Interfaces_for_Diffusion_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Haji-Ali_One_Model_Many_Budgets_Elastic_Latent_Interfaces_for_Diffusion_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion transformers (DiTs) achieve high generative quality but lock FLOPs to image resolution,
limiting principled latency-quality trade-offs, and allocate computation uniformly across input
spatial tokens, wasting resource allocation to unimportant regions. We introduce Elastic Latent
Interface Transformer (ELIT), a drop-in, DiT-compatible mechanism that decouples input image size
from compute. Our approach inserts a latent interface, a learnable variable-length token sequence on
which standard transformer blocks can operate. Lightweight Read and Write cross-attention layers
move information between spatial tokens and latents and prioritize important input regions. By
training with random dropping of tail latents, ELIT learns to produce importance-ordered
representations with earlier latents capturing global structure while later ones contain information
to refine details. At inference, the number of latents can be dynamically adjusted to match compute
constraints. ELIT is deliberately minimal, adding two cross-attention layers while leaving the
rectified flow objective and the DiT stack unchanged. Across datasets and architectures (DiT, U-ViT,
HDiT, MM-DiT), ELIT delivers consistent gains. On ImageNet-1K 512px, ELIT delivers an average gain
of 35.3% and 39.6% in FID and FDD scores.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1097 - One Model, Many Budgets - Elastic Latent Interfaces for Diffusion Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Haji-Ali, Moayed, Menapace, Willi, Skorokhodov, Ivan, Park, Dogyun, Kag, Anil, Vasilkovsky, Michael, Tulyakov, Sergey, Ordonez, Vicente, Siarohin, Aliaksandr

