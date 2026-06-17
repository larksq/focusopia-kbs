---
doc_type: short
full_text: sources/0303 - MacTok - Robust Continuous Tokenization for Image Generation.md
---

# 0303. MacTok: Robust Continuous Tokenization for Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** MacTok: Robust Continuous Tokenization for Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zeng_MacTok_Robust_Continuous_Tokenization_for_Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zeng_MacTok_Robust_Continuous_Tokenization_for_Image_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Continuous image tokenizers enable efficient visual generation, and those based on variational
frameworks can learn smooth, structured latent representations through KL regularization. Yet this
often leads to posterior collapse when using fewer tokens, where the encoder fails to encode
informative features into the compressed latent space. To address this, we introduce **MacTok**, a
**M**asked **A**ugmenting 1D **C**ontinuous **Tok**enizer that leverages image masking and
representation alignment to prevent collapse while learning compact and robust representations.
MacTok applies both random masking to regularize latent learning and DINO-guided semantic masking to
emphasize informative regions in images, forcing the model to encode robust semantics from
incomplete visual evidence. Combined with global and local representation alignment, MacTok
preserves rich discriminative information in a highly compressed 1D latent space, requiring only 64
or 128 tokens. On ImageNet, MacTok achieves a competitive gFID of 1.44 at 256x256 and a
state-of-the-art 1.52 at 512x512 with SiT-XL, while reducing token usage by up to 64x. These results
confirm that masking and semantic guidance together prevent posterior collapse and achieve
efficient, high-fidelity tokenization.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/visual-tokenization|Visual Tokenization]]

## Source note

- [[sources/0303 - MacTok - Robust Continuous Tokenization for Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zeng, Hengyu, Gao, Xin, Li, Guanghao, Yan, Yuxiang, Ruan, Jiaoyang, Ma, Junpeng, Wang, Haoyu Albert, Pu, Jian

