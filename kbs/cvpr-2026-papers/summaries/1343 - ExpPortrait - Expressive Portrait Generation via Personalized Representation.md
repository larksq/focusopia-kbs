---
doc_type: short
full_text: sources/1343 - ExpPortrait - Expressive Portrait Generation via Personalized Representation.md
---

# 1343. ExpPortrait: Expressive Portrait Generation via Personalized Representation

**Source type:** CVPR 2026 accepted paper
**Paper title:** ExpPortrait: Expressive Portrait Generation via Personalized Representation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_ExpPortrait_Expressive_Portrait_Generation_via_Personalized_Representation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_ExpPortrait_Expressive_Portrait_Generation_via_Personalized_Representation_CVPR_2026_paper.pdf

## Abstract-backed summary

While diffusion models have shown great potential in portrait generation, generating expressive,
coherent, and controllable cinematic portrait videos remains a significant challenge. Existing
intermediate signals for portrait generation, such as 2D landmarks and parametric models, have
limited disentanglement capabilities and cannot express personalized details due to their sparse or
low-rank representation. Therefore, existing methods based on these models struggle to accurately
preserve subject identity and expressions, hindering the generation of highly expressive portrait
videos. To overcome these limitations, we propose a high-fidelity personalized head representation
that more effectively disentangles expression and identity. This representation captures both
static, subject-specific global geometry and dynamic, expression-related details. Furthermore, we
introduce an expression transfer module to achieve personalized transfer of head pose and expression
details between different identities. We use this sophisticated and highly expressive head model as
a conditional signal to train a diffusion transformer (DiT)-based generator to synthesize richly
detailed portrait videos. Extensive experiments on self- and cross-reenactment tasks demonstrate
that our method outperforms previous models in terms of identity preservation, expression accuracy,
and temporal stability, particularly in capturing fine-grained details of complex motion.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/personalized-image-generation|Personalized Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1343 - ExpPortrait - Expressive Portrait Generation via Personalized Representation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Junyi, Guo, Yudong, Guo, Boyang, Yang, Shengming, Zhang, Juyong

