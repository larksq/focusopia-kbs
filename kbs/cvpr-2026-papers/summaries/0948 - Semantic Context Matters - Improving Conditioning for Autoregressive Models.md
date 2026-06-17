---
doc_type: short
full_text: sources/0948 - Semantic Context Matters - Improving Conditioning for Autoregressive Models.md
---

# 0948. Semantic Context Matters: Improving Conditioning for Autoregressive Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Semantic Context Matters: Improving Conditioning for Autoregressive Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jin_Semantic_Context_Matters_Improving_Conditioning_for_Autoregressive_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jin_Semantic_Context_Matters_Improving_Conditioning_for_Autoregressive_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Recently, autoregressive (AR) models have shown strong potential in image generation, offering
better scalability and easier integration with unified multi-modal models compared to diffusion
methods.However, extending AR models to controllable image editing remains challenging due to weak
and inefficient conditioning strategies, which often lead to suboptimal semantic alignment and
visual quality.To address this limitation, we present SCAR, a Semantic-Context-driven method for
AutoregRessive models.SCAR introduces Compressed Semantic Prefilling and Semantic Alignment Guidance
that jointly enhance contextual understanding and generation coherence. Unlike prior methods that
rely on sparse visual tokens or decoding stage injection, SCAR enables strong semantic guidance from
the input stage, while remaining model-agnostic and applicable to both next-token and next-scale AR
paradigms.Extensive experiments on instruction editing and controllable generation demonstrate that
our method significantly improves visual fidelity and semantic alignment, outperforming existing
AR-based methods while maintaining controllability. Code will be released at
https://github.com/AMAP-ML/SCAR.

## Key concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]

## Source note

- [[sources/0948 - Semantic Context Matters - Improving Conditioning for Autoregressive Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jin, Dongyang, Xu, Ryan, Zeng, Jianhao, Lan, Rui, Bai, Yancheng, Sun, Lei, Chu, Xiangxiang

