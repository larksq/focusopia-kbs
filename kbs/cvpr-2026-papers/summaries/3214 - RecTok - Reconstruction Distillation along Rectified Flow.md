---
doc_type: short
full_text: sources/3214 - RecTok - Reconstruction Distillation along Rectified Flow.md
---

# 3214. RecTok: Reconstruction Distillation along Rectified Flow

**Source type:** CVPR 2026 accepted paper
**Paper title:** RecTok: Reconstruction Distillation along Rectified Flow
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_RecTok_Reconstruction_Distillation_along_Rectified_Flow_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_RecTok_Reconstruction_Distillation_along_Rectified_Flow_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual tokenizers play a crucial role in diffusion models. The dimensionality of latent space
governs both reconstruction fidelity and the semantic expressiveness of the latent feature. However,
a fundamental trade-off is inherent between dimensionality and generation quality, constraining
existing methods to low-dimensional latent spaces. Although recent works have leveraged vision
foundation models (VFMs) to enrich the semantics of visual tokenizers and accelerate convergence,
high-dimensional tokenizers still underperform their low-dimensional counterparts. In this work, we
propose RecTok, which overcomes the limitations of high-dimensional visual tokenizers through two
key innovations: flow semantic distillation and reconstruction-alignment distillation. Our key
insight is to make the forward flow in flow matching semantically rich, which serves as the training
space of diffusion transformers, rather than focusing on the latent space as in previous works.
Specifically, our method distill the semantic information in VFMs into the forward flow trajectories
in flow matching. And we further enhance the semantics by introducing a masked feature
reconstruction loss. Our RecTok achieves superior image reconstruction, generation quality, and
discriminative performance. It achieves state-of-the-art results on the gFID-50K under both with and
without classifier-free guidance settings, while maintaining a semantically rich latent space
structure. Furthermore, as the latent dimensionality increases, we observe consistent improvements.
Code and model will be publicly available.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/3214 - RecTok - Reconstruction Distillation along Rectified Flow]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shi, Qingyu, Wu, Size, Bai, Jinbin, Yu, Kaidong, Wang, Yujing, Tong, Yunhai, Li, Xiangtai, Li, Xuelong

