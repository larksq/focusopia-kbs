---
doc_type: short
full_text: sources/2689 - MagicFuse - Single Image Fusion for Visual and Semantic Reinforcement.md
---

# 2689. MagicFuse: Single Image Fusion for Visual and Semantic Reinforcement

**Source type:** CVPR 2026 accepted paper
**Paper title:** MagicFuse: Single Image Fusion for Visual and Semantic Reinforcement
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_MagicFuse_Single_Image_Fusion_for_Visual_and_Semantic_Reinforcement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_MagicFuse_Single_Image_Fusion_for_Visual_and_Semantic_Reinforcement_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper focuses on a highly practical scenario: how to continue benefiting from the advantages of
multi-modal image fusion under harsh conditions when only visible imaging sensors are available. To
achieve this goal, we propose a novel concept of single image fusion, which extends conventional
data-level fusion to the knowledge level. Specifically, we develop MagicFuse, a novel single image
fusion framework capable of deriving a comprehensive cross-spectral scene representation from a
single low-quality visible image. MagicFuse first introduces an intra-spectral knowledge
reinforcement branch and a cross-spectral knowledge generation branch based on the diffusion models.
They mine scene information obscured in the visible spectrum and learn thermal radiation
distribution patterns transferred to the infrared spectrum, respectively. Building on them, we
design a multi-domain knowledge fusion branch that integrates the probabilistic noise from the
diffusion streams of these two branches, from which a cross-spectral scene representation can be
obtained through successive sampling. Then, we impose both visual and semantic constraints to ensure
that this scene representation can satisfy human observation while supporting downstream semantic
decision-making. Extensive experiments show that our MagicFuse achieves visual and semantic
representation performance comparable to or even better than state-of-the-art fusion methods with
multi-modal inputs, despite relying solely on a single degraded visible image. The code is publicly
available at https://github.com/zhayanping/MagicFuse.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-fusion|Image Fusion]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2689 - MagicFuse - Single Image Fusion for Visual and Semantic Reinforcement]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Hao, Zha, Yanping, Li, Zizhuo, Gong, Meiqi, Ma, Jiayi

